import { test } from "node:test";
import assert from "node:assert/strict";
import { localizeDosage } from "../src/components/agenda/medicationFormat.ts";

test("localizeDosage translates the raw unit code", () => {
  assert.equal(localizeDosage("1 tablet 50 mg"), "1 tableta 50 mg");
  assert.equal(localizeDosage("2 tablet"), "2 tabletas");
  assert.equal(localizeDosage("10 drops"), "10 gotas");
  assert.equal(localizeDosage("1,5 units"), "1,5 unidades");
  assert.equal(localizeDosage("5 ml"), "5 ml");
  assert.equal(localizeDosage("—"), "—");
});
