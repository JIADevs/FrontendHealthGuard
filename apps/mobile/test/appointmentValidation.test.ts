import assert from "node:assert/strict";
import { test } from "node:test";
import { validateAppointmentFields } from "../../../packages/api/src/appointmentValidation";

const base = { date: "2027-01-15", time: "10:00", modality: "PRESENCIAL", location: "", videoCallLink: "", duration: "" };

test("the place summary goes away once the place is written (Flujo 4)", () => {
  assert.equal(validateAppointmentFields(base).message, "El lugar es obligatorio para citas presenciales.");
  const fixed = validateAppointmentFields({ ...base, location: "Clínica Central" });
  assert.equal(fixed.message, null);
  assert.deepEqual(fixed.errors, {});
});

test("duration must be a whole number of at least 1 minute (Flujo 27)", () => {
  const ok = { ...base, location: "Clínica Central" };
  for (const bad of ["0", "-5", "1.5", "abc"]) {
    assert.equal(validateAppointmentFields({ ...ok, duration: bad }).errors.duration, "La duración debe ser de al menos 1 minuto.");
  }
  assert.equal(validateAppointmentFields({ ...ok, duration: "30" }).errors.duration, undefined);
  assert.equal(validateAppointmentFields({ ...ok, duration: "" }).errors.duration, undefined);
});
