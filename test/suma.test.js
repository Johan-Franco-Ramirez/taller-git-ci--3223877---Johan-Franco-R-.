const test = require("node:test");
const assert = require("node:assert/strict");
const { suma } = require("../src/app");

test("La suma debe funcionar", () => {
  assert.strictEqual(suma(2, 3), 5);
});
