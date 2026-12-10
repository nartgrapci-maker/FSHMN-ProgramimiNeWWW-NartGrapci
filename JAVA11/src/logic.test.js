import test from "node:test";
import assert from "node:assert/strict";
import { activities } from "./data.js";
import { search, reserve, total, formatPrice } from "./logic.js";

test("kërkimi në titull dhe kategori", () => {
  assert.equal(search(activities, "").length, 8);
  assert.equal(search(activities, "   ").length, 8);
  assert.equal(search(activities, "shkencë").length, 3);
  assert.equal(search(activities, "art").length, 4); // 3 në kategorinë Art + "Harta e yjeve"
  assert.equal(search(activities, "  YJEVE ").length, 1);
  assert.equal(search(activities, "xyz").length, 0);
});

test("rezervimi zbret vendet pa ndryshuar origjinalin", () => {
  const next = reserve(activities, 1);
  assert.equal(next.find((a) => a.id === 1).places, 2);
  assert.equal(activities[0].places, 3);
  assert.equal(reserve(activities, 2).find((a) => a.id === 2).places, 0);
});

test("totali dhe çmimi", () => {
  assert.equal(total([{ price: 5 }, { price: 0 }, { price: 12 }]), 17);
  assert.equal(total([]), 0);
  assert.equal(formatPrice(0), "Falas");
  assert.equal(formatPrice(7), "7 €");
});
