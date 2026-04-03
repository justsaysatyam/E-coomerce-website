(function () {
  let toastTimer;
  let revealObserver;

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getPageName() {
    const path = window.location.pathname.split("/").pop();
    return path || "index.html";
  }

  function setActiveLinks() {
    const page = getPageName();
    document.querySelectorAll("[data-nav-link]").forEach(function (link) {
      link.classList.toggle("is-active", link.getAttribute("href") === page);
    });
  }

  function renderHeader() {
    const mount = document.getElementById("site-header");
    if (!mount) {
      return;
    }
    const settings = window.JayBNStore.getSettings();
    const farmer = window.JayBNStore.getCurrentFarmer();
    const admin = window.JayBNStore.getCurrentAdmin();
    const sessionLabel = admin
      ? "Admin active"
      : farmer
        ? "Farmer: " + escapeHtml(farmer.name.split(" ")[0])
        : "";

    mount.innerHTML = `
      <div class="top-ribbon">
        <div class="shell">
          <div class="ribbon-copy">
            <span>${escapeHtml(settings.tagline)} / ${escapeHtml(settings.taglineEnglish)}</span>
            <span>GST: ${escapeHtml(settings.gstNumber)}</span>
          </div>
          <a class="ribbon-contact" href="tel:${escapeHtml(settings.contacts[0].phone)}">Call ${escapeHtml(settings.contacts[0].name)}: ${escapeHtml(settings.contacts[0].phone)}</a>
        </div>
      </div>
      <header class="site-header">
        <div class="shell nav-shell">
          <a class="brand" href="index.html" aria-label="${escapeHtml(settings.companyName)}">
            <img src="${escapeHtml(settings.logo)}" alt="${escapeHtml(settings.companyName)} logo">
            <div class="brand-copy">
              <strong>${escapeHtml(settings.companyName)}</strong>
              <span>${escapeHtml(settings.address)}</span>
            </div>
          </a>
          <nav class="nav-links" aria-label="Primary">
            <a data-nav-link href="index.html">Home</a>
            <a data-nav-link href="about.html">About</a>
            <a data-nav-link href="products.html">Products</a>
            <a data-nav-link href="login.html">Farmer Login</a>
            <a data-nav-link href="admin.html">Admin</a>
          </nav>
          <div class="nav-actions">
            ${sessionLabel ? `<span class="user-chip desktop-only">${sessionLabel}</span>` : ""}
            <a class="btn-ghost desktop-only" href="products.html">Shop Now</a>
            <a class="btn desktop-only" href="login.html">Farmer Access</a>
            <button type="button" class="menu-toggle" id="menu-toggle" aria-label="Open navigation">
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
        <div class="mobile-panel" id="mobile-panel">
          <nav aria-label="Mobile">
            <a class="btn-ghost" href="index.html">Home</a>
            <a class="btn-ghost" href="about.html">About</a>
            <a class="btn-ghost" href="products.html">Products</a>
            <a class="btn-ghost" href="login.html">Farmer Login</a>
            <a class="btn-ghost" href="admin.html">Admin Dashboard</a>
            <button type="button" class="btn-secondary" data-open-cart>Open Cart</button>
          </nav>
        </div>
      </header>
    `;

    setActiveLinks();
    const toggle = document.getElementById("menu-toggle");
    if (toggle) {
      toggle.addEventListener("click", function () {
        document.body.classList.toggle("menu-open");
      });
    }
    mount.querySelectorAll(".mobile-panel a").forEach(function (link) {
      link.addEventListener("click", function () {
        document.body.classList.remove("menu-open");
      });
    });
  }

  function renderFooter() {
    const mount = document.getElementById("site-footer");
    if (!mount) {
      return;
    }
    const settings = window.JayBNStore.getSettings();
    mount.innerHTML = `
      <footer class="site-footer">
        <div class="shell">
          <div class="footer-card">
            <div class="footer-grid">
              <div>
                <div class="footer-brand">
                  <img src="${escapeHtml(settings.logo)}" alt="${escapeHtml(settings.companyName)} logo">
                  <div>
                    <h3>${escapeHtml(settings.companyName)}</h3>
                    <p>${escapeHtml(settings.tagline)} / ${escapeHtml(settings.taglineEnglish)}</p>
                  </div>
                </div>
                <p style="margin-top:14px;">Farmer-friendly poultry products, billing-ready orders, and trusted farm support from Belhwar, Madhubani.</p>
              </div>
              <div>
                <strong>Address</strong>
                <div class="footer-list" style="margin-top:12px;">
                  <p>${escapeHtml(settings.address)}</p>
                  <p>${escapeHtml(settings.landmark)}</p>
                  <p>GST: ${escapeHtml(settings.gstNumber)}</p>
                </div>
              </div>
              <div>
                <strong>Contact</strong>
                <div class="footer-list" style="margin-top:12px;">
                  <a href="tel:${escapeHtml(settings.contacts[0].phone)}">${escapeHtml(settings.contacts[0].name)} - ${escapeHtml(settings.contacts[0].phone)}</a>
                  <a href="tel:${escapeHtml(settings.contacts[1].phone)}">${escapeHtml(settings.contacts[1].name)} - ${escapeHtml(settings.contacts[1].phone)}</a>
                  <a href="mailto:${escapeHtml(settings.email)}">${escapeHtml(settings.email)}</a>
                </div>
              </div>
            </div>
            <div class="footer-bottom">
              <span>${escapeHtml(settings.companyName)}</span>
              <span id="footer-year"></span>
            </div>
          </div>
        </div>
      </footer>
    `;
    const year = mount.querySelector("#footer-year");
    if (year) {
      year.textContent = "Updated " + new Date().getFullYear();
    }
  }

  function ensureCartUi() {
    if (!document.getElementById("cart-fab")) {
      document.body.insertAdjacentHTML(
        "beforeend",
        `
          <button type="button" class="cart-fab" id="cart-fab" data-open-cart aria-label="Open shopping cart">Cart<strong id="cart-count">0</strong></button>
          <div class="cart-backdrop" id="cart-backdrop"></div>
          <aside class="cart-drawer" id="cart-drawer" aria-label="Shopping cart">
            <div class="cart-head">
              <div>
                <h3>Your Cart</h3>
                <p>Review products before checkout.</p>
              </div>
              <button type="button" class="mini-btn" data-close-cart>Close</button>
            </div>
            <div class="cart-list" id="cart-items"></div>
            <div class="cart-summary" id="cart-summary"></div>
          </aside>
          <div class="toast" id="site-toast" role="status" aria-live="polite"></div>
        `
      );
    }

    document.querySelectorAll("[data-open-cart]").forEach(function (button) {
      button.onclick = openCartDrawer;
    });
    document.querySelectorAll("[data-close-cart]").forEach(function (button) {
      button.onclick = closeCartDrawer;
    });

    const backdrop = document.getElementById("cart-backdrop");
    if (backdrop) {
      backdrop.onclick = closeCartDrawer;
    }

    const cartItems = document.getElementById("cart-items");
    if (cartItems && !cartItems.dataset.bound) {
      cartItems.dataset.bound = "true";
      cartItems.addEventListener("click", function (event) {
        const button = event.target.closest("[data-cart-action]");
        if (!button) {
          return;
        }
        const productId = button.getAttribute("data-product-id");
        const action = button.getAttribute("data-cart-action");
        const existing = window.JayBNStore.getCart().find(function (item) {
          return item.productId === productId;
        });
        if (!existing) {
          return;
        }
        if (action === "plus") {
          window.JayBNStore.updateCartItem(productId, existing.quantity + 1);
        }
        if (action === "minus") {
          window.JayBNStore.updateCartItem(productId, existing.quantity - 1);
        }
        if (action === "remove") {
          window.JayBNStore.removeCartItem(productId);
        }
        renderCart();
      });
    }

    renderCart();
  }

  function renderCart() {
    const detailed = window.JayBNStore.getCartDetailed();
    const count = detailed.reduce(function (sum, item) {
      return sum + Number(item.quantity);
    }, 0);
    const total = detailed.reduce(function (sum, item) {
      return sum + Number(item.lineTotal);
    }, 0);

    document.querySelectorAll("#cart-count").forEach(function (badge) {
      badge.textContent = String(count);
    });

    const list = document.getElementById("cart-items");
    const summary = document.getElementById("cart-summary");
    if (!list || !summary) {
      return;
    }

    if (!detailed.length) {
      list.innerHTML = `<div class="empty-state"><h3>Cart is empty</h3><p>Add products from the shop to start a farmer order.</p></div>`;
      summary.innerHTML = `
        <div>
          <strong>${window.JayBNStore.formatCurrency(0)}</strong>
          <p>No products selected yet.</p>
        </div>
        <button type="button" class="btn-secondary" onclick="window.location.href='products.html'">Go To Products</button>
      `;
      return;
    }

    list.innerHTML = detailed.map(function (item) {
      return `
        <article class="cart-item">
          <img src="${escapeHtml(item.product.image)}" alt="${escapeHtml(item.product.name)}">
          <div class="cart-item-body">
            <strong>${escapeHtml(item.product.name)}</strong>
            <span>${window.JayBNStore.formatCurrency(item.product.price)} each</span>
            <div class="qty-controls">
              <button type="button" data-cart-action="minus" data-product-id="${escapeHtml(item.product.id)}">-</button>
              <strong>${item.quantity}</strong>
              <button type="button" data-cart-action="plus" data-product-id="${escapeHtml(item.product.id)}">+</button>
              <button type="button" class="mini-btn" data-cart-action="remove" data-product-id="${escapeHtml(item.product.id)}">Remove</button>
            </div>
          </div>
        </article>
      `;
    }).join("");

    summary.innerHTML = `
      <div class="order-meta">
        <div>
          <strong>${window.JayBNStore.formatCurrency(total)}</strong>
          <p>${count} total item(s) in cart</p>
        </div>
        <span class="pill">Ready for checkout</span>
      </div>
      <button type="button" class="btn" id="checkout-trigger">Proceed To Checkout</button>
      <button type="button" class="btn-ghost" id="clear-cart-trigger">Clear Cart</button>
    `;

    const checkout = document.getElementById("checkout-trigger");
    const clearCart = document.getElementById("clear-cart-trigger");
    if (checkout) {
      checkout.onclick = function () {
        if (getPageName() === "products.html") {
          closeCartDrawer();
          window.dispatchEvent(new CustomEvent("jaybn:checkout"));
        } else {
          window.location.href = "products.html#shop";
        }
      };
    }
    if (clearCart) {
      clearCart.onclick = function () {
        window.JayBNStore.clearCart();
        renderCart();
        notify("Cart cleared.");
      };
    }
  }

  function openCartDrawer() {
    document.body.classList.add("cart-open");
  }

  function closeCartDrawer() {
    document.body.classList.remove("cart-open");
  }

  function notify(message) {
    const toast = document.getElementById("site-toast");
    if (!toast) {
      return;
    }
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2600);
  }

  function observeReveals(root) {
    const scope = root || document;
    const nodes = [];

    if (scope !== document && scope.matches && scope.matches("[data-reveal]")) {
      nodes.push(scope);
    }

    if (scope.querySelectorAll) {
      scope.querySelectorAll("[data-reveal]").forEach(function (node) {
        nodes.push(node);
      });
    }

    if (!nodes.length) {
      return;
    }

    if (!("IntersectionObserver" in window)) {
      nodes.forEach(function (node) {
        node.classList.add("is-visible");
      });
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
    }

    nodes.forEach(function (node) {
      if (node.dataset.revealBound === "true") {
        return;
      }
      node.dataset.revealBound = "true";
      revealObserver.observe(node);
    });
  }

  function setupReveals() {
    observeReveals(document);
  }

  function refreshChrome() {
    renderHeader();
    renderFooter();
    ensureCartUi();
  }

  document.addEventListener("DOMContentLoaded", async function () {
    await window.JayBNStore.init();
    refreshChrome();
    setupReveals();
  });

  window.JayBNUI = {
    notify: notify,
    renderCart: renderCart,
    openCartDrawer: openCartDrawer,
    closeCartDrawer: closeCartDrawer,
    refreshChrome: refreshChrome,
    observeReveals: observeReveals
  };
})();
