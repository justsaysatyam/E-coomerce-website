document.addEventListener("DOMContentLoaded", async function () {
  await window.JayBNStore.init();

  const mount = document.getElementById("featured-products");
  const queryForm = document.getElementById("home-query-form");
  const querySuccess = document.getElementById("home-query-success");

  if (mount) {
    const featured = window.JayBNStore.getProducts()
      .filter(function (product) {
        return product.featured;
      })
      .slice(0, 3);

    mount.innerHTML = featured.map(function (product) {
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
              <span class="stock-pill ${product.stock <= 20 ? "low" : ""}">${product.stock} in stock</span>
            </div>
            <div class="product-actions">
              <button type="button" class="btn" data-featured-cart="${product.id}">Add to cart</button>
              <a class="btn-ghost" href="products.html?category=${encodeURIComponent(product.category)}">View category</a>
            </div>
          </div>
        </article>
      `;
    }).join("");

    mount.addEventListener("click", function (event) {
      const button = event.target.closest("[data-featured-cart]");
      if (!button) {
        return;
      }
      const productId = button.getAttribute("data-featured-cart");
      window.JayBNStore.addToCart(productId, 1);
      window.JayBNUI.renderCart();
      window.JayBNUI.notify("Product added to cart.");
    });
  }

  if (queryForm) {
    const farmer = window.JayBNStore.getCurrentFarmer();
    if (farmer) {
      queryForm.elements.name.value = farmer.name || "";
      queryForm.elements.phone.value = farmer.phone || "";
      queryForm.elements.email.value = farmer.email || "";
    }

    queryForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const query = window.JayBNStore.addQuery({
        name: queryForm.elements.name.value,
        phone: queryForm.elements.phone.value,
        email: queryForm.elements.email.value,
        subject: queryForm.elements.subject.value,
        message: queryForm.elements.message.value,
        source: "home"
      });

      queryForm.reset();
      if (farmer) {
        queryForm.elements.name.value = farmer.name || "";
        queryForm.elements.phone.value = farmer.phone || "";
        queryForm.elements.email.value = farmer.email || "";
      }

      querySuccess.style.display = "block";
      querySuccess.innerHTML = `
        <h3>Query sent successfully</h3>
        <p style="margin-top:8px;">Your query ID is <strong>${query.id}</strong>. The admin panel has received it.</p>
      `;
      window.JayBNUI.notify("Query sent to admin panel.");
    });
  }
});
