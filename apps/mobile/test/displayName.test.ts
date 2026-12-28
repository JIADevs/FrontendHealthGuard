import { test } from "node:test";
import assert from "node:assert/strict";
import { displayName } from "../src/lib/displayName.ts";

test("displayName prefers the name, then a readable email", () => {
  assert.equal(displayName("Juan Pérez", "x@y.co"), "Juan Pérez");
  assert.equal(displayName("  ", "maria.perez@gmail.com"), "Maria perez");
  assert.equal(displayName(null, "ana_lopez-2@x.co"), "Ana lopez 2");
  assert.equal(displayName(null, null), "Sin nombre");
  assert.equal(displayName(undefined, "", "otra cuenta"), "otra cuenta");
});
