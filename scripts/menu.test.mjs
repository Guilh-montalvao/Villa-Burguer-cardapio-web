import assert from "node:assert/strict";
import { test } from "node:test";
import { menu, features, extras, amount, sum, order } from "../app/menu.ts";
test("Cardápio da Villa", () => {
  assert.deepEqual(
    [1, 2, 3, 4, 5].map((g) => menu.filter((p) => p.group === g).length),
    [5, 15, 6, 10, 4],
  );
  assert.equal(extras.length, 21);
});
test("Cada adicional é cobrado por unidade", () => {
  for (const p of menu.filter((p) => p.price !== null))
    for (let i = 0; i < extras.length; i++) {
      assert.equal(
        amount({ id: p.id, qty: 3, note: "", extra: [i] }),
        3 * (p.price + extras[i][1]),
      );
    }
});
test("Uma cotação não vira um item grátis", () => {
  const bag = [
    { id: 0, qty: 2, extra: [0, 1], note: "Sem molho" },
    { id: 22, qty: 1, extra: [], note: "" },
  ];
  assert.equal(sum(bag), 110);
  assert.match(order(bag), /Sem molho/);
  assert.match(order(bag), /Consultar valor/);
  assert.doesNotMatch(order(bag.slice(1)), /R\$ 0,00/);
});
test("Picanha e três tipos de batata preservam a consulta no WhatsApp", () => {
  const dishes = menu.filter(
    (p) => p.group === 3 && /^(Picanha|Batata) /.test(p.name),
  );
  assert.equal(dishes.length, 4);
  const items = dishes.map(({ id }) => ({ id, qty: 1, extra: [], note: "" }));
  const message = order(items);
  for (const dish of dishes)
    assert.ok(message.includes(dish.name + " — Consultar valor"));
  assert.doesNotMatch(message, /R\$ 0,00/);
  const bravo = { id: 0, qty: 1, extra: [0, 1], note: "" };
  assert.equal(sum([...items, bravo]), 55);
});
test("Os destaques apontam para os pratos certos, sem alterar sacolas antigas", () => {
  assert.deepEqual(
    features.map((p) => p.name),
    ["Bravo", "Picanha na pedra", "Petit gâteau", "Villa Kids"],
  );
  assert.deepEqual(
    menu.slice(1, 3).map((p) => p.name),
    ["Gladiador", "Onion Burguer"],
  );
  assert.ok(features.every((p) => p.photo && p.desc && menu[p.id] === p));
  assert.deepEqual(
    features.map((p) => p.price),
    [44, null, null, 33],
  );
  const cart = features.map((p) => ({ id: p.id, qty: 1, note: "", extra: [] }));
  assert.equal(sum(cart), 77);
  assert.match(order(cart), /Picanha na pedra — Consultar valor/);
  assert.match(order(cart), /Petit gâteau — Consultar valor/);
});
