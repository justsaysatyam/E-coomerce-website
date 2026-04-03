document.addEventListener("DOMContentLoaded", async function () {
  await window.JayBNStore.init();

  const gate = document.getElementById("admin-gate");
  const app = document.getElementById("admin-app");
  const overviewGrid = document.getElementById("overview-grid");
  const productForm = document.getElementById("product-form");
  const productCategory = document.getElementById("product-category");
  const productImageInput = document.getElementById("product-image");
  const productImagePreview = document.getElementById("product-image-preview");
  const productTableBody = document.getElementById("product-table-body");
  const productFormTitle = document.getElementById("product-form-title");
  const productFormReset = document.getElementById("product-form-reset");
  const ordersAdminList = document.getElementById("orders-admin-list");
  const salesFilterForm = document.getElementById("sales-filter-form");
  const salesMetrics = document.getElementById("sales-metrics");
  const salesTableBody = document.getElementById("sales-table-body");
  const salesResetFilter = document.getElementById("sales-reset-filter");
  const salesExport = document.getElementById("sales-export");
  const manualSaleForm = document.getElementById("manual-sale-form");
  const queriesAdminList = document.getElementById("queries-admin-list");
  const customersGrid = document.getElementById("customers-grid");
  const settingsForm = document.getElementById("settings-form");
  const adminName = document.getElementById("admin-name");
  const adminLogout = document.getElementById("admin-logout");
  const syncGenerate = document.getElementById("sync-generate");
  const syncCopy = document.getElementById("sync-copy");
  const syncOutputWrap = document.getElementById("sync-output-wrap");
  const syncOutput = document.getElementById("sync-output");

  let editingProductId = null;
  let uploadedImageData = "";
  let salesFilters = {};

  function toDataUrl(file) {
    return new Promise(function (resolve, reject) {
      const reader = new FileReader();
      reader.onload = function () {
        resolve(reader.result);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function statusClass(value) {
    return String(value || "").toLowerCase().replace(/\s+/g, "-");
  }

  function populateCategoryOptions() {
    productCategory.innerHTML = window.JayBNStore.categories.map(function (category) {
      return `<option value="${category}">${category}</option>`;
    }).join("");
  }

  function resetProductForm() {
    editingProductId = null;
    uploadedImageData = "";
    productForm.reset();
    populateCategoryOptions();
    productFormTitle.textContent = "Add Product";
    productImagePreview.innerHTML = "No custom image selected";
  }

  function renderOverview() {
    const metrics = window.JayBNStore.getOverviewMetrics();
    overviewGrid.innerHTML = `
      <article class="overview-card">
        <h3>${metrics.productCount}</h3>
        <p>Total products</p>
      </article>
      <article class="overview-card">
        <h3>${metrics.orderCount}</h3>
        <p>Total orders</p>
      </article>
      <article class="overview-card">
        <h3>${metrics.customerCount}</h3>
        <p>Total customers</p>
      </article>
      <article class="overview-card">
        <h3>${metrics.queryCount}</h3>
        <p>Total queries</p>
      </article>
      <article class="overview-card">
        <h3>${window.JayBNStore.formatCurrency(metrics.revenue)}</h3>
        <p>Total sales value</p>
      </article>
      <article class="overview-card">
        <h3>${metrics.lowStockCount}</h3>
        <p>Low stock products</p>
      </article>
    `;
  }

  function renderProductsTable() {
    const products = window.JayBNStore.getProducts();
    productTableBody.innerHTML = products.map(function (product) {
      return `
        <tr>
          <td>
            <div style="display:flex; gap:12px; align-items:center;">
              <img src="${product.image}" alt="${product.name}">
              <div>
                <strong>${product.name}</strong>
                <p>${product.sku}</p>
              </div>
            </div>
          </td>
          <td>${product.category}</td>
          <td>${window.JayBNStore.formatCurrency(product.price)}</td>
          <td>${product.stock}</td>
          <td>
            <div class="stack-actions">
              <button type="button" class="mini-btn" data-edit-product="${product.id}">Edit</button>
              <button type="button" class="mini-btn danger" data-delete-product="${product.id}">Delete</button>
            </div>
          </td>
        </tr>
      `;
    }).join("");
  }

  function renderOrders() {
    const orders = window.JayBNStore.getOrders();
    ordersAdminList.innerHTML = orders.map(function (order) {
      return `
        <article class="order-card">
          <div class="order-meta">
            <div>
              <h3>${order.orderNo}</h3>
              <p>${window.JayBNStore.formatDate(order.createdAt)} • ${order.customerName} • ${order.customerPhone}</p>
            </div>
            <div class="chip-row">
              <span class="status-${statusClass(order.paymentStatus)}">${order.paymentStatus}</span>
              <span class="status-${statusClass(order.orderStatus)}">${order.orderStatus}</span>
            </div>
          </div>
          <div class="order-items">
            ${order.items.map(function (item) {
              return `
                <div class="order-item">
                  <span>${item.name} x ${item.quantity}</span>
                  <strong>${window.JayBNStore.formatCurrency(item.price * item.quantity)}</strong>
                </div>
              `;
            }).join("")}
          </div>
          <div class="hero-actions" style="margin-top:16px;">
            <select class="select" data-order-status="${order.id}" style="max-width:220px;">
              ${["Processing", "Packed", "Shipped", "Delivered", "Cancelled"].map(function (status) {
                return `<option value="${status}" ${order.orderStatus === status ? "selected" : ""}>${status}</option>`;
              }).join("")}
            </select>
            <button type="button" class="btn-ghost" data-admin-receipt="${order.id}">Download Receipt</button>
          </div>
        </article>
      `;
    }).join("");
  }

  function renderSales() {
    const summary = window.JayBNStore.getSalesSummary(salesFilters);
    const records = window.JayBNStore.getSalesRecords(salesFilters);
    salesMetrics.innerHTML = `
      <article class="overview-card">
        <h3>${window.JayBNStore.formatCurrency(summary.totalSalesAmount)}</h3>
        <p>Total sales</p>
      </article>
      <article class="overview-card">
        <h3>${summary.totalSalesCount}</h3>
        <p>Records</p>
      </article>
      <article class="overview-card">
        <h3>${summary.totalQuantity}</h3>
        <p>Total quantity moved</p>
      </article>
    `;

    salesTableBody.innerHTML = records.map(function (record) {
      return `
        <tr>
          <td>${window.JayBNStore.formatDate(record.date)}</td>
          <td>${record.customerName}<br><small>${record.customerPhone}</small></td>
          <td>${record.productName}</td>
          <td>${record.quantity}</td>
          <td>${window.JayBNStore.formatCurrency(record.totalAmount)}</td>
          <td><span class="status-${statusClass(record.paymentStatus)}">${record.paymentStatus}</span></td>
        </tr>
      `;
    }).join("");
  }

  function renderCustomers() {
    const customers = window.JayBNStore.getCustomers();
    customersGrid.innerHTML = customers.map(function (customer) {
      return `
        <article class="customer-card">
          <h3>${customer.name}</h3>
          <p>${customer.phone}</p>
          <p>${customer.address || "Address not added"}</p>
          <div class="chip-row" style="margin-top:14px;">
            <span class="chip">${customer.orderCount} orders</span>
            <span class="chip">${window.JayBNStore.formatCurrency(customer.totalSpent)}</span>
          </div>
          <p style="margin-top:14px;">Last purchase: ${customer.lastPurchase ? window.JayBNStore.formatDate(customer.lastPurchase) : "No orders yet"}</p>
        </article>
      `;
    }).join("");
  }

  function renderQueries() {
    const queries = window.JayBNStore.getQueries();
    queriesAdminList.innerHTML = queries.length
      ? queries.map(function (query) {
        return `
          <article class="order-card">
            <div class="order-meta">
              <div>
                <h3>${query.subject}</h3>
                <p>${window.JayBNStore.formatDate(query.createdAt)} • ${query.name} • ${query.phone}</p>
              </div>
              <span class="status-${statusClass(query.status)}">${query.status}</span>
            </div>
            <div class="order-items">
              <div class="order-item">
                <span>Email</span>
                <strong>${query.email || "Not provided"}</strong>
              </div>
              <div class="order-item">
                <span>Source</span>
                <strong>${query.source}</strong>
              </div>
              <div class="order-item">
                <span>Message</span>
                <strong style="text-align:right; max-width:68%;">${query.message}</strong>
              </div>
            </div>
            <div class="hero-actions" style="margin-top:16px;">
              <select class="select" data-query-status="${query.id}" style="max-width:220px;">
                ${["New", "In Progress", "Resolved"].map(function (status) {
                  return `<option value="${status}" ${query.status === status ? "selected" : ""}>${status}</option>`;
                }).join("")}
              </select>
            </div>
          </article>
        `;
      }).join("")
      : `<div class="empty-state"><h3>No queries yet</h3><p style="margin-top:8px;">Queries sent from the home page will appear here.</p></div>`;
  }

  function fillSettingsForm() {
    const settings = window.JayBNStore.getSettings();
    settingsForm.elements.companyName.value = settings.companyName;
    settingsForm.elements.email.value = settings.email;
    settingsForm.elements.tagline.value = settings.tagline;
    settingsForm.elements.taglineEnglish.value = settings.taglineEnglish;
    settingsForm.elements.address.value = settings.address;
    settingsForm.elements.landmark.value = settings.landmark;
    settingsForm.elements.contact1Name.value = settings.contacts[0].name;
    settingsForm.elements.contact1Phone.value = settings.contacts[0].phone;
    settingsForm.elements.contact2Name.value = settings.contacts[1].name;
    settingsForm.elements.contact2Phone.value = settings.contacts[1].phone;
  }

  function renderAll() {
    const admin = window.JayBNStore.getCurrentAdmin();
    adminName.textContent = admin ? "Logged in as " + admin.name : "Managing live store data";
    renderOverview();
    renderProductsTable();
    renderOrders();
    renderSales();
    renderQueries();
    renderCustomers();
    fillSettingsForm();
  }

  function syncAccess() {
    const admin = window.JayBNStore.getCurrentAdmin();
    if (!admin) {
      gate.style.display = "block";
      app.style.display = "none";
      return;
    }
    gate.style.display = "none";
    app.style.display = "grid";
    renderAll();
  }

  populateCategoryOptions();
  resetProductForm();
  manualSaleForm.elements.date.value = new Date().toISOString().slice(0, 10);

  productImageInput.addEventListener("change", async function () {
    const file = productImageInput.files[0];
    if (!file) {
      return;
    }
    uploadedImageData = await toDataUrl(file);
    productImagePreview.innerHTML = `<img src="${uploadedImageData}" alt="Uploaded product preview" style="max-height:220px; margin:auto; border-radius:18px;">`;
  });

  productForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const payload = {
      name: productForm.elements.name.value,
      sku: productForm.elements.sku.value,
      category: productForm.elements.category.value,
      price: Number(productForm.elements.price.value),
      stock: Number(productForm.elements.stock.value),
      description: productForm.elements.description.value,
      image: uploadedImageData || undefined
    };

    if (editingProductId) {
      const existing = window.JayBNStore.getProductById(editingProductId);
      window.JayBNStore.updateProduct(editingProductId, {
        ...payload,
        image: uploadedImageData || existing.image
      });
      window.JayBNUI.notify("Product updated.");
    } else {
      window.JayBNStore.addProduct(payload);
      window.JayBNUI.notify("Product added.");
    }

    resetProductForm();
    renderAll();
  });

  productFormReset.addEventListener("click", resetProductForm);

  productTableBody.addEventListener("click", function (event) {
    const editButton = event.target.closest("[data-edit-product]");
    if (editButton) {
      const product = window.JayBNStore.getProductById(editButton.getAttribute("data-edit-product"));
      if (!product) {
        return;
      }
      editingProductId = product.id;
      productFormTitle.textContent = "Edit Product";
      productForm.elements.name.value = product.name;
      productForm.elements.sku.value = product.sku;
      productForm.elements.category.value = product.category;
      productForm.elements.price.value = product.price;
      productForm.elements.stock.value = product.stock;
      productForm.elements.description.value = product.description;
      uploadedImageData = "";
      productImagePreview.innerHTML = `<img src="${product.image}" alt="${product.name}" style="max-height:220px; margin:auto; border-radius:18px;">`;
      window.scrollTo({ top: productForm.offsetTop - 120, behavior: "smooth" });
      return;
    }

    const deleteButton = event.target.closest("[data-delete-product]");
    if (deleteButton) {
      window.JayBNStore.deleteProduct(deleteButton.getAttribute("data-delete-product"));
      renderAll();
      window.JayBNUI.renderCart();
      window.JayBNUI.notify("Product deleted.");
    }
  });

  ordersAdminList.addEventListener("change", function (event) {
    const select = event.target.closest("[data-order-status]");
    if (!select) {
      return;
    }
    window.JayBNStore.updateOrderStatus(select.getAttribute("data-order-status"), select.value);
    renderOrders();
    renderCustomers();
    window.JayBNUI.notify("Order status updated.");
  });

  ordersAdminList.addEventListener("click", async function (event) {
    const button = event.target.closest("[data-admin-receipt]");
    if (!button) {
      return;
    }
    await window.JayBNStore.downloadReceiptPdf(button.getAttribute("data-admin-receipt"));
  });

  queriesAdminList.addEventListener("change", function (event) {
    const select = event.target.closest("[data-query-status]");
    if (!select) {
      return;
    }
    window.JayBNStore.updateQueryStatus(select.getAttribute("data-query-status"), select.value);
    renderOverview();
    renderQueries();
    window.JayBNUI.notify("Query status updated.");
  });

  salesFilterForm.addEventListener("submit", function (event) {
    event.preventDefault();
    salesFilters = {
      from: salesFilterForm.elements.from.value,
      to: salesFilterForm.elements.to.value
    };
    renderSales();
  });

  salesResetFilter.addEventListener("click", function () {
    salesFilterForm.reset();
    salesFilters = {};
    renderSales();
  });

  salesExport.addEventListener("click", function () {
    window.JayBNStore.exportSalesCsv(salesFilters);
  });

  manualSaleForm.addEventListener("submit", function (event) {
    event.preventDefault();
    window.JayBNStore.addManualSale({
      customerName: manualSaleForm.elements.customerName.value,
      customerPhone: manualSaleForm.elements.customerPhone.value,
      productName: manualSaleForm.elements.productName.value,
      quantity: manualSaleForm.elements.quantity.value,
      totalAmount: manualSaleForm.elements.totalAmount.value,
      paymentStatus: manualSaleForm.elements.paymentStatus.value,
      date: manualSaleForm.elements.date.value
    });
    manualSaleForm.reset();
    manualSaleForm.elements.date.value = new Date().toISOString().slice(0, 10);
    renderOverview();
    renderSales();
    window.JayBNUI.notify("Manual sales record added.");
  });

  settingsForm.addEventListener("submit", function (event) {
    event.preventDefault();
    window.JayBNStore.updateSettings({
      companyName: settingsForm.elements.companyName.value,
      email: settingsForm.elements.email.value,
      tagline: settingsForm.elements.tagline.value,
      taglineEnglish: settingsForm.elements.taglineEnglish.value,
      address: settingsForm.elements.address.value,
      landmark: settingsForm.elements.landmark.value,
      contacts: [
        { name: settingsForm.elements.contact1Name.value, phone: settingsForm.elements.contact1Phone.value },
        { name: settingsForm.elements.contact2Name.value, phone: settingsForm.elements.contact2Phone.value }
      ]
    });
    window.JayBNUI.refreshChrome();
    fillSettingsForm();
    window.JayBNUI.notify("Website settings updated.");
  });

  adminLogout.addEventListener("click", function () {
    window.JayBNStore.logoutAdmin();
    window.JayBNUI.refreshChrome();
    syncAccess();
    window.JayBNUI.notify("Admin logged out.");
  });
  
  syncGenerate.addEventListener("click", function () {
    const products = window.JayBNStore.getProducts();
    const code = JSON.stringify(products, null, 2);
    // Add some nice formatting to make it look like a real JS array
    const formatted = code
      .replace(/\"([^(\")]+)\":/g, "$1:") // remove quotes from keys
      .slice(1, -1); // remove outer brackets for pasting into existing array if needed, 
      // but let's just make it the full array replace content.
    
    syncOutput.value = code;
    syncOutputWrap.style.display = "block";
    syncCopy.style.display = "inline-flex";
    window.JayBNUI.notify("Sync code generated!");
  });

  syncCopy.addEventListener("click", function () {
    syncOutput.select();
    document.execCommand("copy");
    window.JayBNUI.notify("Code copied to clipboard!");
  });

  syncAccess();
});
