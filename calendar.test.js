import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { available, dayKey } from "./src/calendar.js";
const now = Date.parse("2027-01-04T08:15Z");
test("Tunis hours and past starts", () => {
  const slots = available("2027-01-04", [], now);
  assert.equal(slots.length, 17);
  assert.equal(slots[0], "09:30");
  assert.equal(slots.at(-1), "17:30");
  assert.equal(dayKey(new Date("2027-01-03T23:15Z")), "2027-01-04");
});
test("weekends and occupied times", () => {
  assert.deepEqual(available("2027-01-09", [], now), []);
  assert.deepEqual(available("2027-01-10", [], now), []);
  const slots = available("2027-01-05", ["2027-01-05 09:30"], now);
  assert.equal(slots.length, 17);
  assert.ok(!slots.includes("09:30"));
});
test("server enforces hours and rejects duplicate slots while retaining messages", () => {
  const rows = [];
  const app = {
    Utilities: {
      formatDate: (d) =>
        new Date(+d + 3600000).toISOString().slice(0, 16).replace("T", " "),
    },
    LockService: {
      getScriptLock: () => ({ tryLock: () => true, releaseLock() {} }),
    },
    SpreadsheetApp: { flush() {} },
    Date: class extends Date {
      constructor(v) {
        super(v ?? now);
      }
    },
  };
  vm.runInNewContext(readFileSync("google/Code.gs", "utf8"), app);
  app.json = (x) => x;
  app.requests = () => ({
    getLastRow: () => 1 + rows.length,
    getRange: () => ({
      getDisplayValues: () => rows.map((row) => [row[4]]),
      setNumberFormat() {
        return this;
      },
      setValues: ([row]) => rows.push(row),
    }),
  });
  app.notifyRow = () => {};
  const post = (slot) =>
    app.doPost({
      postData: {
        contents: JSON.stringify({
          slot,
          name: "=1",
          email: "example@example.org",
          message: "Test",
        }),
      },
    });
  for (const slot of [
    "2027-01-04 09:00",
    "2027-01-05 18:00",
    "2027-01-09 10:00",
    "2027-01-05 10:15",
  ])
    assert.equal(post(slot).error, "taken");
  assert.ok(post("2027-01-05 09:00").ok);
  assert.equal(post("2027-01-05 09:00").error, "taken");
  assert.ok(post("2027-01-05 09:30").ok);
  assert.ok(post("").ok);
  assert.equal(rows.length, 3);
  assert.equal(rows[0][1], "'=1");
});

import { displayTime } from "./src/calendar.js";
test("Paris changes with daylight saving, Tunis stays fixed", () => {
  assert.equal(displayTime("2027-03-26", "09:00", "Europe/Paris"), "09:00");
  assert.equal(displayTime("2027-03-29", "09:00", "Europe/Paris"), "10:00");
  assert.equal(displayTime("2027-07-02", "17:30", "Europe/Paris"), "18:30");
  assert.equal(displayTime("2027-07-02", "17:30", "Africa/Tunis"), "17:30");
  assert.equal(displayTime("2027-11-01", "17:30", "Europe/Paris"), "17:30");
});
