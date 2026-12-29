import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { NJ_STATE_LIST } from "../../hobbies/bird-watching/nj-state-list.js";
import { addStreaks, dayBefore, findUnseen, shortPlace } from "./match.mjs";

const read = async (name) => JSON.parse(await readFile(new URL(`sample/${name}`, import.meta.url), "utf8"));
const { lifeList, seenRows } = await read("bird-log.json");
const observations = await read("observations.json");
const birds = findUnseen({ stateList: NJ_STATE_LIST, lifeList, seenRows, observations });

test("lists only unseen, countable NJ species, newest first", () => {
	assert.deepEqual(birds.map((b) => b.name), [
		"Painted Bunting",
		"Blue Jay",
		"Yellow-rumped Warbler",
		"Snow Goose",
		"Black-bellied Whistling-Duck",
	]);
});

test("keeps the most recent report of a species", () => {
	const goose = birds.find((b) => b.name === "Snow Goose");
	assert.equal(goose.place, "Sample Lake");
	assert.equal(goose.count, 12);
});

test("flags unconfirmed reports and hides private places", () => {
	assert.equal(birds[0].confirmed, false);
	assert.equal(birds[0].place, "Private place");
	assert.equal(birds[1].confirmed, true);
});

test("gives public places a position and private ones none", () => {
	const at = (name) => birds.find((b) => b.name === name);
	assert.deepEqual([at("Snow Goose").lat, at("Snow Goose").lng], [40.27, -74.64]);
	assert.deepEqual([at("Painted Bunting").lat, at("Painted Bunting").lng], [null, null]);
});

test("shortens place names", () => {
	const full = "Sample Lake Park--North Trail, Mercer, New Jersey, US (40.28, -74.65)";
	assert.equal(shortPlace(full, 30), "Sample Lake Park, North Trail");
	assert.equal(shortPlace(full, 20), "Sample Lake Park");
	assert.equal(shortPlace("Sample Farm (Sample County Park NW)", 30), "Sample Farm");
	assert.equal(shortPlace("Sample River Wildlife Management Area--Parking Lot", 30), "Sample River Wildlife");
	assert.equal(shortPlace("Sample Lake", 20), "Sample Lake");
	assert.equal(shortPlace(undefined, 20), "");
});

test("counts days in a row at the same place only", async () => {
	const history = await read("history.json");
	let requests = 0;
	const reportsOn = async (locId, day) => {
		requests++;
		return history.filter((o) => o.locId === locId && o.obsDt.startsWith(day));
	};
	const withStreaks = await addStreaks(birds, reportsOn, 7);
	const streak = Object.fromEntries(withStreaks.map((b) => [b.name, b.streak]));
	assert.deepEqual(streak, {
		"Painted Bunting": 1,
		"Blue Jay": 1, // the day before it was at another place
		"Yellow-rumped Warbler": 1,
		"Snow Goose": 3, // a gap ends the count
		"Black-bellied Whistling-Duck": 2,
	});
	assert.equal(requests, 6); // a shared place and day is asked for once
	assert.ok(withStreaks.every((b) => !("locId" in b) && !("speciesCode" in b)));
	assert.equal((await addStreaks(birds, reportsOn, 2)).find((b) => b.name === "Snow Goose").streak, 2);
});

test("steps back over a new year", () => {
	assert.equal(dayBefore("2027-01-01 07:00"), "2026-12-31");
});
