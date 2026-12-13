/* =========================================================
   MAISON BRUN — Lógica Interactiva, Maridaje y Carrito
   ========================================================= */

const state = {
  category: "all",
  search: "",
  consistency: "all",
  scent: "all",
  bristol: "all",
  cart: [],
  activeProduct: null,
  selectedPackId: null,
  selectedSealId: "hermetico",
  selectedPresentationId: "anonimo"
};

const formatMXN = (n) => `$${n.toLocaleString("es-MX")} MXN`;

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("show"), 3200);
}

/* ---------------------------------------------------------
   1. Iconos SVG minimalistas para el Atelier de Envases
   --------------------------------------------------------- */
function renderPackIconSVG(type) {
  const icons = {
    can: `<svg class="pack-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5"><ellipse cx="24" cy="12" rx="14" ry="5"/><path d="M10 12v24c0 2.8 6.3 5 14 5s14-2.2 14-5V12"/><path d="M10 22c0 2.8 6.3 5 14 5s14-2.2 14-5"/></svg>`,
    jar: `<svg class="pack-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="16" y="7" width="16" height="6" rx="1"/><path d="M14 16h20l2 6v16a3 3 0 0 1-3 3H15a3 3 0 0 1-3-3V22l2-6z"/><rect x="16" y="23" width="16" height="10"/></svg>`,
    pouch: `<svg class="pack-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 8h24l3 32H9L12 8z"/><line x1="12" y1="14" x2="36" y2="14"/><circle cx="24" cy="24" r="3"/></svg>`,
    box: `<svg class="pack-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="8" y="14" width="32" height="24" rx="1"/><line x1="8" y1="22" x2="40" y2="22"/><rect x="20" y="19" width="8" height="6"/></svg>`,
    tube: `<svg class="pack-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M16 10h16l-3 26H19L16 10z"/><rect x="21" y="36" width="6" height="5"/><line x1="14" y1="10" x2="34" y2="10"/></svg>`,
    ceramic: `<svg class="pack-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M18 9h12v5c5 4 7 10 5 18-1.5 6-5 8-11 8s-9.5-2-11-8c-2-8 0-14 5-18V9z"/><circle cx="24" cy="18" r="2.5"/></svg>`,
    ampoule: `<svg class="pack-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22 7h4v10l7 10v11a3 3 0 0 1-3 3H18a3 3 0 0 1-3-3V27l7-10V7z"/><line x1="15" y1="30" x2="33" y2="30"/></svg>`,
    gift: `<svg class="pack-icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="10" y="18" width="28" height="22"/><rect x="8" y="13" width="32" height="5"/><line x1="24" y1="13" x2="24" y2="40"/><path d="M24 13c-3-5-9-4-7 0h7zm0 0c3-5 9-4 7 0h-7z"/></svg>`
  };
  return icons[type] || icons.can;
}

/* ---------------------------------------------------------
   2. Renderizado del Catálogo y Atelier de Envases
   --------------------------------------------------------- */
function getFilteredProducts() {
  return PRODUCTS.filter((p) => {
    if (state.category !== "all" && p.category !== state.category) return false;
    if (state.consistency !== "all" && p.consistency !== state.consistency) return false;

    if (state.scent === "low" && p.scentIntensity > 2) return false;
    if (state.scent === "mid" && p.scentIntensity !== 3) return false;
    if (state.scent === "high" && p.scentIntensity < 4) return false;

    if (state.bristol === "1-2" && p.bristol > 2) return false;
    if (state.bristol === "3-4" && (p.bristol < 3 || p.bristol > 4)) return false;
    if (state.bristol === "5-7" && p.bristol < 5) return false;

    if (state.search.trim()) {
      const q = state.search.toLowerCase();
      const haystack = `${p.name} ${p.subtitle} ${p.category} ${p.colorName} ${p.shape} ${p.origin} ${p.use} ${p.consistency} ${p.description} ${p.olfactory.top} ${p.olfactory.heart} ${p.olfactory.base}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

function renderCatalog() {
  const grid = document.getElementById("product-grid");
  const countEl = document.getElementById("results-count");
  const items = getFilteredProducts();

  countEl.textContent = `Mostrando ${items.length} de ${PRODUCTS.length} mierdas`;

  if (!items.length) {
    grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;padding:56px;color:#5d5147;font-style:italic;">Mon Dieu, ninguna de nuestras 20 cacas coincide con esos filtros. Relaja tus exigencias olfativas.</p>`;
    return;
  }

  grid.innerHTML = items
    .map((p) => {
      const dots = Array.from({ length: 5 }, (_, i) =>
        `<span class="scent-dot ${i < p.scentIntensity ? "filled" : ""}"></span>`
      ).join("");

      return `
        <article class="product-card">
          <div class="card-art" data-open-id="${p.id}">
            <span class="card-lot">${p.lot}</span>
            <span class="card-bristol">BRISTOL ${p.bristol}</span>
            <span class="card-cat-tag">${p.category}</span>
            <img src="${p.image}" alt="${p.name} — ${p.subtitle}" loading="lazy" />
          </div>
          <div class="card-body">
            <h3 class="card-title">${p.name}</h3>
            <p class="card-sub">${p.subtitle}</p>
            <div class="card-meta">
              <span class="swatch-chip">
                <span class="swatch-dot" style="background:${p.colorHex}"></span>
                ${p.colorName}
              </span>
              <span class="swatch-chip">${p.consistency}</span>
            </div>
            <p class="card-notes"><strong>Uso ideal:</strong> ${p.use}</p>
            <div class="scent-meter">
              <span>Potencia de peste</span>
              <span class="scent-dots" aria-label="${p.scentIntensity} de 5">${dots}</span>
            </div>
            <div class="card-footer">
              <span class="card-price">${formatMXN(p.price)}</span>
              <button class="btn btn-primary card-cta" data-open-id="${p.id}" type="button">Envasar Caca</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderPackagingAtelier() {
  const grid = document.getElementById("packaging-grid");
  grid.innerHTML = PACKAGING_OPTIONS.map(
    (pk) => `
      <article class="pack-card">
        <div class="pack-top">
          ${renderPackIconSVG(pk.icon)}
          <span class="pack-price">${pk.price === 0 ? "INCLUIDO" : `+ ${formatMXN(pk.price)}`}</span>
        </div>
        <h3>${pk.name}</h3>
        <span class="pack-mat">${pk.material} · ${pk.seal}</span>
        <p class="pack-desc">${pk.description}</p>
        <div class="pack-best">${pk.bestFor}</div>
      </article>
    `
  ).join("");
}

/* ---------------------------------------------------------
   3. Modal de Producto, Maridaje Satírico y Configurador
   --------------------------------------------------------- */
function updatePairingFeedback() {
  const alertEl = document.getElementById("pairing-alert");
  const p = state.activeProduct;
  const pk = PACKAGING_OPTIONS.find((x) => x.id === state.selectedPackId);
  if (!p || !pk) return;

  alertEl.className = "pairing-alert";

  // Diarrea / Bristol 7 en envase NO apto para líquidos
  if (p.bristol >= 7 && !pk.liquidSafe) {
    alertEl.hidden = false;
    alertEl.classList.add("danger");
    alertEl.innerHTML = `<strong>Avertissement de la Maison:</strong> <em>Mon Dieu</em>, estás intentando meter diarrea líquida (Bristol 7) en <strong>${pk.name}</strong>. La gravedad no perdona y el repartidor te va a maldecir. Te recomendamos <strong>Ampolleta de Cristal</strong> o <strong>Lata Hermética</strong> (si insistes, va bajo tu propio riesgo).`;
    return;
  }

  // Maridaje perfecto
  if (pk.id === p.recommendedPack) {
    alertEl.hidden = false;
    alertEl.classList.add("perfect");
    alertEl.innerHTML = `<strong>✦ Maridaje de Sommelier:</strong> <strong>${pk.name}</strong> es la combinación oficial de la maison para <em>${p.name}</em>. Engaño visual garantizado al 100%.`;
    return;
  }

  // Cremosa en tubo metálico
  if (p.consistency === "Cremosa" && pk.id === "tubo-aluminio") {
    alertEl.hidden = false;
    alertEl.classList.add("perfect");
    alertEl.innerHTML = `<strong>✦ Jugada Maestra:</strong> En tubo exprimible de aluminio esta consistencia cremosa pasa por pasta de trufa blanca de Alba. Maldad pura.`;
    return;
  }

  // Sólida / granular en caja bombonera
  if (p.bristol <= 2 && pk.id === "caja-bombonera") {
    alertEl.hidden = false;
    alertEl.classList.add("perfect");
    alertEl.innerHTML = `<strong>✦ Nivel de Crueldad 10/10:</strong> Seca y compacta dentro de nuestra caja bombonera con listón. Parece regalo de chocolatería suiza.`;
    return;
  }

  alertEl.hidden = true;
}

function openProductModal(productId) {
  const p = PRODUCTS.find((item) => item.id === productId);
  if (!p) return;

  state.activeProduct = p;
  state.selectedPackId = p.recommendedPack;
  state.selectedSealId = "hermetico";
  state.selectedPresentationId = "anonimo";

  document.getElementById("modal-art").innerHTML = `<img src="${p.image}" alt="${p.name}" />`;
  document.getElementById("modal-lot").textContent = `${p.lot} · ${p.category.toUpperCase()}`;
  document.getElementById("modal-title").textContent = p.name;
  document.getElementById("modal-subtitle").textContent = p.subtitle;
  document.getElementById("modal-desc").textContent = p.description;

  document.getElementById("modal-badges").innerHTML = `
    <span class="spec-pill">Escala Bristol ${p.bristol}</span>
    <span class="spec-pill">Peste ${p.scentIntensity}/5</span>
    <span class="spec-pill">${p.consistency}</span>
  `;

  document.getElementById("modal-olf-top").textContent = p.olfactory.top;
  document.getElementById("modal-olf-heart").textContent = p.olfactory.heart;
  document.getElementById("modal-olf-base").textContent = p.olfactory.base;

  document.getElementById("modal-origin").textContent = p.origin;
  document.getElementById("modal-shape").textContent = p.shape;
  document.getElementById("modal-color").innerHTML = `<span class="swatch-dot" style="background:${p.colorHex};margin-right:6px;vertical-align:middle;"></span>${p.colorName}`;
  document.getElementById("modal-consistency").textContent = p.consistency;
  document.getElementById("modal-use").textContent = p.use;

  renderModalPackagingOptions();
  updatePairingFeedback();

  const sealSelect = document.getElementById("seal-select");
  sealSelect.innerHTML = SEAL_LEVELS.map(
    (s) => `<option value="${s.id}">${s.name} ${s.price ? `(+${formatMXN(s.price)})` : "(Incluido)"}</option>`
  ).join("");
  sealSelect.value = state.selectedSealId;

  const presSelect = document.getElementById("presentation-select");
  presSelect.innerHTML = PRESENTATION_MODES.map(
    (pr) => `<option value="${pr.id}">${pr.name} ${pr.price ? `(+${formatMXN(pr.price)})` : "(Incluido)"}</option>`
  ).join("");
  presSelect.value = state.selectedPresentationId;

  document.getElementById("dedication-input").value = "";
  updateModalPrice();

  const modal = document.getElementById("product-modal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function renderModalPackagingOptions() {
  const container = document.getElementById("modal-packaging-options");
  container.innerHTML = PACKAGING_OPTIONS.map((pk) => {
    const isSelected = pk.id === state.selectedPackId;
    const isRec = state.activeProduct && pk.id === state.activeProduct.recommendedPack;
    return `
      <button type="button" class="pack-option ${isSelected ? "selected" : ""}" data-pack-id="${pk.id}">
        <span class="pack-opt-name">${pk.name}</span>
        <span class="pack-opt-meta">${pk.price === 0 ? "Incluido" : `+${formatMXN(pk.price)}`}${isRec ? " · Sommelier ★" : ""}</span>
      </button>
    `;
  }).join("");
}

function calculateConfiguredPrice() {
  if (!state.activeProduct) return 0;
  const pack = PACKAGING_OPTIONS.find((x) => x.id === state.selectedPackId);
  const seal = SEAL_LEVELS.find((x) => x.id === state.selectedSealId);
  const pres = PRESENTATION_MODES.find((x) => x.id === state.selectedPresentationId);
  return state.activeProduct.price + (pack?.price || 0) + (seal?.price || 0) + (pres?.price || 0);
}

function updateModalPrice() {
  document.getElementById("modal-total-price").textContent = formatMXN(calculateConfiguredPrice());
}

function closeProductModal() {
  const modal = document.getElementById("product-modal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

/* ---------------------------------------------------------
   4. Bolsa de Compras y Checkout Simulado
   --------------------------------------------------------- */
function addToCart() {
  const p = state.activeProduct;
  if (!p) return;

  const pack = PACKAGING_OPTIONS.find((x) => x.id === state.selectedPackId);
  const seal = SEAL_LEVELS.find((x) => x.id === state.selectedSealId);
  const pres = PRESENTATION_MODES.find((x) => x.id === state.selectedPresentationId);
  const dedication = document.getElementById("dedication-input").value.trim();
  const unitPrice = calculateConfiguredPrice();

  const key = `${p.id}|${pack.id}|${seal.id}|${pres.id}|${dedication}`;
  const existing = state.cart.find((item) => item.key === key);

  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      key,
      name: p.name,
      packName: pack.name,
      sealName: seal.name,
      presName: pres.name,
      dedication,
      unitPrice,
      qty: 1
    });
  }

  renderCart();
  closeProductModal();
  openCartDrawer();
  showToast(`✦ ${p.name} sellada en ${pack.name}`);
}

function renderCart() {
  const itemsEl = document.getElementById("cart-items");
  const badgeEl = document.getElementById("cart-count");
  const subtotalEl = document.getElementById("cart-subtotal");
  const totalEl = document.getElementById("cart-total");
  const shippingCost = Number(document.getElementById("shipping-select").value) || 0;

  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  badgeEl.textContent = totalQty;

  if (!state.cart.length) {
    itemsEl.innerHTML = `<div class="cart-empty">Tu bolsa está impecablemente vacía. Elige alguna de nuestras 20 mierdas para empezar el sabotaje elegante.</div>`;
    subtotalEl.textContent = formatMXN(0);
    totalEl.textContent = formatMXN(0);
    return;
  }

  const subtotal = state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  subtotalEl.textContent = formatMXN(subtotal);
  totalEl.textContent = formatMXN(subtotal + shippingCost);

  itemsEl.innerHTML = state.cart
    .map(
      (item, idx) => `
      <div class="cart-item">
        <div class="cart-item-top">
          <h4 class="cart-item-title">${item.name}</h4>
          <button class="cart-item-remove" data-remove-idx="${idx}" type="button">Quitar</button>
        </div>
        <div class="cart-item-details">
          <div><strong>Envase:</strong> ${item.packName}</div>
          <div><strong>Sellado:</strong> ${item.sealName}</div>
          <div><strong>Entrega:</strong> ${item.presName}</div>
          ${item.dedication ? `<div><strong>Tarjeta:</strong> “${item.dedication}”</div>` : ""}
        </div>
        <div class="cart-item-bottom">
          <div class="qty-controls">
            <button type="button" data-qty-idx="${idx}" data-delta="-1">−</button>
            <span>${item.qty}</span>
            <button type="button" data-qty-idx="${idx}" data-delta="1">+</button>
          </div>
          <strong>${formatMXN(item.unitPrice * item.qty)}</strong>
        </div>
      </div>
    `
    )
    .join("");
}

function openCartDrawer() {
  const drawer = document.getElementById("cart-backdrop");
  drawer.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
}

function closeCartDrawer() {
  const drawer = document.getElementById("cart-backdrop");
  drawer.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
}

function handleCheckout() {
  if (!state.cart.length) return;
  const totalText = document.getElementById("cart-total").textContent;
  const count = state.cart.reduce((s, i) => s + i.qty, 0);
  const orderCode = `MB-CACA-${Math.floor(1000 + Math.random() * 9000)}`;

  document.getElementById("checkout-summary").textContent =
    `Certificado ${orderCode} emitido para ${count} pieza(s) de mierda curada por un gran total imaginario de ${totalText}. Nuestros sommeliers parisinos ya están puliendo tu envase con guantes de seda.`;

  state.cart = [];
  renderCart();
  closeCartDrawer();

  const modal = document.getElementById("checkout-modal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

/* ---------------------------------------------------------
   5. Eventos e Inicialización
   --------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  renderCatalog();
  renderPackagingAtelier();
  renderCart();

  // Category Pills
  document.getElementById("category-pills").addEventListener("click", (e) => {
    const pill = e.target.closest("[data-cat]");
    if (!pill) return;
    document.querySelectorAll(".cat-pill").forEach((el) => el.classList.remove("active"));
    pill.classList.add("active");
    state.category = pill.dataset.cat;
    renderCatalog();
  });

  // Filtros
  document.getElementById("search-input").addEventListener("input", (e) => {
    state.search = e.target.value;
    renderCatalog();
  });
  document.getElementById("consistency-filter").addEventListener("change", (e) => {
    state.consistency = e.target.value;
    renderCatalog();
  });
  document.getElementById("scent-filter").addEventListener("change", (e) => {
    state.scent = e.target.value;
    renderCatalog();
  });
  document.getElementById("bristol-filter").addEventListener("change", (e) => {
    state.bristol = e.target.value;
    renderCatalog();
  });

  // Abrir configurador desde el grid (imagen o botón)
  document.getElementById("product-grid").addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open-id]");
    if (trigger) openProductModal(Number(trigger.dataset.openId));
  });

  // Botón header "Caca Gourmet" abre la Nº 06 con hoja de oro
  document.getElementById("open-custom-btn").addEventListener("click", () => {
    openProductModal(6);
  });

  // Selección de empaque dentro del modal
  document.getElementById("modal-packaging-options").addEventListener("click", (e) => {
    const opt = e.target.closest("[data-pack-id]");
    if (!opt) return;
    state.selectedPackId = opt.dataset.packId;
    renderModalPackagingOptions();
    updatePairingFeedback();
    updateModalPrice();
  });

  document.getElementById("seal-select").addEventListener("change", (e) => {
    state.selectedSealId = e.target.value;
    updateModalPrice();
  });

  document.getElementById("presentation-select").addEventListener("change", (e) => {
    state.selectedPresentationId = e.target.value;
    updateModalPrice();
  });

  document.getElementById("config-form").addEventListener("submit", (e) => {
    e.preventDefault();
    addToCart();
  });

  document.getElementById("modal-close").addEventListener("click", closeProductModal);
  document.getElementById("product-modal").addEventListener("click", (e) => {
    if (e.target.id === "product-modal") closeProductModal();
  });

  // Carrito
  document.getElementById("cart-toggle").addEventListener("click", openCartDrawer);
  document.getElementById("cart-close").addEventListener("click", closeCartDrawer);
  document.getElementById("cart-backdrop").addEventListener("click", (e) => {
    if (e.target.id === "cart-backdrop") closeCartDrawer();
  });

  document.getElementById("cart-items").addEventListener("click", (e) => {
    const rm = e.target.closest("[data-remove-idx]");
    if (rm) {
      state.cart.splice(Number(rm.dataset.removeIdx), 1);
      renderCart();
      return;
    }
    const qtyBtn = e.target.closest("[data-qty-idx]");
    if (qtyBtn) {
      const idx = Number(qtyBtn.dataset.qtyIdx);
      const delta = Number(qtyBtn.dataset.delta);
      state.cart[idx].qty += delta;
      if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
      renderCart();
    }
  });

  document.getElementById("shipping-select").addEventListener("change", renderCart);
  document.getElementById("checkout-btn").addEventListener("click", handleCheckout);
  document.getElementById("checkout-close").addEventListener("click", () => {
    const modal = document.getElementById("checkout-modal");
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  });

  // Cerrar con Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProductModal();
      closeCartDrawer();
    }
  });
});
