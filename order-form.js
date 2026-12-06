const orderProducts = {
  invitations: {
    name: "Invitation Cards",
    short: "Invitations",
    minimum: 1,
    materials: ["14pt text cardstock"],
    sizes: [
      { label: "4 x 6 in with envelope", price: 2 },
      { label: "8.5 x 11 in with envelope", price: 4 },
      { label: "Special material or bulk order", price: null }
    ]
  },
  boards: {
    name: "Party Sign Board",
    short: "Sign Board",
    minimum: 1,
    materials: ["Printed foam board"],
    sizes: [
      { label: "8.5 x 11 in", price: 5 },
      { label: "18 x 24 in", price: 12 },
      { label: "24 x 36 in", price: 24 },
      { label: "36 x 48 in", price: 48 },
      { label: "48 x 96 in", price: 96 },
      { label: "Custom cut shape or size", price: null }
    ]
  },
  stickers: {
    name: "Customized Stickers",
    short: "Stickers",
    minimum: 20,
    materials: ["Matte sticker paper", "Gloss sticker paper", "Water-resistant vinyl", "Clear label stock"],
    sizes: [
      { label: "Up to 2 in", price: 0.25 },
      { label: "3 to 4 in", price: 0.35 },
      { label: "Larger or custom size", price: null }
    ]
  },
  posters: {
    name: "Kids Posters",
    short: "Posters",
    minimum: 1,
    materials: ["Matte", "Gloss"],
    sizes: [
      { label: "18 x 24 in", price: 9 },
      { label: "24 x 36 in", price: 18 },
      { label: "36 x 48 in", price: 36 },
      { label: "Custom size", price: null }
    ]
  }
};

const orderDialog = document.getElementById("order-dialog");
const orderForm = document.getElementById("order-form");

if (orderDialog && orderForm) {
  const productOptions = document.getElementById("order-product-options");
  const materialSelect = document.getElementById("order-material");
  const sizeSelect = document.getElementById("order-size");
  const quantityInput = document.getElementById("order-quantity");
  const customField = document.getElementById("order-custom-field");
  const customInput = document.getElementById("order-custom");
  const totalOutput = document.getElementById("order-total");
  const minimumOutput = document.getElementById("order-minimum");
  const status = document.getElementById("order-status");
  const submitButton = document.getElementById("order-submit");

  Object.entries(orderProducts).forEach(([key, product], index) => {
    const label = document.createElement("label");
    const input = document.createElement("input");
    const text = document.createElement("span");
    input.type = "radio";
    input.name = "order-product";
    input.value = key;
    input.checked = index === 0;
    text.textContent = product.short;
    label.append(input, text);
    productOptions.appendChild(label);
  });

  function selectedProductKey() {
    return orderForm.elements["order-product"].value;
  }

  function selectedProduct() {
    return orderProducts[selectedProductKey()];
  }

  function selectedSize() {
    return selectedProduct().sizes[Number(sizeSelect.value)];
  }

  function formatMoney(amount) {
    return new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD" }).format(amount);
  }

  function fillSelect(select, items, labelForItem) {
    select.replaceChildren();
    items.forEach((item, index) => {
      const option = document.createElement("option");
      option.value = String(index);
      option.textContent = labelForItem(item);
      select.appendChild(option);
    });
  }

  function updatePrice() {
    const product = selectedProduct();
    const size = selectedSize();
    const quantity = Math.max(Number(quantityInput.value) || product.minimum, product.minimum);
    const custom = size.price === null;
    customField.hidden = !custom;
    customInput.required = custom;
    totalOutput.textContent = custom ? "Custom quote" : formatMoney(size.price * quantity);
    minimumOutput.textContent = product.minimum > 1
      ? `Minimum ${product.minimum} pieces`
      : "Before tax and delivery";
  }

  function updateProduct() {
    const product = selectedProduct();
    fillSelect(materialSelect, product.materials, (material) => material);
    fillSelect(sizeSelect, product.sizes, (size) => size.price === null
      ? `${size.label} - Request quote`
      : `${size.label} - $${size.price} each`);
    quantityInput.min = String(product.minimum);
    quantityInput.value = String(product.minimum);
    updatePrice();
  }

  function openOrder() {
    status.textContent = "Your request will be sent directly to So Little Studio.";
    status.className = "order-status";
    orderDialog.showModal();
    document.body.classList.add("order-open");
  }

  function closeOrder() {
    orderDialog.close();
    document.body.classList.remove("order-open");
  }

  document.querySelectorAll("[data-open-order]").forEach((button) => button.addEventListener("click", openOrder));
  document.querySelectorAll("[data-close-order]").forEach((button) => button.addEventListener("click", closeOrder));
  productOptions.addEventListener("change", updateProduct);
  sizeSelect.addEventListener("change", updatePrice);
  quantityInput.addEventListener("input", updatePrice);
  orderDialog.addEventListener("click", (event) => {
    if (event.target === orderDialog) closeOrder();
  });
  orderDialog.addEventListener("close", () => document.body.classList.remove("order-open"));

  orderForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!orderForm.reportValidity()) return;

    const product = selectedProduct();
    const size = selectedSize();
    const quantity = Number(quantityInput.value);
    const custom = size.price === null;
    const estimatedTotal = custom ? "Custom quote requested" : formatMoney(size.price * quantity);
    const sizeDescription = custom ? `${size.label}: ${customInput.value.trim()}` : size.label;
    const customerName = document.getElementById("order-name").value.trim();

    submitButton.disabled = true;
    submitButton.firstChild.textContent = "Sending... ";
    status.textContent = "Sending your request securely...";
    status.className = "order-status";

    const payload = {
      access_key: "9b335a55-e7fe-4fa5-85c0-626ca7e6537b",
      subject: `${product.name} request from ${customerName}`,
      from_name: "So Little Studio Website",
      product: product.name,
      material: materialSelect.options[materialSelect.selectedIndex].textContent,
      size: sizeDescription,
      quantity: String(quantity),
      estimated_total: estimatedTotal,
      customer_name: customerName,
      email: document.getElementById("order-email").value.trim(),
      phone: document.getElementById("order-phone").value.trim() || "Not provided",
      event_date: document.getElementById("order-date").value || "Not provided",
      notes: document.getElementById("order-notes").value.trim() || "None provided",
      botcheck: ""
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || "Submission failed");
      orderForm.reset();
      productOptions.querySelector("input").checked = true;
      updateProduct();
      status.textContent = "Thank you! Your request has been sent. We will reply by email.";
      status.className = "order-status is-success";
    } catch (error) {
      status.textContent = "We could not send your request. Please check your connection and try again.";
      status.className = "order-status is-error";
    } finally {
      submitButton.disabled = false;
      submitButton.firstChild.textContent = "Send Request ";
    }
  });

  updateProduct();
}
