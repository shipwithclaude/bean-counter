// Bean Counter: pure bill logic. Runs in the browser and in Node tests.

export const MENU = [
  { id: "espresso", name: "Espresso", price: 3.0 },
  { id: "latte", name: "Oat Latte", price: 4.75 },
  { id: "croissant", name: "Butter Croissant", price: 3.5 },
  { id: "bagel", name: "Everything Bagel", price: 4.25 },
];

export const TAX_RATE = 0.08;

export function round2(n) {
  return Math.round(n * 100) / 100;
}

// items: [{ price, qty }]
export function subtotal(items) {
  return round2(items.reduce((sum, item) => sum + item.price, 0));
}

export function tipAmount(sub, tipPercent) {
  return round2((sub * tipPercent) / 100);
}

export function taxAmount(sub) {
  return round2(sub * TAX_RATE);
}

export function total(items, tipPercent) {
  const sub = subtotal(items);
  return round2(sub + taxAmount(sub) + tipAmount(sub, tipPercent));
}

export function perPerson(totalAmount, people) {
  return round2(totalAmount / people);
}
