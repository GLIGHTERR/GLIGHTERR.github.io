import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const workflow = readFileSync(new URL("../deploy-pages.yml", import.meta.url), "utf8");

test("accepts immutable provenance from the source preview workflows", () => {
  assert.match(workflow, /workflow_dispatch:\n    inputs:/);
  assert.match(workflow, /source_repo:/);
  assert.match(workflow, /source_sha:/);
  assert.match(workflow, /public_sha:/);
  assert.match(workflow, /ref: \$\{\{ inputs\.public_sha \|\| github\.sha \}\}/);
  assert.match(workflow, /test "\$PUBLIC_SHA" = "\$\(git rev-parse HEAD\)"/);
  assert.match(workflow, /\^\[0-9a-f\]\{40\}\$/);
});

test("serializes Page deployments and records deploy evidence", () => {
  assert.match(workflow, /group: pages[\s\S]*cancel-in-progress: false/);
  assert.match(workflow, /Publish deployment evidence/);
  assert.match(workflow, /Pages URL: \$PAGE_URL/);
});
