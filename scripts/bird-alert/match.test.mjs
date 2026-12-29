import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { NJ_STATE_LIST } from "../../hobbies/bird-watching/nj-state-list.js";
import { addRepeats, dayBefore, findWithoutPhoto, milesBetween, pack, reportsByRadius, shortPlace } from "./match.mjs";

const read = async (name) => JSON.parse(await readFile(new URL(`sample/${name}`, import.meta.url), "utf8"));
const log = { stateList: NJ_STATE_LIST, ...(await read("bird-log.json")) };
const observations = await read("observations.json");
const center = { lat: 40.28, lng: -74.7 };
const find = (radii, limit = 40, from = observations) => reportsByRadius({ ...log, observations: from, center, radii, limit });
const names = (reports, seen) => pack(reports).birds.filter((b) => b.seen === seen).map((b) => b.name);
const { reports } = find([10]);
const { places, birds } = pack(reports);
const at = (name) => birds.find((b) => b.name === name).reports;

test("lists only countable NJ species without a photo, newest first", () => {
	assert.deepEqual(names(reports, false), [
		"Painted Bunting",
		"Blue Jay",
		"Yellow-rumped Warbler",
		"Snow Goose",
		"Black-bellied Whistling-Duck",
	]);
});

test("keeps seen birds without a photo in their own list, and leaves photographed ones out", () => {
	const all = findWithoutPhoto({ ...log, observations });
	assert.deepEqual([...all].filter(([, f]) => f.seen).map(([name]) => name), ["Wood Duck"]);
	assert.deepEqual(names(reports, true), ["Wood Duck"]);
	assert.ok(!all.has("Canada Goose"));
	const both = { ...log, lifeList: [...log.lifeList, { species_common_name: "Wood Duck" }] };
	assert.ok(!findWithoutPhoto({ ...both, observations }).has("Wood Duck"));
});

test("keeps the most recent report of a species", () => {
	assert.equal(at("Snow Goose").length, 1);
	const [[, place, time]] = at("Snow Goose");
	assert.equal(places[place][0], "Sample Lake");
	assert.equal(time, "2026-12-28 07:45");
});

test("flags unconfirmed reports and hides private places", () => {
	const [[, place, , confirmed]] = at("Painted Bunting");
	assert.equal(confirmed, 0);
	assert.deepEqual(places[place], ["Private place", null, null, 1]);
	assert.equal(at("Blue Jay")[0][3], 1);
});

test("measures miles", () => {
	// New York to Philadelphia, city hall to city hall
	assert.equal(Math.round(milesBetween({ lat: 40.7128, lng: -74.006 }, { lat: 39.9526, lng: -75.1652 })), 81);
});

test("keeps the latest report inside each circle", () => {
	const jay = observations.find((o) => o.comName === "Blue Jay");
	const far = { ...jay, lat: 40.5, lng: -74.5, locId: "L99", locName: "Far Woods", obsDt: "2026-12-28 16:00" };
	const tooFar = { ...jay, lat: 41.3, lng: -74.5, locId: "L98", locName: "Farther Woods", obsDt: "2026-12-28 17:00" };
	const wide = find([10, 20, 50], 40, [jay, far, tooFar]);
	assert.deepEqual(wide.totals.all, { unseen: [1, 1, 1], noPhoto: [1, 1, 1] });
	assert.deepEqual(pack(wide.reports).birds[0].reports.map(([miles, , time]) => [miles, time]), [
		[19, "2026-12-28 16:00"],
		[7, "2026-12-28 10:05"],
	]);
	assert.deepEqual(find([10], 2).totals.all.unseen, [5]); // the count is whole when the list is cut
});

test("keeps the latest public report beside a later private one", () => {
	const jay = observations.find((o) => o.comName === "Blue Jay");
	const garden = { ...jay, locationPrivate: true, locId: "L97", locName: "A garden", obsDt: "2026-12-28 18:00" };
	const both = find([10], 40, [jay, garden]);
	assert.deepEqual(pack(both.reports).birds[0].reports.map(([, , time]) => time), ["2026-12-28 18:00", "2026-12-28 10:05"]);
	const only = find([10], 40, [garden]);
	assert.deepEqual(only.totals, { public: { unseen: [0], noPhoto: [0] }, all: { unseen: [1], noPhoto: [1] } });
});

test("keeps the closest birds when a list is cut", () => {
	const cut = find([10], 1).reports.filter((r) => !r.seen);
	const closest = Math.min(...reports.filter((r) => !r.seen).map((r) => r.miles));
	assert.equal(cut.filter((r) => r.miles === closest).length, 1);
	assert.ok(cut.length < 5);
});

test("a cut list still brings the latest report of its birds", () => {
	const jay = observations.find((o) => o.comName === "Blue Jay");
	const goose = observations.find((o) => o.comName === "Snow Goose" && o.locName === "Sample Lake");
	const farJay = { ...jay, lat: 40.6, lng: -74.5, locId: "L96", locName: "Far Woods", obsDt: "2026-12-28 17:00" };
	const farGoose = { ...goose, lat: 40.5, lng: -74.5, locId: "L95", locName: "Far Lake", obsDt: "2026-12-28 17:00" };
	// At 50 miles only the goose fits. The jay is there for the 10 miles, so its later, farther report must come too.
	const { reports } = find([10, 50], 1, [{ ...jay, lat: 40.28, lng: -74.7 }, farJay, farGoose]);
	const times = Object.fromEntries(pack(reports).birds.map((b) => [b.name, b.reports.map(([, , time]) => time)]));
	assert.deepEqual(times["Blue Jay"], ["2026-12-28 17:00", "2026-12-28 10:05"]);
	assert.deepEqual(times["Snow Goose"], ["2026-12-28 17:00"]);
});

test("counts seen birds in the list without a photo, not in the unseen one", () => {
	assert.deepEqual(find([10]).totals.public, { unseen: [4], noPhoto: [5] });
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

test("counts the days with a report at the same place", async () => {
	const history = await read("history.json");
	let requests = 0;
	const reportsOn = async (locId, day) => {
		requests++;
		return history.filter((o) => o.locId === locId && o.obsDt.startsWith(day));
	};
	const unseen = reports.filter((r) => !r.seen);
	const days = async (window) => Object.fromEntries((await addRepeats(unseen, reportsOn, window)).map((r) => [r.name, r.days]));
	assert.deepEqual(await days(3), {
		"Painted Bunting": 1,
		"Blue Jay": 1, // the day before it was at another place
		"Yellow-rumped Warbler": 2,
		"Snow Goose": 3,
		"Black-bellied Whistling-Duck": 2,
	});
	assert.equal(requests, 9); // a shared place and day is asked for once
	assert.equal((await days(2))["Snow Goose"], 2);
	assert.equal((await days(5))["Snow Goose"], 4); // a day without a report in between
});

test("steps back over a new year", () => {
	assert.equal(dayBefore("2027-01-01 07:00"), "2026-12-31");
});
