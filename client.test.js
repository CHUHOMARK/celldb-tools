import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const data=JSON.parse(readFileSync(new URL("./coverage-2026-12-21.json",import.meta.url),"utf8"));
test("published record counts agree",async()=>{
  await import("./coverage.js");
  assert.ok(data.covered<=data.models);
  assert.ok(data.versions<=data.documents);
  assert.ok(data.multiple+data.covered<=data.documents);
});
