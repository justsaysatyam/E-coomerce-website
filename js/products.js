document.addEventListener("DOMContentLoaded", async function () {
  await window.JayBNStore.init();

  const searchInput = document.getElementById("product-search");
  const filterMount = document.getElementById("category-filters");
  const grid = document.getElementById("product-grid");
  const empty = document.getElementById("product-empty");
  const count = document.getElementById("shop-count");
  const modal = document.getElementById("checkout-modal");
  const closeModalButton = document.getElementById("checkout-close");
  const checkoutForm = document.getElementById("checkout-form");
  const authNote = document.getElementById("checkout-auth-note");
  const successBox = document.getElementById("checkout-success");

  const params = new URLSearchParams(window.location.search);
  const state = {
    query: "",
    category: params.get("category") || "All"
  };

  function renderFilters() {
    const categories = ["All"].concat(window.JayBNStore.categories);
    filterMount.innerHTML = categories.map(function (category) {
      return `
        <button type="button" class="filter-chip ${state.category === category ? "is-active" : ""}" data-category="${category}">
          ${category}
        </button>
      `;
    }).join("");
  }

  function renderProducts() {
    try {
      const products = window.JayBNStore.searchProducts(state.query, state.category);
      count.textContent = products.length + " products";
      empty.style.display = products.length ? "none" : "block";
      grid.innerHTML = products.map(function (product) {
        return `
          <article class="product-card">
            <div class="product-image">
              <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-body">
              <span class="chip">${product.category}</span>
              <h3>${product.name}</h3>
              <p>${product.description}</p>
              <div class="product-price">
                <strong>${window.JayBNStore.formatCurrency(product.price)}</strong>
                <span class="stock-pill ${product.stock <= 20 ? "low" : ""}">${product.stock > 0 ? product.stock + " available" : "Out of stock"}</span>
              </div>
              <div class="product-actions">
                <button type="button" class="btn" data-add-cart="${product.id}" ${product.stock <= 0 ? "disabled" : ""}>Add To Cart</button>
                <button type="button" class="btn-ghost" data-buy-now="${product.id}" ${product.stock <= 0 ? "disabled" : ""}>Buy Now</button>
              </div>
            </div>
          </article>
        `;
      }).join("");
    } catch (error) {
      count.textContent = "0 products";
      grid.innerHTML = "";
      empty.style.display = "block";
      empty.innerHTML = `
        <h3>Products could not be loaded</h3>
        <p>The product list was repaired. Please refresh once if this message stays visible.</p>
      `;
      window.JayBNUI.notify("Product data was repaired. Please refresh the page.");
    }
  }

  function prefillCheckout() {
    const farmer = window.JayBNStore.getCurrentFarmer();
    checkoutForm.elements.customerName.value = farmer ? farmer.name : "";
    checkoutForm.elements.customerPhone.value = farmer ? farmer.phone : "";
    checkoutForm.elements.address.value = farmer ? farmer.address : "";
    checkoutForm.elements.notes.value = "";
  }

  function openCheckout() {
    const cart = window.JayBNStore.getCartDetailed();
    if (!cart.length) {
      window.JayBNUI.notify("Add products to the cart first.");
      return;
    }

    const farmer = window.JayBNStore.getCurrentFarmer();
    authNote.style.display = farmer ? "none" : "block";
    checkoutForm.style.display = farmer ? "grid" : "none";
    successBox.style.display = "none";
    successBox.innerHTML = "";

    if (!farmer) {
      authNote.innerHTML = `
        <h3>Farmer login required</h3>
        <p style="margin-top:8px;">Please log in or register before placing an order.</p>
        <div class="hero-actions" style="justify-content:center; margin-top:18px;">
          <a class="btn" href="login.html">Go to farmer login</a>
        </div>
      `;
    } else {
      prefillCheckout();
    }

    if (typeof modal.showModal === "function") {
      modal.showModal();
    } else {
      modal.setAttribute("open", "open");
    }
  }

  function closeCheckout() {
    if (typeof modal.close === "function") {
      modal.close();
    } else {
      modal.removeAttribute("open");
    }
  }

  filterMount.addEventListener("click", function (event) {
    const button = event.target.closest("[data-category]");
    if (!button) {
      return;
    }
    state.category = button.getAttribute("data-category");
    renderFilters();
    renderProducts();
  });

  searchInput.addEventListener("input", function (event) {
    state.query = event.target.value;
    renderProducts();
  });

  grid.addEventListener("click", function (event) {
    const addButton = event.target.closest("[data-add-cart]");
    if (addButton) {
      window.JayBNStore.addToCart(addButton.getAttribute("data-add-cart"), 1);
      window.JayBNUI.renderCart();
      window.JayBNUI.notify("Product added to cart.");
      return;
    }

    const buyButton = event.target.closest("[data-buy-now]");
    if (buyButton) {
      window.JayBNStore.addToCart(buyButton.getAttribute("data-buy-now"), 1);
      window.JayBNUI.renderCart();
      openCheckout();
    }
  });

  closeModalButton.addEventListener("click", closeCheckout);
  modal.addEventListener("click", function (event) {
    if (event.target === modal) {
      closeCheckout();
    }
  });

  checkoutForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    try {
      const order = window.JayBNStore.placeOrder({
        customerName: checkoutForm.elements.customerName.value,
        customerPhone: checkoutForm.elements.customerPhone.value,
        address: checkoutForm.elements.address.value,
        paymentMethod: checkoutForm.elements.paymentMethod.value,
        notes: checkoutForm.elements.notes.value
      });

      checkoutForm.style.display = "none";
      successBox.style.display = "block";
      successBox.innerHTML = `
        <h3>Order placed successfully</h3>
        <p style="margin-top:8px;">Order <strong>${order.orderNo}</strong> was created and linked with receipt <strong>${order.receiptId}</strong>.</p>
        <div class="hero-actions" style="justify-content:center; margin-top:18px;">
          <button type="button" class="btn" id="download-order-receipt">Download PDF Receipt</button>
          <button type="button" class="btn-ghost" id="continue-shopping">Continue Shopping</button>
        </div>
      `;
      window.JayBNUI.renderCart();
      window.JayBNUI.refreshChrome();
      renderProducts();
      window.JayBNUI.notify("Order saved and stock updated.");

      document.getElementById("download-order-receipt").addEventListener("click", async function () {
        await window.JayBNStore.downloadReceiptPdf(order.id);
      });
      document.getElementById("continue-shopping").addEventListener("click", function () {
        checkoutForm.reset();
        checkoutForm.style.display = "grid";
        closeCheckout();
      });
    } catch (error) {
      window.JayBNUI.notify(error.message || "Unable to place the order.");
    }
  });

  window.addEventListener("jaybn:checkout", openCheckout);
  renderFilters();
  renderProducts();
});
