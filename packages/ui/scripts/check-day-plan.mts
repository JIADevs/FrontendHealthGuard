// Self-check of the A + C calendar plan: node packages/ui/scripts/check-day-plan.mts
import assert from "node:assert/strict";
import { planDay } from "../src/platform/HeluAgendaCalendar/dayPlan.ts";

const day = "2026-12-03";
const at = (hhmm: string) => new Date(`${day}T${hhmm}:00`).getTime();
const med = (name: string, time: string, status?: "TAKEN" | "NOT_TAKEN") =>
  ({ type: "medication", data: { name }, cycleId: name, dayKey: day, intakeTime: `${time}:00`, intake: status ? { status } : undefined, sortKey: 0 }) as any;
const checkin = { type: "checkin", data: { recordedAt: `${day}T08:00:00` }, sortKey: 0 } as any;
const appt = (time: string) => ({ type: "appointment", data: { date: day, time, status: "PROGRAMADA", name: "Odonto" }, sortKey: 0 }) as any;

// L1: a due dose goes to the bar and leaves the list; the check-in becomes a row; done folds at the end.
let p = planDay([med("Losartán", "07:00", "TAKEN"), med("Metformina", "13:00"), med("Atorvastatina", "21:00")], { isToday: true, now: at("13:05") });
assert.equal(p.focus?.kind, "take");
assert.equal(p.focus?.events[0].data.name, "Metformina");
assert.deepEqual(p.groups.map((g) => g.key), ["anytime", "night"]);
assert.equal(p.checkInRow, true);
assert.equal(p.done.length, 1);
assert.deepEqual(p.progress, { done: 1, total: 4 });

// L9 / L11: late after 30 min; two doses at the same time go together.
p = planDay([med("Metformina", "13:00"), med("Ibuprofeno", "13:00")], { isToday: true, now: at("13:40") });
assert.equal(p.focus?.kind, "late-take");
assert.equal(p.focus?.events.length, 2);

// L4: nothing due, an appointment within 3 h wins over the check-in.
p = planDay([appt("10:00"), med("Metformina", "13:00")], { isToday: true, now: at("09:00") });
assert.equal(p.focus?.kind, "appointment");

// L2: nothing due or soon: the pending check-in goes in the bar, not as a row.
p = planDay([med("Atorvastatina", "21:00")], { isToday: true, now: at("14:00") });
assert.equal(p.focus?.kind, "checkin");
assert.equal(p.checkInRow, false);

// L3 / L13: next later today, then all done.
p = planDay([checkin, med("Atorvastatina", "21:00")], { isToday: true, now: at("14:00") });
assert.equal(p.focus?.kind, "next");
p = planDay([checkin, med("Losartán", "07:00", "TAKEN")], { isToday: true, now: at("22:00") });
assert.equal(p.focus?.kind, "all-done");
assert.equal(p.groups.length, 0);

// L15 / L17: another day has no bar focus and lists everything, done included.
p = planDay([med("Losartán", "07:00", "TAKEN"), med("Metformina", "19:00")], { isToday: false, now: at("10:00") });
assert.equal(p.focus, null);
assert.equal(p.done.length, 0);
assert.equal(p.groups.flatMap((g) => g.events).length, 2);

console.log("check-day-plan: OK");
