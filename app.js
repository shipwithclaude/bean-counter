import { MENU, subtotal, taxAmount, tipAmount, total, perPerson } from "./cart.js";

const qty = Object.fromEntries(MENU.map((item) => [item.id, 0]));
const money = (n) => `$${n.toFixed(2)}`;
const $ = (id) => document.getElementById(id);

function renderMenu() {
  $("menu").innerHTML = MENU.map(
    (item) => `
    <li>
      <span class="name">${item.name}</span>
      <span class="price">${money(item.price)}</span>
      <span class="qty">
        <button data-id="${item.id}" data-step="-1" aria-label="Remove one">−</button>
        <output id="qty-${item.id}">${qty[item.id]}</output>
        <button data-id="${item.id}" data-step="1" aria-label="Add one">+</button>
      </span>
    </li>`
  ).join("");
}

function renderTotals() {
  const items = MENU.filter((item) => qty[item.id] > 0).map((item) => ({ price: item.price, qty: qty[item.id] }));
  const tip = Number($("tip").value);
  const people = Number($("people").value);
  const sub = subtotal(items);
  const grand = total(items, tip);
  $("subtotal").textContent = money(sub);
  $("tax").textContent = money(taxAmount(sub));
  $("tipAmount").textContent = money(tipAmount(sub, tip));
  $("total").textContent = money(grand);
  $("each").textContent = money(perPerson(grand, people));
  for (const item of MENU) $(`qty-${item.id}`).textContent = qty[item.id];
}

$("menu").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-id]");
  if (!button) return;
  qty[button.dataset.id] = Math.max(0, qty[button.dataset.id] + Number(button.dataset.step));
  renderTotals();
});
$("tip").addEventListener("change", renderTotals);
$("people").addEventListener("input", renderTotals);
$("order").addEventListener("click", () => { $("order").textContent = "Order sent ✓"; });

renderMenu();
renderTotals();
