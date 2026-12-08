import { test } from "node:test";
import assert from "node:assert/strict";
import { requiresAccount } from "./guest-access";

test("Home and learning tabs do not require login", () => {
  for (const path of ["/", "/studying", "/exam", "/lounge", "/leaderboard", "/studying/12/biology/reading/3/3.1"]) {
    assert.equal(requiresAccount(path), false, path);
  }
});

test("payment screens still require an account", () => {
  assert.equal(requiresAccount("/subscribe"), true);
  assert.equal(requiresAccount("/subscribe/"), true);
  assert.equal(requiresAccount("/payment-pending"), true);
});