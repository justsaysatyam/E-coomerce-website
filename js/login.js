document.addEventListener("DOMContentLoaded", async function () {
  await window.JayBNStore.init();

  const tabButtons = Array.from(document.querySelectorAll("[data-tab-target]"));
  const farmerLoginForm = document.getElementById("farmer-login-form");
  const registerForm = document.getElementById("farmer-register-form");
  const adminLoginForm = document.getElementById("admin-login-form");
  const dashboardMount = document.getElementById("farmer-dashboard");

  function activateTab(tabId) {
    tabButtons.forEach(function (button) {
      button.classList.toggle("is-active", button.getAttribute("data-tab-target") === tabId);
    });
    document.querySelectorAll(".tab-panel").forEach(function (panel) {
      panel.classList.toggle("is-active", panel.id === tabId);
    });
  }

  function renderFarmerDashboard() {
    const farmer = window.JayBNStore.getCurrentFarmer();
    if (!farmer) {
      dashboardMount.innerHTML = `
        <div class="empty-state" data-reveal>
          <h3>Farmer dashboard will appear here after login</h3>
          <p style="margin-top:8px;">Sign in or register to review orders, profile details, and payment receipts.</p>
        </div>
      `;
      window.JayBNUI.observeReveals(dashboardMount);
      return;
    }

    const orders = window.JayBNStore.getOrdersByUser(farmer.id);
    const totalSpent = orders.reduce(function (sum, order) {
      return sum + Number(order.totalAmount || 0);
    }, 0);

    dashboardMount.innerHTML = `
      <div class="dashboard-metrics">
        <article class="overview-card">
          <h3>${farmer.name}</h3>
          <p>Farmer account active</p>
        </article>
        <article class="overview-card">
          <h3>${orders.length}</h3>
          <p>Total orders</p>
        </article>
        <article class="overview-card">
          <h3>${window.JayBNStore.formatCurrency(totalSpent)}</h3>
          <p>Total purchase value</p>
        </article>
        <article class="overview-card">
          <h3>${window.JayBNStore.formatDate(farmer.joinedAt)}</h3>
          <p>Joined</p>
        </article>
      </div>

      <div class="two-col">
        <section class="dashboard-card">
          <header>
            <div>
              <span class="eyebrow">Profile details</span>
              <h2 style="margin-top:12px;">Update farmer information</h2>
            </div>
            <button type="button" class="mini-btn" id="farmer-logout">Logout</button>
          </header>
          <form id="profile-form" class="form-grid">
            <div class="form-group">
              <label for="profile-name">Name</label>
              <input class="field" id="profile-name" name="name" value="${farmer.name}">
            </div>
            <div class="form-group">
              <label for="profile-phone">Phone</label>
              <input class="field" id="profile-phone" name="phone" value="${farmer.phone}">
            </div>
            <div class="form-group full">
              <label for="profile-email">Email</label>
              <input class="field" id="profile-email" name="email" value="${farmer.email || ""}">
            </div>
            <div class="form-group full">
              <label for="profile-address">Address</label>
              <textarea class="textarea" id="profile-address" name="address">${farmer.address || ""}</textarea>
            </div>
            <div class="form-group full">
              <button type="submit" class="btn-secondary">Save Profile</button>
            </div>
          </form>
        </section>

        <section class="dashboard-card">
          <header>
            <div>
              <span class="eyebrow">Order history</span>
              <h2 style="margin-top:12px;">Receipts and purchases</h2>
            </div>
          </header>
          <div class="order-list" id="farmer-order-list">
            ${orders.length ? orders.map(function (order) {
              return `
                <article class="order-card">
                  <div class="order-meta">
                    <div>
                      <h3>${order.orderNo}</h3>
                      <p>${window.JayBNStore.formatDate(order.createdAt)} • ${order.receiptId}</p>
                    </div>
                    <div class="chip-row">
                      <span class="status-${order.orderStatus.toLowerCase()}">${order.orderStatus}</span>
                      <span class="status-${order.paymentStatus.toLowerCase()}">${order.paymentStatus}</span>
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
                    <button type="button" class="btn" data-receipt-id="${order.id}">Download Receipt</button>
                  </div>
                </article>
              `;
            }).join("") : `<div class="empty-state"><h3>No orders yet</h3><p style="margin-top:8px;">Place your first order from the products page.</p></div>`}
          </div>
        </section>
      </div>
    `;

      const profileForm = document.getElementById("profile-form");
      profileForm.addEventListener("submit", function (event) {
        event.preventDefault();
        try {
          window.JayBNStore.updateFarmerProfile({
            name: profileForm.elements.name.value,
            phone: profileForm.elements.phone.value,
            email: profileForm.elements.email.value,
            address: profileForm.elements.address.value
          });
        window.JayBNUI.notify("Farmer profile updated.");
        window.JayBNUI.refreshChrome();
        renderFarmerDashboard();
      } catch (error) {
        window.JayBNUI.notify(error.message || "Profile update failed.");
      }
    });

    const logout = document.getElementById("farmer-logout");
    logout.addEventListener("click", function () {
      window.JayBNStore.logoutFarmer();
      window.JayBNUI.refreshChrome();
      renderFarmerDashboard();
      window.JayBNUI.notify("Farmer logged out.");
    });

    dashboardMount.querySelectorAll("[data-receipt-id]").forEach(function (button) {
      button.addEventListener("click", async function () {
        await window.JayBNStore.downloadReceiptPdf(button.getAttribute("data-receipt-id"));
      });
    });
    window.JayBNUI.observeReveals(dashboardMount);
  }

  tabButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      activateTab(button.getAttribute("data-tab-target"));
    });
  });

  const mode = new URLSearchParams(window.location.search).get("mode");
  if (mode === "admin") {
    activateTab("admin-login");
  }

  farmerLoginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    try {
      window.JayBNStore.loginFarmer(
        farmerLoginForm.elements.identifier.value,
        farmerLoginForm.elements.password.value
      );
      farmerLoginForm.reset();
      window.JayBNUI.refreshChrome();
      renderFarmerDashboard();
      window.JayBNUI.notify("Farmer login successful.");
    } catch (error) {
      window.JayBNUI.notify(error.message || "Farmer login failed.");
    }
  });

  registerForm.addEventListener("submit", function (event) {
    event.preventDefault();
    try {
      window.JayBNStore.registerFarmer({
        name: registerForm.elements.name.value,
        phone: registerForm.elements.phone.value,
        email: registerForm.elements.email.value,
        password: registerForm.elements.password.value,
        address: registerForm.elements.address.value
      });
      registerForm.reset();
      window.JayBNUI.refreshChrome();
      renderFarmerDashboard();
      activateTab("farmer-login");
      window.JayBNUI.notify("Farmer account created.");
    } catch (error) {
      window.JayBNUI.notify(error.message || "Registration failed.");
    }
  });

  adminLoginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    try {
      window.JayBNStore.loginAdmin(
        adminLoginForm.elements.identifier.value,
        adminLoginForm.elements.password.value
      );
      window.JayBNUI.refreshChrome();
      window.location.href = "admin.html";
    } catch (error) {
      window.JayBNUI.notify(error.message || "Admin login failed.");
    }
  });

  renderFarmerDashboard();
});
