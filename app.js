// Add each fragrance photo to images/fragrances and set its path below.
// Enter decant prices as peso numbers; leave null until a price is ready.
const fragrances = [
  {
    id: "hawas-ice",
    brand: "Rasasi",
    name: "Hawas Ice",
    image: "images/fragrances/hawas-ice.jpg",
    decantPrices: { "3ml": null, "5ml": null, "10ml": null },
    type: "Add details",
    description: "Add fragrance details.",
    notes: "Add scent notes",
    color: "#a9ced1",
    accent: "#effafa",
    label: "HAWAS\nICE"
  },
  {
    id: "hawas-diva",
    brand: "Rasasi",
    name: "Hawas Diva",
    image: "images/fragrances/hawas-diva.jpg",
    decantPrices: { "3ml": null, "5ml": null, "10ml": null },
    type: "Add details",
    description: "Add fragrance details.",
    notes: "Add scent notes",
    color: "#a87589",
    accent: "#f8e9ef",
    label: "HAWAS\nDIVA"
  },
  {
    id: "hawas-eclat",
    brand: "Rasasi",
    name: "Hawas Eclat",
    image: "images/fragrances/hayaas-for-her-eclat.png",
    decantPrices: { "3ml": null, "5ml": null, "10ml": null },
    type: "Add details",
    description: "Add fragrance details.",
    notes: "Add scent notes",
    color: "#e9aaa2",
    accent: "#fff8ef",
    label: "HAWAS\nECLAT"
  },
  {
    id: "hawas-kobra",
    brand: "Rasasi",
    name: "Hawas Kobra",
    image: "images/fragrances/hawas-kobra.jpg",
    decantPrices: { "3ml": null, "5ml": null, "10ml": null },
    type: "Add details",
    description: "Add fragrance details.",
    notes: "Add scent notes",
    color: "#4b6755",
    accent: "#e0e9ce",
    label: "HAWAS\nKOBRA"
  },
  {
    id: "liquid-brun",
    brand: "French Avenue",
    name: "Liquid Brun",
    image: "images/fragrances/liquid-brun.jpg",
    decantPrices: { "3ml": null, "5ml": null, "10ml": null },
    type: "Add details",
    description: "Add fragrance details.",
    notes: "Add scent notes",
    color: "#69442e",
    accent: "#e9d8bd",
    label: "LIQUID\nBRUN"
  },
  {
    id: "delilah-blanc",
    brand: "Maison Alhambra",
    name: "Delilah Blanc",
    image: "images/fragrances/delilah-blanc.jpg",
    decantPrices: { "3ml": null, "5ml": null, "10ml": null },
    type: "Add details",
    description: "Add fragrance details.",
    notes: "Add scent notes",
    color: "#efe8df",
    accent: "#786255",
    label: "DELILAH\nBLANC"
  },
  {
    id: "ana-abiyedh",
    brand: "Lattafa",
    name: "Ana Abiyedh",
    image: "images/fragrances/ana-abiyedh.jpg",
    decantPrices: { "3ml": null, "5ml": null, "10ml": null },
    type: "Add details",
    description: "Add fragrance details.",
    notes: "Add scent notes",
    color: "#eee9df",
    accent: "#796a57",
    label: "ANA\nABIYEDH"
  },
  {
    id: "leonie",
    brand: "Maison Alhambra",
    name: "Leonie",
    image: "images/fragrances/leonie.jpg",
    decantPrices: { "3ml": null, "5ml": null, "10ml": null },
    type: "Add details",
    description: "Add fragrance details.",
    notes: "Add scent notes",
    color: "#d9c8b3",
    accent: "#665244",
    label: "LEONIE"
  },
  {
    id: "rayhaan-aquatica",
    brand: "Rayhaan",
    name: "Rayhaan Aquatica",
    image: "images/fragrances/rayhaan-aquatica.jpg",
    decantPrices: { "3ml": null, "5ml": null, "10ml": null },
    type: "Add details",
    description: "Add fragrance details.",
    notes: "Add scent notes",
    color: "#327a8c",
    accent: "#e5f4e9",
    label: "RAYHAAN\nAQUATICA"
  },
  {
    id: "rayhaan-nocturo-elixir",
    brand: "Rayhaan",
    name: "Rayhaan Nocturo Elixir",
    image: "images/fragrances/rayhaan-nocturo-elixir.jpg",
    decantPrices: { "3ml": null, "5ml": null, "10ml": null },
    type: "Add details",
    description: "Add fragrance details.",
    notes: "Add scent notes",
    color: "#332c43",
    accent: "#d8c6e7",
    label: "NOCTURO\nELIXIR"
  },
  {
    id: "club-de-nuit-intense-man-edt",
    brand: "Armaf",
    name: "Club de Nuit Intense Man EDT",
    image: "images/fragrances/club-de-nuit-intense-man-edt.jpg",
    decantPrices: { "3ml": null, "5ml": null, "10ml": null },
    type: "Add details",
    description: "Add fragrance details.",
    notes: "Add scent notes",
    color: "#252a29",
    accent: "#d8c6a9",
    label: "CLUB DE NUIT\nINTENSE MAN"
  },
  {
    id: "rayhaan-vantage",
    brand: "Rayhaan",
    name: "Rayhaan Vantage",
    image: "images/fragrances/rayhaan-vantage.jpg",
    decantPrices: { "3ml": null, "5ml": null, "10ml": null },
    type: "Add details",
    description: "Add fragrance details.",
    notes: "Add scent notes",
    color: "#577e74",
    accent: "#e5e9d9",
    label: "RAYHAAN\nVANTAGE"
  },
  {
    id: "odyssey-mega",
    brand: "Armaf",
    name: "Odyssey Mega",
    image: "images/fragrances/odyssey-mega.jpg",
    decantPrices: { "3ml": null, "5ml": null, "10ml": null },
    type: "Add details",
    description: "Add fragrance details.",
    notes: "Add scent notes",
    color: "#326b77",
    accent: "#e5e1ce",
    label: "ODYSSEY\nMEGA"
  },
  {
    id: "khamrah",
    brand: "Lattafa",
    name: "Khamrah",
    image: "images/fragrances/khamrah.jpg",
    decantPrices: { "3ml": null, "5ml": null, "10ml": null },
    type: "Add details",
    description: "Add fragrance details.",
    notes: "Add scent notes",
    color: "#8b372d",
    accent: "#edcb88",
    label: "KHAMRAH"
  },
  {
    id: "khamrah-qahwa",
    brand: "Lattafa",
    name: "Khamrah Qahwa",
    image: "images/fragrances/khamrah-qahwa.jpg",
    decantPrices: { "3ml": null, "5ml": null, "10ml": null },
    type: "Add details",
    description: "Add fragrance details.",
    notes: "Add scent notes",
    color: "#4c352d",
    accent: "#dcb86f",
    label: "KHAMRAH\nQAHWA"
  }
];

const carouselItems = document.querySelector(".carousel-items");
const carouselShell = document.querySelector(".carousel-shell");
const carouselCount = document.querySelector(".carousel-count");
const featuredBrand = document.querySelector(".featured-brand");
const featuredName = document.querySelector(".featured-name");
const featuredIndex = document.querySelector(".featured-index");
const featuredPrices = document.querySelector(".featured-prices");
const productGrid = document.querySelector(".product-grid");
const filterList = document.querySelector(".filter-list");
const themeToggle = document.querySelector(".theme-toggle");
const themeToggleIcon = document.querySelector(".theme-toggle-icon");
const themeToggleLabel = document.querySelector(".theme-toggle-label");
const themeColor = document.querySelector('meta[name="theme-color"]');

let activeIndex = 0;
let rotationStep = 0;
let activeFilter = "All";
let spinTimeout;
let dragStartX = null;
let dragDistance = 0;
let wheelDistance = 0;
const angleStep = 360 / fragrances.length;

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
  themeToggleIcon.textContent = isDark ? "☀" : "☾";
  themeToggleLabel.textContent = isDark ? "Light mode" : "Dark mode";
  themeColor.content = isDark ? "#171b17" : "#f5f4ed";
}

applyTheme(localStorage.getItem("novafrag-theme") === "dark" ? "dark" : "light");
themeToggle.addEventListener("click", () => {
  const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(theme);
  localStorage.setItem("novafrag-theme", theme);
});

function bottleArtwork(product, index) {
  if (product.image) {
    return `<img class="bottle-svg bottle-photo" data-product-index="${fragrances.indexOf(product)}" src="${product.image}" alt="${product.brand} ${product.name} fragrance bottle">`;
  }

  const gradientId = `glass-${index}`;
  const shineId = `shine-${index}`;
  const labelLines = product.label.split("\n");
  const labelMarkup = labelLines.map((line, lineIndex) =>
    `<text x="110" y="${lineIndex ? 145 : 135}" text-anchor="middle" fill="${product.accent}" font-size="${line.length > 12 ? 7 : 9}" font-family="Arial, sans-serif" font-weight="700" letter-spacing="1">${line}</text>`
  ).join("");

  return `<svg class="bottle-svg" viewBox="0 0 220 270" role="img" aria-label="${product.brand} ${product.name} bottle illustration">
    <defs>
      <linearGradient id="${gradientId}" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="${product.color}" stop-opacity=".96"/>
        <stop offset=".48" stop-color="${product.color}"/>
        <stop offset="1" stop-color="#161a16" stop-opacity=".78"/>
      </linearGradient>
      <linearGradient id="${shineId}" x1="0" x2="1">
        <stop offset="0" stop-color="#fff" stop-opacity=".48"/>
        <stop offset=".3" stop-color="#fff" stop-opacity=".08"/>
        <stop offset="1" stop-color="#fff" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <ellipse cx="110" cy="241" rx="54" ry="9" fill="#22271d" opacity=".11"/>
    <path d="M84 38h52v15c0 8 4 14 12 20 11 8 17 20 17 35v103c0 12-9 21-21 21H76c-12 0-21-9-21-21V108c0-15 6-27 17-35 8-6 12-12 12-20V38Z" fill="url(#${gradientId})" stroke="${product.accent}" stroke-opacity=".48" stroke-width="2"/>
    <path d="M84 38h52v15c0 8 4 14 12 20 11 8 17 20 17 35v103c0 12-9 21-21 21H76c-12 0-21-9-21-21V108c0-15 6-27 17-35 8-6 12-12 12-20V38Z" fill="url(#${shineId})"/>
    <path d="M88 37h44V21c0-6-5-11-11-11H99c-6 0-11 5-11 11v16Z" fill="#b9b49f" stroke="#777565" stroke-width="1.5"/>
    <path d="M92 11h36V6c0-3-3-5-6-5H98c-3 0-6 2-6 5v5Z" fill="#3c4035"/>
    <rect x="76" y="115" width="68" height="59" rx="2" fill="${product.accent}" fill-opacity=".12" stroke="${product.accent}" stroke-opacity=".48"/>
    <text x="110" y="126" text-anchor="middle" fill="${product.accent}" font-size="5" font-family="Arial, sans-serif" letter-spacing="1.5">${product.brand.toUpperCase()}</text>
    ${labelMarkup}
    <text x="110" y="163" text-anchor="middle" fill="${product.accent}" font-size="5" font-family="Arial, sans-serif" letter-spacing="1">EAU DE PARFUM</text>
    <path d="M68 97c0-10 3-17 10-23M73 105v95" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="3" stroke-linecap="round"/>
  </svg>`;
}

function showBottlePlaceholder(event) {
  const image = event.target;
  if (!(image instanceof HTMLImageElement) || !image.classList.contains("bottle-photo")) return;
  const product = fragrances[Number(image.dataset.productIndex)];
  if (!product) return;

  const placeholder = document.createElement("div");
  const view = image.closest(".bottle-slide") ? "carousel" : "card";
  placeholder.innerHTML = bottleArtwork({ ...product, image: null }, `placeholder-${view}-${product.id}`);
  image.replaceWith(placeholder.firstElementChild);
}

carouselItems.addEventListener("error", showBottlePlaceholder, true);
productGrid.addEventListener("error", showBottlePlaceholder, true);

function renderCarousel(animate = false) {
  if (!carouselItems.childElementCount) {
    carouselItems.innerHTML = fragrances.map((product, index) =>
      `<div class="bottle-slide" data-index="${index}" aria-hidden="true">
        ${bottleArtwork(product, index)}
      </div>`
    ).join("");
  }

  carouselItems.querySelectorAll(".bottle-slide").forEach((slide, index) => {
    const isActive = index === activeIndex;
    slide.style.setProperty("--angle", `${index * angleStep - rotationStep * angleStep}deg`);
    slide.classList.toggle("is-active", isActive);
    slide.setAttribute("aria-hidden", String(!isActive));
  });
  document.querySelector(".carousel-ring").style.setProperty("--turntable-angle", `${-rotationStep * angleStep}deg`);
  if (animate) {
    carouselShell.classList.add("is-spinning");
    clearTimeout(spinTimeout);
    spinTimeout = setTimeout(() => carouselShell.classList.remove("is-spinning"), 850);
  }

  const product = fragrances[activeIndex];
  const number = String(activeIndex + 1).padStart(2, "0");
  const total = String(fragrances.length).padStart(2, "0");
  featuredBrand.textContent = product.brand;
  featuredName.textContent = product.name;
  featuredPrices.innerHTML = renderDecantPrices(product.decantPrices);
  featuredIndex.textContent = `${number} / ${total}`;
  carouselCount.innerHTML = `${number} <i>/</i> ${total}`;
  document.querySelector(".carousel-previous").disabled = false;
  document.querySelector(".carousel-next").disabled = false;
}

function renderDecantPrices(prices, className = "") {
  const sizes = ["3ml", "5ml", "10ml"];
  return `<div class="decant-prices ${className}" aria-label="Decant prices">${sizes.map((size) => {
    const price = prices[size];
    const priceLabel = Number.isFinite(price) ? `₱${price.toLocaleString("en-PH")}` : "Add price";
    return `<div class="decant-price"><span>${size}</span><strong${Number.isFinite(price) ? "" : ' class="price-pending"'}>${priceLabel}</strong></div>`;
  }).join("")}</div>`;
}

function renderProducts() {
  const filtered = fragrances.filter((product) => {
    return activeFilter === "All" || product.brand === activeFilter;
  });

  productGrid.innerHTML = filtered.map((product) => {
    const index = fragrances.indexOf(product);
    return `<article class="product-card">
      <button class="product-art" type="button" data-carousel-index="${index}" aria-label="Show ${product.name} in the carousel">
        <span class="product-tag">${product.brand} · ${product.type}</span>
        ${bottleArtwork(product, `grid-${index}`)}
      </button>
      <div class="product-info">
        <div class="product-meta"><span>${product.brand}</span><span class="scent-type">${product.type}</span></div>
        <div class="product-title-row"><h3 class="product-title">${product.name}</h3></div>
        ${renderDecantPrices(product.decantPrices, "card-decant-prices")}
        <p class="product-description">${product.description}</p>
        <div class="product-actions"><span class="product-notes">${product.notes}</span></div>
      </div>
    </article>`;
  }).join("");
  const brands = [...new Set(fragrances.map((product) => product.brand))];
  filterList.innerHTML = [
    `<button class="filter-chip${activeFilter === "All" ? " is-active" : ""}" data-filter="All" type="button">Everything <span>${String(fragrances.length).padStart(2, "0")}</span></button>`,
    ...brands.map((brand) => {
      const count = fragrances.filter((product) => product.brand === brand).length;
      return `<button class="filter-chip${activeFilter === brand ? " is-active" : ""}" data-filter="${brand}" type="button">${brand} <span>${String(count).padStart(2, "0")}</span></button>`;
    })
  ].join("");
}

function stepCarousel(steps) {
  rotationStep += steps;
  activeIndex = (activeIndex + steps % fragrances.length + fragrances.length) % fragrances.length;
  renderCarousel(true);
}

document.querySelector(".carousel-previous").addEventListener("click", () => stepCarousel(-1));
document.querySelector(".carousel-next").addEventListener("click", () => stepCarousel(1));

carouselShell.addEventListener("wheel", (event) => {
  event.preventDefault();
  event.stopPropagation();
  wheelDistance += event.deltaY + event.deltaX;
  const steps = Math.trunc(wheelDistance / 45);
  if (steps === 0) return;
  wheelDistance -= steps * 45;
  stepCarousel(steps);
}, { passive: false });

carouselShell.addEventListener("pointerdown", (event) => {
  dragStartX = event.clientX;
  dragDistance = 0;
  carouselShell.classList.add("is-dragging");
  carouselShell.setPointerCapture(event.pointerId);
});
carouselShell.addEventListener("pointermove", (event) => {
  if (dragStartX === null) return;
  dragDistance = event.clientX - dragStartX;
});
carouselShell.addEventListener("pointerup", () => {
  if (dragStartX === null) return;
  carouselShell.classList.remove("is-dragging");
  if (Math.abs(dragDistance) > 28) stepCarousel(dragDistance < 0 ? 1 : -1);
  dragStartX = null;
});
carouselShell.addEventListener("pointercancel", () => {
  carouselShell.classList.remove("is-dragging");
  dragStartX = null;
});
carouselShell.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight" || event.key === "ArrowDown") {
    event.preventDefault();
    stepCarousel(1);
  }
  if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
    event.preventDefault();
    stepCarousel(-1);
  }
});

filterList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  document.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("is-active", chip === button));
  renderProducts();
});
productGrid.addEventListener("click", (event) => {
  const artButton = event.target.closest("[data-carousel-index]");
  if (!artButton) return;
  const targetIndex = Number(artButton.dataset.carouselIndex);
  const forwardSteps = (targetIndex - activeIndex + fragrances.length) % fragrances.length;
  const backwardSteps = forwardSteps - fragrances.length;
  stepCarousel(forwardSteps <= fragrances.length / 2 ? forwardSteps : backwardSteps);
  document.querySelector("#home").scrollIntoView({ behavior: "smooth" });
});

renderCarousel();
renderProducts();
