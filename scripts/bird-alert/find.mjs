// Finds New Jersey birds reported recently on eBird that Irene hasn't seen, or has
// seen but not photographed, and writes them as the JSON that the Claude widget shows. See README.md.
//
//   node find.mjs --sample            made-up data, no network or key
//   node find.mjs [--out data.json]   live data, needs an eBird key
import { readFile, writeFile } from "node:fs/promises";
import { NJ_STATE_LIST } from "../../hobbies/bird-watching/nj-state-list.js";
import { addRepeats, findWithoutPhoto, pack, reportsByRadius } from "./match.mjs";

const here = (path) => new URL(path, import.meta.url);
const readJson = async (path) => JSON.parse(await readFile(here(path), "utf8"));

const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

async function getJson(url, headers, tries = 1) {
	const { host } = new URL(url);
	for (let left = tries - 1; ; left--) {
		const res = await fetch(url, { headers, signal: AbortSignal.timeout(30_000) });
		if (res.status === 429 && left > 0) { // too many requests: wait as long as asked, and a little more
			await sleep((Number(res.headers.get("retry-after")) || 0) * 1000 + 5_000);
			continue;
		}
		if (res.status === 403 && host === "api.ebird.org") {
			throw new Error("eBird refused the request (403). Check that the eBird key is saved, see README.md");
		}
		if (!res.ok) throw new Error(`${host} answered ${res.status}`);
		const data = await res.json();
		if (!Array.isArray(data)) throw new Error(`${host} did not return a list`);
		return data;
	}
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
// placeholder on the way out. An environment variable works too. eBird allows 500 requests
// an hour and 25 in 5 seconds, so this asks one at a time, with a pause.
const PAUSE = 220;
let asked = 0;
async function ebird(path, query, tries) {
	await sleep(PAUSE);
	asked++;
	return getJson(
		`https://api.ebird.org/v2/data/obs/${path}?${new URLSearchParams(query)}`,
		{ "x-ebirdapitoken": process.env.EBIRD_API_KEY || "placeholder" },
		tries,
	);
}

// A list for a region has only the latest report of each species, which can be far away
// while an earlier one is close. So this asks for every place of each species without a photo.
const TRIES = 6; // the birds themselves are worth waiting for
async function loadObservations(config, log) {
	const query = { back: config.daysBack, includeProvisional: config.includeUnconfirmed };
	const recent = `${encodeURIComponent(config.region)}/recent`;
	const wanted = findWithoutPhoto({ ...log, observations: await ebird(recent, query, TRIES) });
	const observations = [];
	for (const { obs: { speciesCode } } of wanted.values()) {
		observations.push(...await ebird(`${recent}/${encodeURIComponent(speciesCode)}`, query, TRIES));
	}
	return observations;
}

// One place on one day, to count repeats. That is an extra, so it must not stop or slow the
// alert, or use up the hour's requests: after a failure or many requests, no more are made.
const MOST_REQUESTS = 400;
let repeatsOff = false;
async function loadPlaceDay(locId, day) {
	if (repeatsOff) return [];
	try {
		if (asked >= MOST_REQUESTS) throw new Error(`${asked} requests made`);
		return await ebird(`${encodeURIComponent(locId)}/historic/${day.replaceAll("-", "/")}`, {
			includeProvisional: config.includeUnconfirmed,
		});
	} catch (error) {
		repeatsOff = true;
		console.error(`Not all repeat reports were counted: ${error.message}`);
		return [];
	}
}

const args = process.argv.slice(2);
const sample = args.includes("--sample");
const outAt = args.indexOf("--out");
if (outAt !== -1 && !args[outAt + 1]) throw new Error("--out needs a file name");

const config = await readJson("config.json");
const log = {
	stateList: NJ_STATE_LIST,
	...(sample ? await readJson("sample/bird-log.json") : await loadBirdLog()),
};
const observations = sample
	? await readJson("sample/observations.json")
	: await loadObservations(config, log);

const history = sample ? await readJson("sample/history.json") : null;
const placeDay = sample
	? async (locId, day) => history.filter((o) => o.locId === locId && o.obsDt.startsWith(day))
	: loadPlaceDay;
const { center, radii } = config;
const at = new Date().toISOString();
const write = ({ totals, reports }) => JSON.stringify({ at, area: config.area, radii, totals, ...pack(reports) }) + "\n";

// The widget takes 16 KB at most, so on a very busy day each list is cut to its closest birds.
const MOST_BYTES = 15_500;
let limit = config.maxBirds;
let found;
do found = reportsByRadius({ ...log, observations, center, radii, limit });
while (Buffer.byteLength(write(found)) > MOST_BYTES && --limit > 0);
found.reports = await addRepeats(found.reports, placeDay, config.repeatDays);
const { totals } = found;
const json = write(found);
if (outAt !== -1) {
	await writeFile(args[outAt + 1], json);
	console.log(radii.map((r, i) => `${r} miles: ${totals.public.unseen[i]} unseen, ${totals.public.noPhoto[i]} without a photo; with private places ${totals.all.unseen[i]} and ${totals.all.noPhoto[i]}.`).join("\n") + (sample ? "" : `\n${asked} eBird requests.`));
} else {
	process.stdout.write(json);
}
