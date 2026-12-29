import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { NJ_STATE_LIST } from "../../hobbies/bird-watching/nj-state-list.js";
import { findUnseen, shortPlace } from "./match.mjs";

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

test("shortens place names between words", () => {
	assert.equal(shortPlace("Sample Lake Park--North Trail, Mercer, New Jersey, US (40.28, -74.65)"), "Sample Lake Park, North Trail");
	assert.equal(shortPlace("Sample River Wildlife Management Area--Parking Lot"), "Sample River Wildlife Management");
	assert.equal(shortPlace("Sample Lake"), "Sample Lake");
	assert.equal(shortPlace(undefined), "");
});
