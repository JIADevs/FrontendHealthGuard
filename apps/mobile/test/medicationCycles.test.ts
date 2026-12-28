import { test } from "node:test";
import assert from "node:assert/strict";
import type { MedicationCycle } from "@helu/api";
import {
  cycleDayProgress,
  cycleStatus,
  finishedCycleUpdate,
  formatNextDose,
  isCycleActive,
  scheduledNextIntake,
  weekAdherence,
} from "../src/components/agenda/medicationCycles";

// Runs with TZ=America/Bogota (UTC−5): see the "test" script.
const at = (y: number, m: number, d: number, h = 0, min = 0) => new Date(y, m - 1, d, h, min).getTime();

function cycle(over: Partial<MedicationCycle> = {}): MedicationCycle {
  return {
    id: "00000000-0000-4000-8000-000000000001",
    medicationId: "00000000-0000-4000-8000-000000000002",
    treatmentIds: [],
    dosage: "1 tableta",
    frequency: 12,
    frequencyUnit: "HOUR",
    startDate: "2026-12-01",
    endDate: "2026-12-10",
    firstIntakeTime: "2026-12-01T12:00:00Z", // 07:00 in Bogotá
    nextIntakeTime: null,
    reminderOffsets: [],
    intakes: [],
    deliveries: [],
    ...over,
  } as MedicationCycle;
}

test("a cycle stays active until the end of its last local day", () => {
  assert.equal(isCycleActive(cycle(), at(2026, 12, 10, 23, 59)), true);
  assert.equal(isCycleActive(cycle(), at(2026, 12, 11, 0, 0)), false);
});

test("an end date sent as a UTC timestamp counts as that local day", () => {
  const c = cycle({ endDate: "2026-12-10T05:00:00Z" }); // 00:00 of 10 Dec in Bogotá
  assert.equal(isCycleActive(c, at(2026, 12, 10, 23, 59)), true);
  assert.equal(isCycleActive(c, at(2026, 12, 11, 0, 1)), false);
});

test("a cycle without an end date never finishes", () => {
  assert.equal(isCycleActive(cycle({ endDate: null }), at(2030, 1, 1)), true);
});

test("status: en curso, termina hoy, finalizado", () => {
  assert.equal(cycleStatus(cycle(), at(2026, 12, 9, 20)), "active");
  assert.equal(cycleStatus(cycle(), at(2026, 12, 10, 8)), "ends-today");
  assert.equal(cycleStatus(cycle(), at(2026, 12, 11, 0, 0)), "finished");
});

test("day progress counts today and stops at the last day", () => {
  assert.deepEqual(cycleDayProgress(cycle(), at(2026, 12, 10, 21)), { day: 10, total: 10, ratio: 1 });
  assert.deepEqual(cycleDayProgress(cycle(), at(2026, 12, 20)), { day: 10, total: 10, ratio: 1 });
  assert.equal(cycleDayProgress(cycle(), at(2026, 11, 30)).day, 0);
  assert.deepEqual(cycleDayProgress(cycle({ endDate: null }), at(2026, 12, 3)), { day: 3, total: null, ratio: null });
});

test("next dose on schedule is kept; a drifted one snaps back to the schedule", () => {
  const onSchedule = cycle({ nextIntakeTime: "2026-12-05T00:00:00Z" }); // 19:00, a 12 h slot after 07:00
  assert.equal(scheduledNextIntake(onSchedule), onSchedule.nextIntakeTime);
  const drifted = cycle({ nextIntakeTime: "2026-12-05T04:21:00Z" }); // 23:21, tap time + 12 h
  assert.equal(scheduledNextIntake(drifted), "2026-12-05T00:00:00.000Z");
});

test("next dose reads «hoy» / «mañana» by local day, across midnight", () => {
  const now = at(2026, 12, 10, 22);
  assert.match(formatNextDose("2026-12-11T04:30:00Z", now), /^hoy /); // 23:30 local, still today
  assert.match(formatNextDose("2026-12-11T12:00:00Z", now), /^mañana /);
});

test("the weekly goal counts doses due since Monday, not the last 7 days", () => {
  // Every 12 h at 07:00 / 19:00 since 1 Dec, no end. Thursday 10 Dec 20:00: Mon–Thu are 8 doses due.
  const c = cycle({
    endDate: null,
    intakes: [{ scheduledTime: "2026-12-07T12:00:00Z", status: "TAKEN" }] as MedicationCycle["intakes"],
  });
  const week = weekAdherence([{ cycles: [c] } as never], at(2026, 12, 10, 20, 0));
  assert.deepEqual(week, { taken: 1, due: 8, days: 4 });
});

test("the weekly goal is empty when nothing was due yet", () => {
  assert.equal(weekAdherence([], at(2026, 12, 10, 20, 0)), null);
});

// QA #171, Flujo 17: «Finalizar ciclo» must drop today's pending doses and stop the reminders.
test("finishing a cycle ends it yesterday, so it is no longer active today", () => {
  const now = at(2026, 12, 27, 10, 0);
  const update = finishedCycleUpdate(now);
  assert.deepEqual(update, { endDate: "2026-12-26", nextIntakeTime: null });
  assert.equal(isCycleActive(cycle(update), now), false);
});

test("finishing a cycle just after midnight ends it on the previous local day", () => {
  assert.equal(finishedCycleUpdate(at(2027, 1, 1, 0, 30)).endDate, "2026-12-31");
});
