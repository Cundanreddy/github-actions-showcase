const test = require("node:test");
const assert = require("node:assert/strict");
const { add, isEven } = require("../src/index.js");

test("add() sums two numbers", () => {
  assert.equal(add(2, 3), 5);
  assert.equal(add(-1, 1), 0);
});

test("isEven() detects even numbers", () => {
  assert.equal(isEven(4), true);
  assert.equal(isEven(7), false);
});
