import { test } from "node:test";
import assert from "node:assert/strict";
import { nameFromFileTitle } from "../src/components/missions/missionCopy.ts";

test("nameFromFileTitle cleans raw file names", () => {
  assert.equal(nameFromFileTitle("orden_resonancia"), "Orden resonancia");
  assert.equal(nameFromFileTitle("orden__resonancia_rodilla.pdf"), "Orden resonancia rodilla");
  assert.equal(nameFromFileTitle("TSH 2026"), "TSH 2026");
  assert.equal(nameFromFileTitle(""), "");
});
