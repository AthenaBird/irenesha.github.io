// Finds New Jersey birds reported recently on eBird that Irene hasn't seen,
// and writes them as the JSON that the Claude widget shows. See README.md.
//
//   node find.mjs --sample            made-up data, no network or key
//   node find.mjs [--out data.json]   live data, needs an eBird key
import { readFile, writeFile } from "node:fs/promises";
import { NJ_STATE_LIST } from "../../hobbies/bird-watching/nj-state-list.js";
import { addStreaks, findUnseen } from "./match.mjs";

const here = (path) => new URL(path, import.meta.url);
const readJson = async (path) => JSON.parse(await readFile(here(path), "utf8"));

async function getJson(url, headers) {
	const res = await fetch(url, { headers, signal: AbortSignal.timeout(30_000) });
	if (res.status === 403 && url.startsWith("https://api.ebird.org/")) {
		throw new Error("eBird refused the request (403). Check that the eBird key is saved, see README.md");
	}
	if (!res.ok) throw new Error(`${new URL(url).host} answered ${res.status}`);
	const data = await res.json();
	if (!Array.isArray(data)) throw new Error(`${new URL(url).host} did not return a list`);
	return data;
}

// The website already holds the public, read-only Supabase key. Read it from
// there rather than keep a second copy.
async function loadBirdLog() {
	const page = await readFile(here("../../hobbies/bird-watching/index.html"), "utf8");
	const url = page.match(/SUPABASE_URL = "([^"]+)"/)?.[1];
	const key = page.match(/SUPABASE_ANON_KEY = "([^"]+)"/)?.[1];
	if (!url || !key) throw new Error("Supabase settings not found in the bird-watching page");
	const headers = { apikey: key, Authorization: `Bearer ${key}` };
	const [lifeList, seenRows] = await Promise.all([
		getJson(`${url}/rest/v1/life_list?select=species_common_name,species_scientific_name`, headers),
		getJson(`${url}/rest/v1/seen_species?select=species_name`, headers),
	]);
	// An empty log would turn every bird into an alert, so treat it as a fault.
	if (!lifeList.length) throw new Error("The bird log came back empty");
	return { lifeList, seenRows };
}

// A key saved as a network secret in Claude's cloud environment replaces this
// placeholder on the way out. An environment variable works too.
const ebird = (path, query) => getJson(
	`https://api.ebird.org/v2/data/obs/${path}?${new URLSearchParams(query)}`,
	{ "x-ebirdapitoken": process.env.EBIRD_API_KEY || "placeholder" },
);

async function loadObservations(config) {
	const lists = [];
	for (const region of config.regions) {
		lists.push(await ebird(`${encodeURIComponent(region)}/recent`, {
			back: config.daysBack,
			includeProvisional: config.includeUnconfirmed,
		}));
	}
	return lists.flat();
}

// One place on one day. A streak is an extra, so a failure here must not stop the alert.
async function loadPlaceDay(locId, day) {
	try {
		return await ebird(`${encodeURIComponent(locId)}/historic/${day.replaceAll("-", "/")}`, {
			includeProvisional: config.includeUnconfirmed,
		});
	} catch (error) {
		console.error(`Repeat sightings not checked for one place on ${day}: ${error.message}`);
		return [];
	}
}

const args = process.argv.slice(2);
const sample = args.includes("--sample");
const outAt = args.indexOf("--out");
if (outAt !== -1 && !args[outAt + 1]) throw new Error("--out needs a file name");

const config = await readJson("config.json");
const { lifeList, seenRows } = sample
	? await readJson("sample/bird-log.json")
	: await loadBirdLog();
const observations = sample
	? await readJson("sample/observations.json")
	: await loadObservations(config);

const birds = findUnseen({ stateList: NJ_STATE_LIST, lifeList, seenRows, observations });
const history = sample ? await readJson("sample/history.json") : null;
const placeDay = sample
	? async (locId, day) => history.filter((o) => o.locId === locId && o.obsDt.startsWith(day))
	: loadPlaceDay;
const result = {
	at: new Date().toISOString(),
	area: config.area,
	total: birds.length,
	birds: await addStreaks(birds.slice(0, config.maxBirds), placeDay, config.maxStreak),
};
const json = JSON.stringify(result) + "\n"; // compact: the widget takes 16 KB at most
if (outAt !== -1) {
	await writeFile(args[outAt + 1], json);
	console.log(`${birds.length} unseen species found, ${result.birds.length} written.`);
} else {
	process.stdout.write(json);
}
