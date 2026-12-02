const filters = document.querySelector(".product-filters");
const productCards = [...document.querySelectorAll(".product-card")];
const status = document.getElementById("product-status");

if (filters && status && productCards.length) {
  const buttons = [...filters.querySelectorAll("button[data-filter]")];
  filters.hidden = false;

  filters.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-filter]");
    if (!button || !filters.contains(button)) return;

    const category = button.dataset.filter;
    let count = 0;
    for (const card of productCards) {
      card.hidden = category !== "all" && card.dataset.category !== category;
      if (!card.hidden) count += 1;
    }
    for (const filter of buttons) {
      filter.setAttribute("aria-pressed", String(filter === button));
    }
    status.textContent = `${button.textContent}: ${count} ${count === 1 ? "product" : "products"}`;
  });
}
