// Pure matching logic, with no network access, so it can be tested on samples.

// Must match normName() in hobbies/bird-watching/index.html.
export function normName(str) {
	return (str || "").toLowerCase().replace(/\([^)]*\)/g, "").replace(/[^a-z\/]/g, "");
}

// What Irene has of each NJ species, as Map(name -> "photo" | "seen" | "unseen"), by the
// same rules as the website: life_list means photographed, seen_species means seen
// without a photo, and a species in both is photographed.
export function speciesStatus({ stateList, lifeList, seenRows }) {
	const logged = new Set();
	for (const b of lifeList) {
		logged.add(normName(b.species_common_name));
		if (b.species_scientific_name) logged.add(normName(b.species_scientific_name));
	}
	const seen = new Set(seenRows.map((r) => r.species_name));
	const status = new Map();
	for (const { species } of stateList) {
		for (const sp of species) {
			const photo = sp.keys.some((k) => logged.has(k));
			status.set(sp.name, photo ? "photo" : seen.has(sp.name) ? "seen" : "unseen");
		}
	}
	return status;
}

// Domestic birds and escapees share names with wild species but don't count.
function isCountable(obs) {
	return obs.exoticCategory !== "X" && !/\(.*domestic.*\)/i.test(obs.comName || "");
}

// A place name short enough for one line beside the map. It loses its county, state and
// coordinates first, then its details, then whole words. The checklist link
// still shows the full name.
// "Lake Park--North Trail (east), Mercer, New Jersey, US (40.2, -74.6)"
const PLACE_LENGTH = 22;
export function shortPlace(name, length = PLACE_LENGTH) {
	let place = (name || "")
		.replace(/\(?-?\d+\.\d+, ?-?\d+\.\d+\)?/g, "")
		.replace(/(, [^,]+)?, (New Jersey|NJ)(,? (US|United States))?\b.*$/i, "")
		.replace(/\s*--\s*/g, ", ")
		.trim();
	if (place.length > length) place = place.replace(/\s*\([^)]*\)/g, "");
	while (place.length > length && place.includes(", ")) place = place.slice(0, place.lastIndexOf(", "));
	if (place.length <= length) return place;
	const cut = place.slice(0, length + 1);
	return cut.slice(0, cut.lastIndexOf(" ") > 0 ? cut.lastIndexOf(" ") : length).replace(/[\s,(&-]+$/, "");
}

// A private place gets no name and no position, so it never shows on the map.
function whereOf(obs) {
	if (obs.locationPrivate) return { place: "Private place", lat: null, lng: null, hidden: 1 };
	const mapped = Number.isFinite(obs.lat) && Number.isFinite(obs.lng);
	return {
		place: shortPlace(obs.locName),
		lat: mapped ? Number(obs.lat.toFixed(4)) : null,
		lng: mapped ? Number(obs.lng.toFixed(4)) : null,
	};
}

// The latest report of each NJ species that Irene has no photo of, as
// Map(name -> { obs, seen }). `seen` tells the two lists of the widget apart.
export function findWithoutPhoto({ observations, ...log }) {
	const status = speciesStatus(log);
	const byKey = new Map();
	for (const { species } of log.stateList) {
		for (const sp of species) for (const k of sp.keys) byKey.set(k, sp);
	}
	const found = new Map();
	for (const obs of observations) {
		if (!isCountable(obs)) continue;
		const sp = byKey.get(normName(obs.comName)) || byKey.get(normName(obs.sciName));
		if (!sp || status.get(sp.name) === "photo") continue;
		const best = found.get(sp.name);
		if (best && best.obs.obsDt >= obs.obsDt) continue;
		found.set(sp.name, { obs, seen: status.get(sp.name) === "seen" });
	}
	return found;
}

const EARTH_MILES = 3958.8;
export function milesBetween(a, b) {
	const rad = Math.PI / 180;
	const h = Math.sin(((b.lat - a.lat) * rad) / 2) ** 2
		+ Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(((b.lng - a.lng) * rad) / 2) ** 2;
	return 2 * EARTH_MILES * Math.asin(Math.sqrt(h));
}

// What the widget needs to show any circle, with or without private places: for each
// species, its latest report in each case. So a species can have more than one report,
// such as an older one close by. `limit` is the most birds in each list, closest first.
// The two lists are birds not seen yet, and all birds without a photo, seen or not.
// A species that is in any list brings its latest report in every case, also where a list
// was cut. Without them the widget would take an older, closer report for the latest.
export function reportsByRadius({ center, radii, limit, observations, ...log }) {
	// Rounded up, so a report never slips inside a smaller circle.
	const milesOf = new Map(observations.map((o) => [o, Math.ceil(milesBetween(center, o))]));
	const totals = {};
	const latest = new Map(); // name -> its reports, one or more
	const listed = new Set();
	for (const [places, isShown] of [["public", (o) => !o.locationPrivate], ["all", () => true]]) {
		totals[places] = { unseen: [], noPhoto: [] };
		for (const radius of radii) {
			const near = observations.filter((o) => isShown(o) && milesOf.get(o) <= radius);
			const noPhoto = [...findWithoutPhoto({ ...log, observations: near })]
				.sort(([a, x], [b, y]) => milesOf.get(x.obs) - milesOf.get(y.obs) || y.obs.obsDt.localeCompare(x.obs.obsDt) || a.localeCompare(b));
			for (const [name, { obs, seen }] of noPhoto) {
				if (!latest.has(name)) latest.set(name, new Map());
				latest.get(name).set(obs, { name, seen, obs, miles: milesOf.get(obs) });
			}
			const lists = { unseen: noPhoto.filter(([, f]) => !f.seen), noPhoto };
			for (const [list, birds] of Object.entries(lists)) {
				totals[places][list].push(birds.length);
				for (const [name] of birds.slice(0, limit)) listed.add(name);
			}
		}
	}
	return { totals, reports: [...listed].flatMap((name) => [...latest.get(name).values()]) };
}

// Packs the reports small, because the widget takes 16 KB at most:
// places: [name, lat, lng], with a 1 after a private one, and birds: { name, seen, reports: [[miles, index of the place,
// time, confirmed, days with a report, checklist]] } with the newest report first.
export function pack(reports) {
	const places = [];
	const indexOf = new Map();
	const birds = new Map();
	for (const { name, seen, obs, miles, days } of [...reports].sort((a, b) => b.obs.obsDt.localeCompare(a.obs.obsDt) || a.name.localeCompare(b.name))) {
		const { place, lat, lng, hidden } = whereOf(obs);
		const key = `${place} ${lat} ${lng}`;
		if (!indexOf.has(key)) indexOf.set(key, places.push([place, lat, lng, ...(hidden ? [1] : [])]) - 1);
		if (!birds.has(name)) birds.set(name, { name, seen, reports: [] });
		birds.get(name).reports.push([
			miles,
			indexOf.get(key),
			obs.obsDt, // local New Jersey time, "YYYY-MM-DD HH:MM"
			// Ordinary reports are valid without a person reviewing them. Only a report
			// that eBird flagged as unusual, and nobody has accepted yet, is not valid.
			obs.obsValid === true ? 1 : 0,
			days ?? 1,
			obs.subId || "",
		]);
	}
	return { places, birds: [...birds.values()] };
}

// "2026-01-01 09:10" -> "2025-12-31"
export function dayBefore(obsDt) {
	const day = new Date(`${obsDt.slice(0, 10)}T00:00:00Z`);
	day.setUTCDate(day.getUTCDate() - 1);
	return day.toISOString().slice(0, 10);
}

// Adds to each report `days`: on how many of the `window` days up to and including its
// own day the bird was reported at that same place. eBird's list for a place and a day
// has each bird once, so this counts days, not checklists.
// reportsOn(locId, "YYYY-MM-DD") returns that place's observations for that day.
export async function addRepeats(reports, reportsOn, window) {
	const asked = new Map(); // several birds often share a place and a day
	const out = [];
	for (const report of reports) {
		const { locId, speciesCode, obsDt } = report.obs;
		let days = 1;
		let day = obsDt;
		for (let back = 1; locId && back < window; back++) {
			day = dayBefore(day);
			const key = `${locId} ${day}`;
			if (!asked.has(key)) asked.set(key, await reportsOn(locId, day));
			if (asked.get(key).some((o) => o.speciesCode === speciesCode)) days++;
		}
		out.push({ ...report, days });
	}
	return out;
}
