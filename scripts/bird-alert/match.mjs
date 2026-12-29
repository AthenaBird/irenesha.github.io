// Pure matching logic, with no network access, so it can be tested on samples.

// Must match normName() in hobbies/bird-watching/index.html.
export function normName(str) {
	return (str || "").toLowerCase().replace(/\([^)]*\)/g, "").replace(/[^a-z\/]/g, "");
}

// Names of the NJ species Irene has seen, by the same rules as the website:
// anything in life_list (photographed), plus seen_species (seen, no photo).
export function seenSpecies(stateList, lifeList, seenRows) {
	const logged = new Set();
	for (const b of lifeList) {
		logged.add(normName(b.species_common_name));
		if (b.species_scientific_name) logged.add(normName(b.species_scientific_name));
	}
	const seen = new Set(seenRows.map((r) => r.species_name));
	for (const { species } of stateList) {
		for (const sp of species) if (sp.keys.some((k) => logged.has(k))) seen.add(sp.name);
	}
	return seen;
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
	if (obs.locationPrivate) return { place: "Private place", lat: null, lng: null };
	const mapped = Number.isFinite(obs.lat) && Number.isFinite(obs.lng);
	return {
		place: shortPlace(obs.locName),
		lat: mapped ? Number(obs.lat.toFixed(4)) : null,
		lng: mapped ? Number(obs.lng.toFixed(4)) : null,
	};
}

// The unseen NJ species among eBird observations: one entry per species, at
// its most recent report, newest first.
export function findUnseen({ stateList, lifeList, seenRows, observations }) {
	const seen = seenSpecies(stateList, lifeList, seenRows);
	const byKey = new Map();
	for (const { species } of stateList) {
		for (const sp of species) for (const k of sp.keys) byKey.set(k, sp);
	}
	const found = new Map();
	for (const obs of observations) {
		if (!isCountable(obs)) continue;
		const sp = byKey.get(normName(obs.comName)) || byKey.get(normName(obs.sciName));
		if (!sp || seen.has(sp.name)) continue;
		const best = found.get(sp.name);
		if (best && best.obsDt >= obs.obsDt) continue;
		found.set(sp.name, obs);
	}
	return [...found]
		.map(([name, o]) => ({
			name,
			...whereOf(o),
			seenAt: o.obsDt, // local New Jersey time, "YYYY-MM-DD HH:MM"
			count: o.howMany ?? 0, // 0: present, not counted
			// Ordinary reports are valid without a person reviewing them. Only a report
			// that eBird flagged as unusual, and nobody has accepted yet, is not valid.
			confirmed: o.obsValid === true,
			url: o.subId ? `https://ebird.org/checklist/${encodeURIComponent(o.subId)}` : "",
			obsDt: o.obsDt,
			locId: o.locId, // these two are for addStreaks, which takes them out again
			speciesCode: o.speciesCode,
		}))
		.sort((a, b) => b.obsDt.localeCompare(a.obsDt) || a.name.localeCompare(b.name))
		.map(({ obsDt, ...bird }) => bird);
}

// "2026-01-01 09:10" -> "2025-12-31"
export function dayBefore(obsDt) {
	const day = new Date(`${obsDt.slice(0, 10)}T00:00:00Z`);
	day.setUTCDate(day.getUTCDate() - 1);
	return day.toISOString().slice(0, 10);
}

// Adds to each bird its streak: on how many days in a row, up to and including its
// latest report, it was reported at that same place. 1 means that day only.
// reportsOn(locId, "YYYY-MM-DD") returns that place's observations for that day.
export async function addStreaks(birds, reportsOn, maxDays) {
	const asked = new Map(); // several birds often share a place and a day
	const reports = (locId, day) => {
		const key = `${locId} ${day}`;
		if (!asked.has(key)) asked.set(key, reportsOn(locId, day));
		return asked.get(key);
	};
	return Promise.all(birds.map(async ({ locId, speciesCode, ...bird }) => {
		let streak = 1;
		let day = dayBefore(bird.seenAt);
		while (locId && streak < maxDays) {
			const there = await reports(locId, day);
			if (!there.some((o) => o.speciesCode === speciesCode)) break;
			streak++;
			day = dayBefore(day);
		}
		return { ...bird, streak };
	}));
}
