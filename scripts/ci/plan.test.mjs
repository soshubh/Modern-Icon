import test from "node:test";
import assert from "node:assert/strict";
import { select, native } from "./plan.mjs";

const enabled = files => Object.entries(select(files)).filter(([,value]) => value).map(([id]) => id).sort();
for (const id of native) {
  test(id + " code runs only its own native checks", () => {
    assert.deepEqual(enabled(["native/" + id + "/src/example"]), [id]);
  });
}
test("package and website edits are independent", () => {
  assert.deepEqual(enabled(["src/app/page.tsx"]), ["site"]);
  assert.deepEqual(enabled(["packages/vue/package.json"]), ["packages", "site"]);
  assert.deepEqual(enabled(["native/flutter/CHANGELOG.md"]), ["site"]);
  assert.deepEqual(enabled(["README.md"]), []);
});
test("mixed changes include every affected platform", () => {
  assert.deepEqual(enabled(["Package.swift", "native/flutter/pubspec.yaml"]), ["flutter", "swift"]);
  assert.deepEqual(enabled(["src/lib/icon-sets/actions.ts"]), [...native, "packages", "site"].sort());
  assert.deepEqual(enabled([".native-releases/taps.json"]), ["prepare"]);
  assert.deepEqual(enabled([".changeset/icon.md"]), ["packages", "prepare"]);
});
