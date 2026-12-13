import { test } from "node:test";
import assert from "node:assert/strict";
import { subtotal, tipAmount, taxAmount, total, perPerson } from "./cart.js";

test("subtotal counts every item", () => {
  const items = [
    { price: 3.0, qty: 2 },
    { price: 4.75, qty: 1 },
  ];
  assert.equal(subtotal(items), 10.75);
});

test("tip is a percent of the subtotal", () => {
  assert.equal(tipAmount(20, 15), 3);
});

test("tax is 8%", () => {
  assert.equal(taxAmount(10), 0.8);
});

test("total adds tax and tip", () => {
  assert.equal(total([{ price: 10, qty: 1 }], 10), 11.8);
});

test("split evenly", () => {
  assert.equal(perPerson(30, 3), 10);
});
