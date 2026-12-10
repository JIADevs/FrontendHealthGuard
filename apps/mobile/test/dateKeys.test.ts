import { test } from "node:test";
import assert from "node:assert/strict";
import { addLocalDays, localDateKey, localDateKeyFromISO, todayLocalDateKey } from "../../../packages/ui/src/platform/HeluAgendaCalendar/calendarDateUtils";

// Runs with TZ=America/Bogota (UTC−5), the users' zone: see the "test" script.

test("a timestamp late at night is still that local day, not the UTC one", () => {
  // 23:30 in Bogotá is already 04:30 of the next day in UTC (the #140 bug: Editar said 25 nov, the detail 24 nov).
  assert.equal(localDateKeyFromISO("2026-12-11T04:30:00Z"), "2026-12-10");
  assert.equal(localDateKeyFromISO("2026-12-11T05:00:00Z"), "2026-12-11");
});

test("localDateKey pads month and day", () => {
  assert.equal(localDateKey(new Date(2026, 0, 5, 23, 59)), "2026-01-05");
});

test("todayLocalDateKey is the local calendar day", () => {
  assert.equal(todayLocalDateKey(), localDateKey(new Date()));
});

test("addLocalDays crosses months, years and leap days", () => {
  assert.equal(addLocalDays("2026-12-31", 1), "2027-01-01");
  assert.equal(addLocalDays("2026-03-01", -1), "2026-02-28");
  assert.equal(addLocalDays("2028-02-28", 1), "2028-02-29");
});
