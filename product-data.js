const kidsImage = "reference-images/kids-print-collage-hero.png";

const kidsDefaults = {
  theme: "kids",
  brand: "So Little Studio",
  homeHref: "index-kids.html",
  backHref: "index-kids.html#products",
  backLabel: "Back to Kids Products"
};

const products = {
  "foam-board-cutouts": {
    ...kidsDefaults,
    title: "Party Sign Board",
    category: "Kids Party Displays",
    image: "reference-images/foam-board-group.png",
    images: ["reference-images/foam-board-green.png", "reference-images/foam-board-blue.png", "reference-images/foam-board-pink.png", "reference-images/party-sign-princess.png", "reference-images/party-sign-dinosaur.png"],
    description: "Personalized party signs in regular rectangular sizes or custom cut shapes.",
    startingPrice: "From $5 each",
    enquiryEmail: "sosostudio01@gmail.com",
    quote: {
      minimumQuantity: 1,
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
    sizes: ["Regular: 8.5 x 11 in", "Regular: 18 x 24 in", "Regular: 24 x 36 in", "Regular: 36 x 48 in", "Regular: 48 x 96 in", "Cut shape: custom dimensions"],
    sizePrices: [["Regular - 8.5 x 11 in", "$5 each"], ["Regular - 18 x 24 in", "$12 each"], ["Regular - 24 x 36 in", "$24 each"], ["Regular - 36 x 48 in", "$48 each"], ["Regular - 48 x 96 in", "$96 each"], ["Cut shape - custom size", "Special enquiry"]],
    materials: ["Printed foam board", "Freestanding support options available on request"],
    prices: ["Quoted based on size, quantity, shape and finishing"]
  },
  "birthday-invitations": {
    ...kidsDefaults,
    title: "Birthday Invitations",
    category: "Kids Party Print",
    image: "reference-images/kids-party-invitations.png",
    images: ["reference-images/invitation-dinosaur-no-envelope.png", "reference-images/invitation-woodland-no-envelope.png"],
    description: "Custom party invitations featuring your child's favorite theme, colors, and details.",
    startingPrice: "From $2 / set",
    enquiryEmail: "sosostudio01@gmail.com",
    quote: {
      minimumQuantity: 1,
      materials: ["14pt text cardstock"],
      sizes: [
        { label: "4 x 6 in", price: 2 },
        { label: "8.5 x 11 in", price: 4 },
        { label: "Special material or bulk order", price: null }
      ]
    },
    sizes: ["4 x 6 in", "8.5 x 11 in"],
    materials: ["14pt text cardstock"],
    prices: ["4 x 6 in: $2 / set with envelope", "8.5 x 11 in: $4 / set with envelope"]
  },
  "party-signs": {
    ...kidsDefaults,
    title: "Party Signs",
    category: "Kids Party Print",
    image: kidsImage,
    description: "Welcome signs, dessert table signs, milestone boards, and room signs for kids parties.",
    startingPrice: "From $45",
    sizes: ["8 x 10 in tabletop sign", "11 x 17 in poster", "18 x 24 in foam board", "24 x 36 in large display"],
    materials: ["Poster paper", "Foam board", "Mounted cardstock", "Reusable lightweight board"],
    prices: ["Small tabletop sign: $45-$75", "11 x 17 in poster: $55-$90", "18 x 24 in board: $85-$150", "24 x 36 in board: $130-$240"]
  },
  "name-stickers": {
    ...kidsDefaults,
    title: "Customized Stickers",
    category: "Kids Labels",
    image: "reference-images/customized-stickers-round-square.png",
    images: [
      "reference-images/customized-stickers-heart.png",
      "reference-images/customized-stickers-excavator.png",
      "reference-images/customized-stickers-princess.png"
    ],
    description: "Personalized sticker sheets for lunchboxes, water bottles, folders, books, party favors, and classroom supplies.",
    startingPrice: "From $0.25 each",
    enquiryEmail: "sosostudio01@gmail.com",
    priceEnquiryLabel: "Larger sizes or bulk orders: on request",
    enquirySubject: "Customized Sticker enquiry",
    enquiryBody: "Hello So Little Studio,\n\nI would like a quote for customized stickers.\n\nSticker size:\nShape:\nQuantity:\nTheme or design:\n\nThank you!",
    quote: {
      minimumQuantity: 20,
      materials: ["Matte sticker paper", "Gloss sticker paper", "Water-resistant vinyl", "Clear label stock"],
      sizes: [
        { label: "Up to 2 in", price: 0.25 },
        { label: "3 to 4 in", price: 0.35 },
        { label: "Larger or custom size", price: null }
      ]
    },
    sizes: ["Up to 2 in", "3 to 4 in", "Variety of shapes"],
    materials: ["Matte sticker paper", "Gloss sticker paper", "Water-resistant vinyl", "Clear label stock"],
    prices: ["Up to 2 in: $0.25 each (20-piece minimum)", "3 to 4 in: $0.35 each (20-piece minimum)", "Larger sizes or bulk orders: on request"]
  },
  "reward-charts": {
    ...kidsDefaults,
    title: "Reward Charts",
    category: "Classroom and Home Print",
    image: kidsImage,
    description: "Charts for chores, reading, routines, habits, classroom goals, and weekly rewards.",
    startingPrice: "From $35",
    sizes: ["8.5 x 11 in", "11 x 17 in", "12 x 18 in", "Custom classroom set"],
    materials: ["Heavy matte paper", "Laminated paper", "Mounted cardstock", "Dry-erase laminated option"],
    prices: ["Single chart: $35-$55", "Set of 3 charts: $75-$120", "Classroom pack: $140-$260", "Lamination add-on from $10"]
  },
  "kids-posters": {
    ...kidsDefaults,
    title: "Kids Posters",
    category: "Wall Print",
    image: "reference-images/kids-posters-woodland.png",
    images: ["reference-images/kids-posters-rainbow.png"],
    description: "Playful large-format posters for children's bedrooms and playrooms.",
    startingPrice: "From $9 each",
    enquiryEmail: "sosostudio01@gmail.com",
    priceEnquiryLabel: "Custom sizes: special enquiry",
    enquirySubject: "Custom Kids Poster enquiry",
    enquiryBody: "Hello So Little Studio,\n\nI would like a quote for a custom-size kids poster.\n\nPoster size:\nQuantity:\nFinish (matte or gloss):\nTheme or design:\n\nThank you!",
    quote: {
      minimumQuantity: 1,
      materials: ["Matte", "Gloss"],
      sizes: [
        { label: "18 x 24 in", price: 9 },
        { label: "24 x 36 in", price: 18 },
        { label: "36 x 48 in", price: 36 },
        { label: "Custom size", price: null }
      ]
    },
    sizes: ["18 x 24 in", "24 x 36 in", "36 x 48 in", "Custom sizes available"],
    materials: ["Matte", "Gloss"],
    prices: ["18 x 24 in: $9 each", "24 x 36 in: $18 each", "36 x 48 in: $36 each", "Custom sizes: special enquiry"]
  },
  "activity-sheets": {
    ...kidsDefaults,
    title: "Activity Sheets",
    category: "Kids Activities",
    image: kidsImage,
    description: "Coloring pages, party games, scavenger hunts, classroom worksheets, and printable activity packs.",
    startingPrice: "From $40",
    sizes: ["8.5 x 11 in sheets", "Half-page activity cards", "Stapled mini packs", "Custom party activity bundles"],
    materials: ["80 lb text paper", "100 lb text paper", "Matte cardstock covers", "Black-and-white or full-color print"],
    prices: ["25 sheets: $40-$70", "50 sheets: $65-$110", "100 sheets: $110-$190", "Mini activity pack from $95"]
  },
  "invitation-cards": {
    title: "Invitation Cards",
    category: "Event Paper Goods",
    image: "reference-images/ChatGPT Image Jun 2, 2026, 11_42_30 PM.png",
    description: "Wedding invitations, RSVP cards, detail cards, and matching event paper suites.",
    startingPrice: "From $85",
    sizes: ["5 x 7 in invitation cards", "4.25 x 5.5 in RSVP cards", "A7 envelopes", "Custom suite sizes available"],
    materials: ["120 lb matte cardstock", "Cotton cardstock", "Linen textured paper", "Pearlescent or specialty paper"],
    prices: ["25 cards: $85-$140", "50 cards: $140-$240", "100 cards: $240-$420", "Envelope add-on from $25"]
  },
  "event-signs": {
    title: "Event Signs and Seating Charts",
    category: "Event Paper Goods",
    image: "reference-images/ChatGPT Image Jun 2, 2026, 11_17_53 PM.png",
    description: "Welcome signs, seating charts, schedule signs, and display boards for events.",
    startingPrice: "From $65",
    sizes: ["11 x 17 in", "18 x 24 in", "24 x 36 in", "Custom large format"],
    materials: ["Foam board", "Poster paper", "PVC board", "Mounted cardstock"],
    prices: ["Small signs: $65-$95", "18 x 24 in: $95-$150", "24 x 36 in: $140-$240", "Seating chart layout from $85"]
  },
  "acrylic-signs": {
    title: "Acrylic Signs",
    category: "Signs and Displays",
    image: "reference-images/ChatGPT Image Jun 2, 2026, 11_40_38 PM.png",
    description: "Clear or frosted acrylic signs for weddings, offices, rooms, menus, and reception displays.",
    startingPrice: "From $95",
    sizes: ["8 x 10 in", "11 x 14 in", "18 x 24 in", "24 x 36 in"],
    materials: ["Clear acrylic", "Frosted acrylic", "Black acrylic", "Gold or black standoff hardware"],
    prices: ["Small acrylic sign: $95-$150", "Medium acrylic sign: $160-$280", "Large acrylic sign: $280-$520", "Hardware add-on from $20"]
  },
  "outdoor-signs": {
    title: "Outdoor Signs",
    category: "Signs and Displays",
    image: "reference-images/ChatGPT Image Jun 2, 2026, 11_17_55 PM.png",
    description: "Yard signs, real estate signs, lawn signs, and outdoor business promotion signs.",
    startingPrice: "From $55",
    sizes: ["18 x 24 in", "24 x 36 in", "24 x 48 in", "Custom sign panels"],
    materials: ["Corrugated plastic", "Aluminum composite panel", "PVC board", "Weather-resistant vinyl"],
    prices: ["Yard sign: $55-$95", "Real estate panel: $120-$240", "Large outdoor board: $240-$480", "Stake or frame add-on from $15"]
  },
  banners: {
    title: "Banners",
    category: "Signs and Displays",
    image: "reference-images/ChatGPT Image Jun 2, 2026, 11_17_57 PM.png",
    description: "Roll-up banners, vinyl banners, mesh banners, and event display graphics.",
    startingPrice: "From $120",
    sizes: ["24 x 72 in roll-up", "33 x 80 in roll-up", "2 x 4 ft vinyl", "3 x 6 ft vinyl"],
    materials: ["Roll-up banner stand", "Indoor vinyl", "Outdoor vinyl", "Mesh banner material"],
    prices: ["Small vinyl banner: $120-$180", "Roll-up banner: $180-$320", "Large outdoor banner: $260-$520", "Design setup from $45"]
  },
  "menus-tabletop": {
    title: "Menus and Tabletop Print",
    category: "Hospitality Print",
    image: "reference-images/ChatGPT Image Jun 2, 2026, 11_40_32 PM.png",
    description: "Menus, table tents, QR cards, counter cards, posters, and small restaurant display pieces.",
    startingPrice: "From $45",
    sizes: ["4 x 6 in counter cards", "5 x 7 in table cards", "8.5 x 11 in menus", "11 x 17 in posters"],
    materials: ["Matte cardstock", "Gloss cardstock", "Laminated paper", "Synthetic waterproof menu stock"],
    prices: ["Counter cards: $45-$90", "Table tents: $75-$160", "Menus: $95-$260", "Poster set: $60-$140"]
  },
  "business-cards": {
    title: "Business Cards",
    category: "Business Print",
    image: "reference-images/ChatGPT Image Jun 2, 2026, 11_17_49 PM.png",
    description: "Premium business cards with clean layouts, specialty paper, and simple finish options.",
    startingPrice: "From $55",
    sizes: ["Standard 3.5 x 2 in", "Square 2.5 x 2.5 in", "Mini cards", "Custom size available"],
    materials: ["16 pt matte cardstock", "18 pt silk cardstock", "Textured cardstock", "Black or colored core stock"],
    prices: ["100 cards: $55-$95", "250 cards: $85-$160", "500 cards: $140-$260", "Foil or raised finish quoted separately"]
  },
  flyers: {
    title: "Flyers",
    category: "Business Print",
    image: "reference-images/ChatGPT Image Jun 2, 2026, 11_17_52 PM.png",
    description: "Flyers and one-page promotional print pieces for services, events, and campaigns.",
    startingPrice: "From $75",
    sizes: ["5 x 7 in", "8.5 x 11 in", "11 x 17 in", "Custom campaign sizes"],
    materials: ["100 lb text paper", "80 lb cover", "Gloss cover", "Matte cover"],
    prices: ["50 flyers: $75-$130", "100 flyers: $110-$190", "250 flyers: $180-$320", "Design setup from $45"]
  },
  brochures: {
    title: "Brochures",
    category: "Business Print",
    image: "reference-images/ChatGPT Image Jun 2, 2026, 11_20_20 PM.png",
    description: "Tri-fold brochures, bi-fold brochures, booklets, and folded service information pieces.",
    startingPrice: "From $120",
    sizes: ["8.5 x 11 in tri-fold", "8.5 x 11 in bi-fold", "11 x 17 in folded", "Booklet sizes available"],
    materials: ["100 lb gloss text", "100 lb matte text", "Cover-weight paper", "Saddle-stitch booklet stock"],
    prices: ["50 brochures: $120-$220", "100 brochures: $180-$320", "250 brochures: $320-$580", "Booklets quoted by page count"]
  }
};

const params = new URLSearchParams(window.location.search);
const isKidsRequest = params.get("from") === "kids";
const fallbackKey = isKidsRequest ? "birthday-invitations" : "invitation-cards";
const key = params.get("item") || fallbackKey;
const product = products[key] || products[fallbackKey];
const brand = isKidsRequest ? "So Little Studio" : product.brand || "Quiet Atelier";

if (product.sizePrices) {
  document.body.classList.add("sign-detail");
  const section = document.getElementById("sign-pricing");
  const rows = document.getElementById("sign-price-rows");
  if (section && rows) {
    for (const [size, price] of product.sizePrices) {
      const row = document.createElement("tr");
      const label = document.createElement("th");
      const value = document.createElement("td");
      label.scope = "row";
      label.textContent = size;
      if (price === "Special enquiry" && product.enquiryEmail) {
        const subject = encodeURIComponent("Custom Party Sign Board enquiry");
        const body = encodeURIComponent(
          "Hello So Little Studio,\n\nI would like a quote for a custom cut-shape Party Sign Board.\n\nSize:\nQuantity:\nParty date:\nTheme or design:\n\nThank you!"
        );
        const link = document.createElement("a");
        link.className = "enquiry-link";
        link.href = `mailto:${product.enquiryEmail}?subject=${subject}&body=${body}`;
        link.textContent = price;
        link.setAttribute("aria-label", "Email So Little Studio for custom Party Sign Board pricing");
        value.appendChild(link);
      } else {
        value.textContent = price;
      }
      row.append(label, value);
      rows.appendChild(row);
    }
    section.hidden = false;
    document.querySelector(".details-grid").hidden = true;
    document.querySelector(".quote-note").hidden = true;
    document.querySelector(".price-box span").textContent = "Price";
  }
}

if (product.theme || isKidsRequest) {
  document.body.classList.add(`${product.theme || "kids"}-detail`);
}

document.title = `${product.title} | ${brand}`;

const brandLink = document.getElementById("brand-link");
if (brandLink) {
  if (isKidsRequest) {
    const logo = document.createElement("img");
    logo.src = "reference-images/so-little-studio-logo.png";
    logo.alt = "So Little Studio — Children's Print Products";
    brandLink.replaceChildren(logo);
    brandLink.setAttribute("aria-label", "So Little Studio home");
  } else {
    brandLink.textContent = brand;
  }
  brandLink.href = isKidsRequest ? "index-kids.html" : product.homeHref || "index-runway.html";
}

const backLink = document.getElementById("back-link");
if (backLink) {
  backLink.textContent = isKidsRequest ? "Back to Products" : product.backLabel || "Back to Gallery";
  backLink.href = isKidsRequest ? "index-kids.html#products" : product.backHref || "index-runway.html#gallery";
}

document.getElementById("product-title").textContent = product.title;
document.getElementById("product-category").textContent = product.category;
document.getElementById("product-description").textContent = product.description;
document.getElementById("product-price").textContent = product.startingPrice;
if (key === "name-stickers") {
  document.querySelector(".quote-note p").textContent = "Minimum order: 20 pieces. Larger sizes and bulk orders are available on request.";
}
if (key === "birthday-invitations") {
  document.querySelector(".quote-note p").textContent = "Each set includes an envelope. Special materials and bulk orders are available by enquiry.";
}

const image = document.getElementById("product-image");
image.src = product.image;
image.alt = product.title;

const gallery = document.getElementById("product-gallery");
if (gallery && product.images?.length) {
  for (const [index, src] of product.images.entries()) {
    const figure = document.createElement("figure");
    const photo = document.createElement("img");
    photo.src = src;
    photo.alt = `${product.title}, example ${index + 2}`;
    photo.loading = "lazy";
    figure.appendChild(photo);
    gallery.appendChild(figure);
  }
  gallery.hidden = false;
}

function fillList(id, items) {
  const list = document.getElementById(id);
  list.innerHTML = "";
  items.forEach((item) => {
    const li = document.createElement("li");
    if (id === "product-prices" && item === product.priceEnquiryLabel && product.enquiryEmail) {
      const subject = encodeURIComponent(product.enquirySubject);
      const body = encodeURIComponent(product.enquiryBody);
      const link = document.createElement("a");
      link.className = "enquiry-link";
      link.href = `mailto:${product.enquiryEmail}?subject=${subject}&body=${body}`;
      link.textContent = item;
      link.setAttribute("aria-label", `Email So Little Studio about ${product.title} pricing`);
      li.appendChild(link);
    } else {
      li.textContent = item;
    }
    list.appendChild(li);
  });
}

fillList("product-sizes", product.sizes);
fillList("product-materials", product.materials);
fillList("product-prices", product.prices);

const quoteBuilder = document.getElementById("quote-builder");
const quoteForm = document.getElementById("quote-form");

if (!isKidsRequest || !product.quote) {
  quoteBuilder.hidden = true;
} else {
  const materialSelect = document.getElementById("quote-material");
  const sizeSelect = document.getElementById("quote-size");
  const quantityInput = document.getElementById("quote-quantity");
  const customSizeField = document.getElementById("custom-size-field");
  const customSizeInput = document.getElementById("quote-custom-size");
  const totalOutput = document.getElementById("quote-total");
  const minimumOutput = document.getElementById("quote-minimum");
  const minimumQuantity = product.quote.minimumQuantity || 1;

  product.quote.materials.forEach((material) => {
    const option = document.createElement("option");
    option.value = material;
    option.textContent = material;
    materialSelect.appendChild(option);
  });

  product.quote.sizes.forEach((size, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = size.price === null ? `${size.label} - Request quote` : `${size.label} - $${size.price} each`;
    sizeSelect.appendChild(option);
  });

  quantityInput.min = String(minimumQuantity);
  quantityInput.value = String(minimumQuantity);

  function selectedSize() {
    return product.quote.sizes[Number(sizeSelect.value)];
  }

  function formatMoney(amount) {
    return new Intl.NumberFormat("en-CA", {
      style: "currency",
      currency: "CAD"
    }).format(amount);
  }

  function updateQuote() {
    const size = selectedSize();
    const quantity = Math.max(Number(quantityInput.value) || minimumQuantity, minimumQuantity);
    const needsQuote = size.price === null;

    customSizeField.hidden = !needsQuote;
    customSizeInput.required = needsQuote;
    totalOutput.textContent = needsQuote ? "Custom quote" : formatMoney(size.price * quantity);
    minimumOutput.textContent = minimumQuantity > 1
      ? `Minimum ${minimumQuantity} pieces`
      : "Estimated before tax and delivery";
  }

  sizeSelect.addEventListener("change", updateQuote);
  quantityInput.addEventListener("input", updateQuote);
  updateQuote();

  quoteForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!quoteForm.reportValidity()) return;

    const size = selectedSize();
    const quantity = Number(quantityInput.value);
    const estimatedTotal = size.price === null ? "Custom quote requested" : formatMoney(size.price * quantity);
    const sizeDescription = size.price === null
      ? `${size.label}: ${customSizeInput.value.trim()}`
      : size.label;
    const customerName = document.getElementById("quote-name").value.trim();
    const customerEmail = document.getElementById("quote-email").value.trim();
    const notes = document.getElementById("quote-notes").value.trim() || "None provided";
    const submitButton = document.getElementById("quote-submit");
    const status = document.getElementById("quote-status");
    const accessKey = "9b335a55-e7fe-4fa5-85c0-626ca7e6537b";

    submitButton.disabled = true;
    submitButton.firstChild.textContent = "Sending... ";
    status.textContent = "Sending your request securely...";
    status.className = "quote-help";

    const payload = {
      access_key: accessKey,
      subject: `${product.title} request from ${customerName}`,
      from_name: "So Little Studio Website",
      product: product.title,
      material: materialSelect.value,
      size: sizeDescription,
      quantity: String(quantity),
      estimated_total: estimatedTotal,
      customer_name: customerName,
      email: customerEmail,
      notes,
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

      quoteForm.reset();
      quantityInput.value = String(minimumQuantity);
      updateQuote();
      status.textContent = "Thank you! Your request has been sent. We will reply by email.";
      status.className = "quote-help is-success";
    } catch (error) {
      status.textContent = "We could not send your request. Please check your connection and try again.";
      status.className = "quote-help is-error";
    } finally {
      submitButton.disabled = false;
      submitButton.firstChild.textContent = "Send request ";
    }
  });
}

