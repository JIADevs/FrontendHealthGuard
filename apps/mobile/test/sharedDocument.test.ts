import { test } from "node:test";
import assert from "node:assert/strict";
import { DocumentSharedSchema } from "../../../packages/api/src/schemas";

// Flujo 26 (QA #171): the public share response has no userId, uploadedAt, subtypes, specialties or customTags.
test("parses the public shared-document response", () => {
  const doc = DocumentSharedSchema.parse({
    id: "00000000-0000-4000-8000-000000000001",
    title: "Orden de resonancia",
    description: null,
    kind: "FILE",
    fileUrl: "user/file.pdf",
    format: "pdf",
    portalUrl: null,
    portalUsername: null,
  });
  assert.equal(doc.title, "Orden de resonancia");
});
