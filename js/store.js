(function () {
  const STORAGE_KEYS = {
    settings: "jaybn_settings_v1",
    products: "jaybn_products_v1",
    users: "jaybn_users_v1",
    admins: "jaybn_admins_v1",
    farmerSession: "jaybn_farmer_session_v1",
    adminSession: "jaybn_admin_session_v1",
    cart: "jaybn_cart_v1",
    orders: "jaybn_orders_v1",
    sales: "jaybn_sales_v1",
    queries: "jaybn_queries_v1",
    counters: "jaybn_counters_v1"
  };

  const CATEGORY_IMAGES = {
    "Poultry Animal Medicines": "assets/images/products/medicine.svg",
    "Chicks Feed": "assets/images/products/feed.svg",
    "Poultry Equipment": "assets/images/products/equipment.svg",
    "Poultry Health Products": "assets/images/products/health.svg"
  };

  const CATEGORY_ORDER = Object.keys(CATEGORY_IMAGES);

  const DEFAULT_SETTINGS = {
    companyName: "Jay BN Poultry Farm and Feeding Point",
    tagline: "भरोसा आपका, क्वालिटी हमारी",
    taglineEnglish: "Your Trust, Our Quality",
    address: "Belhwar, Madhubani, Bihar",
    landmark: "Near Belhwar Durga Mandir",
    email: "admin@jaybnpoultryfarm.in",
    gstNumber: "10AAQFJ2396C1ZJ",
    logo: "assets/images/logo.jpeg",
    contacts: [
      { name: "Jay Jha", phone: "7546835444" },
      { name: "BN Jha", phone: "7544931599" }
    ]
  };

  const DEFAULT_PRODUCTS = [
    {
      id: "prd-101",
      sku: "MED-101",
      name: "Broiler Shield Tonic",
      category: "Poultry Animal Medicines",
      description: "Daily immunity and recovery support for broiler birds during seasonal stress.",
      price: 240,
      stock: 42,
      image: CATEGORY_IMAGES["Poultry Animal Medicines"],
      featured: true
    },
    {
      id: "prd-102",
      sku: "MED-102",
      name: "Respicare Support Syrup",
      category: "Poultry Animal Medicines",
      description: "Helps farms maintain stronger respiratory performance in changing weather.",
      price: 310,
      stock: 28,
      image: CATEGORY_IMAGES["Poultry Animal Medicines"],
      featured: false
    },
    {
      id: "prd-201",
      sku: "FEED-201",
      name: "Growth Plus Starter Feed 10kg",
      category: "Chicks Feed",
      description: "Balanced early-stage feed formulated for better appetite and faster uniform growth.",
      price: 920,
      stock: 55,
      image: CATEGORY_IMAGES["Chicks Feed"],
      featured: true
    },
    {
      id: "prd-202",
      sku: "FEED-202",
      name: "Layer Mash Premium 10kg",
      category: "Chicks Feed",
      description: "Clean and nutrient-rich mash feed for healthy laying birds and improved output.",
      price: 880,
      stock: 33,
      image: CATEGORY_IMAGES["Chicks Feed"],
      featured: true
    },
    {
      id: "prd-301",
      sku: "EQ-301",
      name: "Heavy Duty Feeder Tray",
      category: "Poultry Equipment",
      description: "Strong farm feeder tray designed for daily use with easy cleaning and refill access.",
      price: 290,
      stock: 64,
      image: CATEGORY_IMAGES["Poultry Equipment"],
      featured: false
    },
    {
      id: "prd-302",
      sku: "EQ-302",
      name: "Automatic Water Drinker",
      category: "Poultry Equipment",
      description: "Leak-resistant watering equipment for cleaner feeding zones and less daily waste.",
      price: 420,
      stock: 18,
      image: CATEGORY_IMAGES["Poultry Equipment"],
      featured: true
    },
    {
      id: "prd-401",
      sku: "HLTH-401",
      name: "Electrolyte Restore Pack",
      category: "Poultry Health Products",
      description: "Quick hydration and recovery blend for birds under heat and transport pressure.",
      price: 150,
      stock: 88,
      image: CATEGORY_IMAGES["Poultry Health Products"],
      featured: false
    },
    {
      id: "prd-402",
      sku: "HLTH-402",
      name: "Vitamin Boost Premix",
      category: "Poultry Health Products",
      description: "Routine vitamin support mix to maintain bird strength, intake, and feather condition.",
      price: 260,
      stock: 47,
      image: CATEGORY_IMAGES["Poultry Health Products"],
      featured: true
    }
  ];

  const DEFAULT_USERS = [
    {
      id: "farmer-demo-1",
      name: "Rakesh Kumar",
      phone: "9000123456",
      email: "rakesh@example.com",
      password: "farmer123",
      address: "Jhanjharpur, Madhubani, Bihar",
      joinedAt: "2026-03-28T10:00:00.000Z"
    }
  ];

  const DEFAULT_ADMINS = [
    {
      id: "admin-main",
      name: "Admin Desk",
      identifier: "admin@jaybnpoultryfarm.in",
      password: "Poultry@123",
      createdAt: "2026-03-25T09:30:00.000Z"
    }
  ];

  const DEFAULT_ORDERS = [
    {
      id: "ord-demo-1001",
      orderNo: "JBN-1001",
      receiptId: "RCP-5001",
      userId: "farmer-demo-1",
      customerName: "Rakesh Kumar",
      customerPhone: "9000123456",
      address: "Jhanjharpur, Madhubani, Bihar",
      paymentMethod: "UPI",
      paymentStatus: "Paid",
      orderStatus: "Delivered",
      notes: "Seeded demo order",
      createdAt: "2026-04-01T09:40:00.000Z",
      items: [
        {
          productId: "prd-201",
          name: "Growth Plus Starter Feed 10kg",
          price: 920,
          quantity: 2,
          image: CATEGORY_IMAGES["Chicks Feed"]
        },
        {
          productId: "prd-301",
          name: "Heavy Duty Feeder Tray",
          price: 290,
          quantity: 3,
          image: CATEGORY_IMAGES["Poultry Equipment"]
        }
      ],
      totalAmount: 2710
    }
  ];

  const DEFAULT_SALES = [
    {
      id: "sale-demo-2001",
      source: "online",
      orderId: "ord-demo-1001",
      customerName: "Rakesh Kumar",
      customerPhone: "9000123456",
      productName: "Growth Plus Starter Feed 10kg + Heavy Duty Feeder Tray",
      quantity: 5,
      totalAmount: 2710,
      paymentStatus: "Paid",
      date: "2026-04-01T09:40:00.000Z"
    }
  ];

  const DEFAULT_QUERIES = [
    {
      id: "qry-demo-1",
      name: "Mukesh Yadav",
      phone: "9876543210",
      email: "mukesh@example.com",
      subject: "Need starter feed guidance",
      message: "Please suggest feed for 200 chicks and let me know if home delivery is available near Madhubani.",
      status: "New",
      source: "home",
      createdAt: "2026-04-02T11:20:00.000Z"
    }
  ];

  const DEFAULT_COUNTERS = {
    order: 1002,
    receipt: 5002
  };

  let initPromise;

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function ensureArray(value, fallback) {
    return Array.isArray(value) ? value : clone(fallback);
  }

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : clone(fallback);
    } catch (error) {
      return clone(fallback);
    }
  }

  function writeJson(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
    return value;
  }

  function sanitizeText(value) {
    return String(value || "").trim();
  }

  function sanitizeEmail(value) {
    return sanitizeText(value).toLowerCase();
  }

  function sanitizePhone(value) {
    return sanitizeText(value).replace(/\D+/g, "");
  }

  function uid(prefix) {
    return prefix + "-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8);
  }

  function nextSequence(field) {
    const counters = getCounters();
    const value = counters[field] || 1001;
    counters[field] = value + 1;
    writeJson(STORAGE_KEYS.counters, counters);
    return value;
  }

  function formatCurrency(amount) {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(Number(amount || 0));
  }

  function formatDate(value, options) {
    if (!value) {
      return "-";
    }
    const date = new Date(value);
    return new Intl.DateTimeFormat(
      "en-IN",
      options || { day: "numeric", month: "short", year: "numeric" }
    ).format(date);
  }

  function ensureSettingsShape() {
    const settings = readJson(STORAGE_KEYS.settings, DEFAULT_SETTINGS);
    const contacts = Array.isArray(settings.contacts) && settings.contacts.length
      ? settings.contacts
      : clone(DEFAULT_SETTINGS.contacts);
    writeJson(STORAGE_KEYS.settings, { ...DEFAULT_SETTINGS, ...settings, contacts });
  }

  function init() {
    if (initPromise) {
      return initPromise;
    }
    initPromise = Promise.resolve().then(function () {
      if (!localStorage.getItem(STORAGE_KEYS.settings)) {
        writeJson(STORAGE_KEYS.settings, clone(DEFAULT_SETTINGS));
      }
      if (!localStorage.getItem(STORAGE_KEYS.products)) {
        writeJson(STORAGE_KEYS.products, clone(DEFAULT_PRODUCTS));
      }
      if (!localStorage.getItem(STORAGE_KEYS.users)) {
        writeJson(STORAGE_KEYS.users, clone(DEFAULT_USERS));
      }
      if (!localStorage.getItem(STORAGE_KEYS.admins)) {
        writeJson(STORAGE_KEYS.admins, clone(DEFAULT_ADMINS));
      }
      if (!localStorage.getItem(STORAGE_KEYS.orders)) {
        writeJson(STORAGE_KEYS.orders, clone(DEFAULT_ORDERS));
      }
      if (!localStorage.getItem(STORAGE_KEYS.sales)) {
        writeJson(STORAGE_KEYS.sales, clone(DEFAULT_SALES));
      }
      if (!localStorage.getItem(STORAGE_KEYS.queries)) {
        writeJson(STORAGE_KEYS.queries, clone(DEFAULT_QUERIES));
      }
      if (!localStorage.getItem(STORAGE_KEYS.cart)) {
        writeJson(STORAGE_KEYS.cart, []);
      }
      if (!localStorage.getItem(STORAGE_KEYS.counters)) {
        writeJson(STORAGE_KEYS.counters, clone(DEFAULT_COUNTERS));
      }
      ensureSettingsShape();
    });
    return initPromise;
  }

  function getSettings() {
    return readJson(STORAGE_KEYS.settings, DEFAULT_SETTINGS);
  }

  function updateSettings(updates) {
    const current = getSettings();
    const next = {
      ...current,
      ...updates,
      contacts: Array.isArray(updates.contacts) ? updates.contacts : current.contacts
    };
    writeJson(STORAGE_KEYS.settings, next);
    return next;
  }

  function getProducts() {
    const products = ensureArray(readJson(STORAGE_KEYS.products, DEFAULT_PRODUCTS), DEFAULT_PRODUCTS)
      .filter(function (product) {
        return product && typeof product === "object";
      })
      .map(function (product) {
        return {
          id: product.id || uid("prd"),
          sku: sanitizeText(product.sku) || ("SKU-" + Date.now().toString().slice(-5)),
          name: sanitizeText(product.name) || "Unnamed product",
          category: CATEGORY_IMAGES[product.category] ? product.category : "Poultry Equipment",
          description: sanitizeText(product.description) || "Product information will be updated by admin.",
          price: Number(product.price || 0),
          stock: Number(product.stock || 0),
          image: product.image || CATEGORY_IMAGES[product.category] || CATEGORY_IMAGES["Poultry Equipment"],
          featured: Boolean(product.featured)
        };
      });
    writeJson(STORAGE_KEYS.products, products.length ? products : clone(DEFAULT_PRODUCTS));
    return products.length ? products : clone(DEFAULT_PRODUCTS);
  }

  function saveProducts(products) {
    return writeJson(STORAGE_KEYS.products, products);
  }

  function getProductById(productId) {
    return getProducts().find(function (product) {
      return product.id === productId;
    }) || null;
  }

  function addProduct(payload) {
    const product = {
      id: uid("prd"),
      sku: sanitizeText(payload.sku) || ("SKU-" + Date.now().toString().slice(-5)),
      name: sanitizeText(payload.name),
      category: sanitizeText(payload.category),
      description: sanitizeText(payload.description),
      price: Number(payload.price || 0),
      stock: Number(payload.stock || 0),
      image: payload.image || CATEGORY_IMAGES[payload.category] || CATEGORY_IMAGES["Poultry Equipment"],
      featured: Boolean(payload.featured)
    };
    const products = getProducts();
    products.unshift(product);
    saveProducts(products);
    return product;
  }

  function updateProduct(productId, updates) {
    const products = getProducts().map(function (product) {
      if (product.id !== productId) {
        return product;
      }
      return {
        ...product,
        ...updates,
        price: Number(updates.price ?? product.price),
        stock: Number(updates.stock ?? product.stock)
      };
    });
    saveProducts(products);
    return products.find(function (product) {
      return product.id === productId;
    }) || null;
  }

  function deleteProduct(productId) {
    const products = getProducts().filter(function (product) {
      return product.id !== productId;
    });
    saveProducts(products);
    const cart = getCart().filter(function (item) {
      return item.productId !== productId;
    });
    writeJson(STORAGE_KEYS.cart, cart);
  }

  function searchProducts(query, category) {
    const search = sanitizeText(query).toLowerCase();
    return getProducts().filter(function (product) {
      const matchesCategory = !category || category === "All" || product.category === category;
      const haystack = [
        product.name,
        product.description,
        product.category,
        product.sku
      ].join(" ").toLowerCase();
      return matchesCategory && (!search || haystack.includes(search));
    });
  }

  function getCart() {
    return readJson(STORAGE_KEYS.cart, []);
  }

  function getCartDetailed() {
    return getCart()
      .map(function (item) {
        const product = getProductById(item.productId);
        if (!product) {
          return null;
        }
        return {
          ...item,
          product,
          lineTotal: Number(product.price) * Number(item.quantity)
        };
      })
      .filter(Boolean);
  }

  function saveCart(cart) {
    return writeJson(STORAGE_KEYS.cart, cart);
  }

  function addToCart(productId, quantity) {
    const cart = getCart();
    const existing = cart.find(function (item) {
      return item.productId === productId;
    });
    if (existing) {
      existing.quantity += Number(quantity || 1);
    } else {
      cart.push({ productId: productId, quantity: Number(quantity || 1) });
    }
    saveCart(cart);
    return cart;
  }

  function updateCartItem(productId, quantity) {
    const cart = getCart()
      .map(function (item) {
        if (item.productId !== productId) {
          return item;
        }
        return { ...item, quantity: Number(quantity) };
      })
      .filter(function (item) {
        return item.quantity > 0;
      });
    saveCart(cart);
    return cart;
  }

  function removeCartItem(productId) {
    const cart = getCart().filter(function (item) {
      return item.productId !== productId;
    });
    saveCart(cart);
    return cart;
  }

  function clearCart() {
    writeJson(STORAGE_KEYS.cart, []);
  }

  function getUsers() {
    return ensureArray(readJson(STORAGE_KEYS.users, DEFAULT_USERS), DEFAULT_USERS);
  }

  function saveUsers(users) {
    return writeJson(STORAGE_KEYS.users, users);
  }

  function getCurrentFarmer() {
    const session = readJson(STORAGE_KEYS.farmerSession, null);
    if (!session || !session.id) {
      return null;
    }
    return getUsers().find(function (user) {
      return user.id === session.id;
    }) || null;
  }

  function registerFarmer(payload) {
    const phone = sanitizePhone(payload.phone);
    const email = sanitizeEmail(payload.email);
    const users = getUsers();
    const duplicate = users.find(function (user) {
      return user.phone === phone || (email && user.email === email);
    });
    if (duplicate) {
      throw new Error("A farmer account already exists with this phone or email.");
    }
    const user = {
      id: uid("farmer"),
      name: sanitizeText(payload.name),
      phone: phone,
      email: email,
      password: sanitizeText(payload.password),
      address: sanitizeText(payload.address),
      joinedAt: new Date().toISOString()
    };
    users.unshift(user);
    saveUsers(users);
    writeJson(STORAGE_KEYS.farmerSession, { id: user.id });
    return user;
  }

  function loginFarmer(identifier, password) {
    const normalizedEmail = sanitizeEmail(identifier);
    const normalizedPhone = sanitizePhone(identifier);
    const user = getUsers().find(function (entry) {
      return (
        (entry.email && entry.email === normalizedEmail) ||
        entry.phone === normalizedPhone
      );
    });
    if (!user || user.password !== sanitizeText(password)) {
      throw new Error("Invalid farmer login details.");
    }
    writeJson(STORAGE_KEYS.farmerSession, { id: user.id });
    return user;
  }

  function updateFarmerProfile(updates) {
    const current = getCurrentFarmer();
    if (!current) {
      throw new Error("Please log in first.");
    }
    const users = getUsers().map(function (user) {
      if (user.id !== current.id) {
        return user;
      }
      return {
        ...user,
        name: sanitizeText(updates.name || user.name),
        phone: sanitizePhone(updates.phone || user.phone),
        email: sanitizeEmail(updates.email || user.email),
        address: sanitizeText(updates.address || user.address)
      };
    });
    saveUsers(users);
    return users.find(function (user) {
      return user.id === current.id;
    }) || null;
  }

  function logoutFarmer() {
    localStorage.removeItem(STORAGE_KEYS.farmerSession);
  }

  function getAdmins() {
    return ensureArray(readJson(STORAGE_KEYS.admins, DEFAULT_ADMINS), DEFAULT_ADMINS);
  }

  function getCurrentAdmin() {
    const session = readJson(STORAGE_KEYS.adminSession, null);
    if (!session || !session.id) {
      return null;
    }
    return getAdmins().find(function (admin) {
      return admin.id === session.id;
    }) || null;
  }

  function loginAdmin(identifier, password) {
    const normalized = sanitizeEmail(identifier);
    const admin = getAdmins().find(function (entry) {
      return entry.identifier === normalized;
    });
    if (!admin || admin.password !== sanitizeText(password)) {
      throw new Error("Invalid admin login details.");
    }
    writeJson(STORAGE_KEYS.adminSession, { id: admin.id });
    return admin;
  }

  function logoutAdmin() {
    localStorage.removeItem(STORAGE_KEYS.adminSession);
  }

  function getOrders() {
    return ensureArray(readJson(STORAGE_KEYS.orders, DEFAULT_ORDERS), DEFAULT_ORDERS).sort(function (a, b) {
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
  }

  function saveOrders(orders) {
    return writeJson(STORAGE_KEYS.orders, orders);
  }

  function getOrderById(orderId) {
    return getOrders().find(function (order) {
      return order.id === orderId;
    }) || null;
  }

  function getOrdersByUser(userId) {
    return getOrders().filter(function (order) {
      return order.userId === userId;
    });
  }

  function getCounters() {
    return readJson(STORAGE_KEYS.counters, DEFAULT_COUNTERS);
  }

  function placeOrder(payload) {
    const farmer = getCurrentFarmer();
    if (!farmer) {
      throw new Error("Please log in as a farmer to place an order.");
    }
    const cartItems = getCartDetailed();
    if (!cartItems.length) {
      throw new Error("Your cart is empty.");
    }

    const products = getProducts();
    cartItems.forEach(function (cartItem) {
      const product = products.find(function (entry) {
        return entry.id === cartItem.product.id;
      });
      if (!product || product.stock < cartItem.quantity) {
        throw new Error(cartItem.product.name + " does not have enough stock.");
      }
    });

    const items = cartItems.map(function (cartItem) {
      return {
        productId: cartItem.product.id,
        name: cartItem.product.name,
        price: Number(cartItem.product.price),
        quantity: Number(cartItem.quantity),
        image: cartItem.product.image
      };
    });

    cartItems.forEach(function (cartItem) {
      const product = products.find(function (entry) {
        return entry.id === cartItem.product.id;
      });
      product.stock = Number(product.stock) - Number(cartItem.quantity);
    });

    saveProducts(products);

    const orderNumber = nextSequence("order");
    const receiptNumber = nextSequence("receipt");
    const paymentMethod = sanitizeText(payload.paymentMethod || "Cash on Delivery");
    const paymentStatus = paymentMethod === "Cash on Delivery" ? "Pending" : "Paid";
    const order = {
      id: uid("ord"),
      orderNo: "JBN-" + orderNumber,
      receiptId: "RCP-" + receiptNumber,
      userId: farmer.id,
      customerName: sanitizeText(payload.customerName) || farmer.name,
      customerPhone: sanitizePhone(payload.customerPhone) || farmer.phone,
      address: sanitizeText(payload.address) || farmer.address,
      paymentMethod: paymentMethod,
      paymentStatus: paymentStatus,
      orderStatus: "Processing",
      notes: sanitizeText(payload.notes),
      createdAt: new Date().toISOString(),
      items: items,
      totalAmount: items.reduce(function (sum, item) {
        return sum + item.price * item.quantity;
      }, 0)
    };

    const orders = getOrders();
    orders.unshift(order);
    saveOrders(orders);

    const sales = getSalesRecords();
    sales.unshift({
      id: uid("sale"),
      source: "online",
      orderId: order.id,
      customerName: order.customerName,
      customerPhone: order.customerPhone,
      productName: items.map(function (item) {
        return item.name;
      }).join(" + "),
      quantity: items.reduce(function (sum, item) {
        return sum + item.quantity;
      }, 0),
      totalAmount: order.totalAmount,
      paymentStatus: order.paymentStatus,
      date: order.createdAt
    });
    saveSalesRecords(sales);
    clearCart();
    return order;
  }

  function updateOrderStatus(orderId, status) {
    const orders = getOrders().map(function (order) {
      if (order.id !== orderId) {
        return order;
      }
      return { ...order, orderStatus: status };
    });
    saveOrders(orders);
    return getOrderById(orderId);
  }

  function getSalesRecords(filters) {
    const records = ensureArray(readJson(STORAGE_KEYS.sales, DEFAULT_SALES), DEFAULT_SALES).sort(function (a, b) {
      return new Date(b.date) - new Date(a.date);
    });
    if (!filters) {
      return records;
    }
    return records.filter(function (record) {
      const time = new Date(record.date).getTime();
      const afterFrom = !filters.from || time >= new Date(filters.from + "T00:00:00").getTime();
      const beforeTo = !filters.to || time <= new Date(filters.to + "T23:59:59").getTime();
      return afterFrom && beforeTo;
    });
  }

  function saveSalesRecords(records) {
    return writeJson(STORAGE_KEYS.sales, records);
  }

  function addManualSale(payload) {
    const sales = getSalesRecords();
    const record = {
      id: uid("sale"),
      source: "manual",
      orderId: null,
      customerName: sanitizeText(payload.customerName),
      customerPhone: sanitizePhone(payload.customerPhone),
      productName: sanitizeText(payload.productName),
      quantity: Number(payload.quantity || 1),
      totalAmount: Number(payload.totalAmount || 0),
      paymentStatus: sanitizeText(payload.paymentStatus || "Paid"),
      date: payload.date ? new Date(payload.date).toISOString() : new Date().toISOString()
    };
    sales.unshift(record);
    saveSalesRecords(sales);
    return record;
  }

  function getSalesSummary(filters) {
    const sales = getSalesRecords(filters);
    return {
      totalSalesAmount: sales.reduce(function (sum, record) {
        return sum + Number(record.totalAmount || 0);
      }, 0),
      totalSalesCount: sales.length,
      totalQuantity: sales.reduce(function (sum, record) {
        return sum + Number(record.quantity || 0);
      }, 0)
    };
  }

  function getQueries() {
    return ensureArray(readJson(STORAGE_KEYS.queries, DEFAULT_QUERIES), DEFAULT_QUERIES).sort(function (a, b) {
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
  }

  function saveQueries(queries) {
    return writeJson(STORAGE_KEYS.queries, queries);
  }

  function addQuery(payload) {
    const query = {
      id: uid("qry"),
      name: sanitizeText(payload.name),
      phone: sanitizePhone(payload.phone),
      email: sanitizeEmail(payload.email),
      subject: sanitizeText(payload.subject),
      message: sanitizeText(payload.message),
      status: "New",
      source: sanitizeText(payload.source || "home"),
      createdAt: new Date().toISOString()
    };
    const queries = getQueries();
    queries.unshift(query);
    saveQueries(queries);
    return query;
  }

  function updateQueryStatus(queryId, status) {
    const queries = getQueries().map(function (query) {
      if (query.id !== queryId) {
        return query;
      }
      return {
        ...query,
        status: sanitizeText(status) || query.status
      };
    });
    saveQueries(queries);
    return queries.find(function (query) {
      return query.id === queryId;
    }) || null;
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 3000);
  }

  function exportSalesCsv(filters) {
    const rows = getSalesRecords(filters);
    const header = [
      "Date",
      "Customer Name",
      "Customer Phone",
      "Product Name",
      "Quantity",
      "Amount",
      "Payment Status",
      "Source"
    ];
    const csv = [header.join(",")]
      .concat(
        rows.map(function (record) {
          return [
            formatDate(record.date, { day: "2-digit", month: "2-digit", year: "numeric" }),
            record.customerName,
            record.customerPhone,
            record.productName,
            record.quantity,
            record.totalAmount,
            record.paymentStatus,
            record.source
          ].map(function (field) {
            return '"' + String(field || "").replace(/"/g, '""') + '"';
          }).join(",");
        })
      )
      .join("\n");
    downloadBlob(new Blob([csv], { type: "text/csv;charset=utf-8;" }), "jaybn-sales-report.csv");
  }

  function getCustomers() {
    const customers = new Map();
    getUsers().forEach(function (user) {
      customers.set(user.id, {
        id: user.id,
        name: user.name,
        phone: user.phone,
        email: user.email,
        address: user.address,
        orderCount: 0,
        totalSpent: 0,
        lastPurchase: null,
        purchases: []
      });
    });

    getOrders().forEach(function (order) {
      const key = order.userId || order.customerPhone;
      if (!customers.has(key)) {
        customers.set(key, {
          id: key,
          name: order.customerName,
          phone: order.customerPhone,
          email: "",
          address: order.address,
          orderCount: 0,
          totalSpent: 0,
          lastPurchase: null,
          purchases: []
        });
      }
      const customer = customers.get(key);
      customer.orderCount += 1;
      customer.totalSpent += Number(order.totalAmount || 0);
      customer.lastPurchase = order.createdAt;
      customer.purchases.push(order);
    });

    return Array.from(customers.values()).sort(function (a, b) {
      return b.totalSpent - a.totalSpent;
    });
  }

  function getOverviewMetrics() {
    const products = getProducts();
    const orders = getOrders();
    const sales = getSalesSummary();
    return {
      productCount: products.length,
      orderCount: orders.length,
      customerCount: getCustomers().length,
      queryCount: getQueries().length,
      revenue: sales.totalSalesAmount,
      lowStockCount: products.filter(function (product) {
        return Number(product.stock) <= 20;
      }).length
    };
  }

  function drawRoundedRect(context, x, y, width, height, radius, fillStyle) {
    context.beginPath();
    context.moveTo(x + radius, y);
    context.arcTo(x + width, y, x + width, y + height, radius);
    context.arcTo(x + width, y + height, x, y + height, radius);
    context.arcTo(x, y + height, x, y, radius);
    context.arcTo(x, y, x + width, y, radius);
    context.closePath();
    context.fillStyle = fillStyle;
    context.fill();
  }

  function strokeRoundedRect(context, x, y, width, height, radius, strokeStyle, lineWidth) {
    context.beginPath();
    context.moveTo(x + radius, y);
    context.arcTo(x + width, y, x + width, y + height, radius);
    context.arcTo(x + width, y + height, x, y + height, radius);
    context.arcTo(x, y + height, x, y, radius);
    context.arcTo(x, y, x + width, y, radius);
    context.closePath();
    context.strokeStyle = strokeStyle;
    context.lineWidth = lineWidth || 1;
    context.stroke();
  }

  function wrapText(context, text, maxWidth) {
    const safeText = String(text || "-").replace(/\s+/g, " ").trim();
    if (!safeText) {
      return ["-"];
    }

    const words = safeText.split(" ");
    const lines = [];
    let currentLine = words.shift() || "";

    words.forEach(function (word) {
      const nextLine = currentLine + " " + word;
      if (context.measureText(nextLine).width <= maxWidth) {
        currentLine = nextLine;
      } else {
        lines.push(currentLine);
        currentLine = word;
      }
    });

    if (currentLine) {
      lines.push(currentLine);
    }
    return lines;
  }

  function drawWrappedText(context, text, x, y, maxWidth, lineHeight, maxLines) {
    const lines = wrapText(context, text, maxWidth).slice(0, maxLines || Infinity);
    lines.forEach(function (line, index) {
      context.fillText(line, x, y + (index * lineHeight));
    });
    return y + ((lines.length - 1) * lineHeight);
  }

  function toBase64Bytes(dataUrl) {
    const base64 = dataUrl.split(",")[1];
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index += 1) {
      bytes[index] = binary.charCodeAt(index);
    }
    return bytes;
  }

  function buildPdfFromImage(imageBytes, width, height) {
    const encoder = new TextEncoder();
    const chunks = [];
    const offsets = [0];
    let size = 0;

    function pushText(text) {
      const bytes = encoder.encode(text);
      chunks.push(bytes);
      size += bytes.length;
    }

    function pushBytes(bytes) {
      chunks.push(bytes);
      size += bytes.length;
    }

    function markObject(index) {
      offsets[index] = size;
    }

    pushText("%PDF-1.4\n");

    markObject(1);
    pushText("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");

    markObject(2);
    pushText("2 0 obj\n<< /Type /Pages /Count 1 /Kids [3 0 R] >>\nendobj\n");

    markObject(3);
    pushText(
      "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n"
    );

    markObject(4);
    pushText(
      "4 0 obj\n<< /Type /XObject /Subtype /Image /Width " +
        width +
        " /Height " +
        height +
        " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " +
        imageBytes.length +
        " >>\nstream\n"
    );
    pushBytes(imageBytes);
    pushText("\nendstream\nendobj\n");

    const content = "q\n595 0 0 842 0 0 cm\n/Im0 Do\nQ\n";
    markObject(5);
    pushText("5 0 obj\n<< /Length " + content.length + " >>\nstream\n" + content + "endstream\nendobj\n");

    const xrefOffset = size;
    pushText("xref\n0 6\n");
    pushText("0000000000 65535 f \n");
    for (let index = 1; index <= 5; index += 1) {
      pushText(String(offsets[index]).padStart(10, "0") + " 00000 n \n");
    }
    pushText("trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n" + xrefOffset + "\n%%EOF");

    const output = new Uint8Array(size);
    let cursor = 0;
    chunks.forEach(function (chunk) {
      output.set(chunk, cursor);
      cursor += chunk.length;
    });
    return output;
  }

  function loadImage(src) {
    return new Promise(function (resolve, reject) {
      const image = new Image();
      image.onload = function () {
        resolve(image);
      };
      image.onerror = reject;
      image.src = src;
    });
  }

  async function buildReceiptCanvas(orderInput) {
    const order = typeof orderInput === "string" ? getOrderById(orderInput) : orderInput;
    if (!order) {
      throw new Error("Receipt data not found.");
    }

    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch (error) {
      }
    }

    const settings = getSettings();
    const canvas = document.createElement("canvas");
    canvas.width = 1240;
    canvas.height = 1754;

    const context = canvas.getContext("2d");
    context.fillStyle = "#eef2ec";
    context.fillRect(0, 0, canvas.width, canvas.height);

    context.fillStyle = "rgba(47, 107, 62, 0.06)";
    context.beginPath();
    context.arc(1090, 180, 165, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "rgba(233, 140, 50, 0.08)";
    context.beginPath();
    context.arc(120, 1580, 190, 0, Math.PI * 2);
    context.fill();

    drawRoundedRect(context, 50, 50, 1140, 1654, 36, "#fcfcfa");
    strokeRoundedRect(context, 50, 50, 1140, 1654, 36, "rgba(36, 49, 38, 0.08)", 2);

    drawRoundedRect(context, 82, 82, 1076, 208, 30, "#f4f8f2");
    drawRoundedRect(context, 82, 82, 1076, 14, 10, "#2f6b3e");
    drawRoundedRect(context, 82, 96, 1076, 6, 4, "#e98c32");

    drawRoundedRect(context, 108, 122, 118, 118, 24, "#ffffff");
    strokeRoundedRect(context, 108, 122, 118, 118, 24, "rgba(47, 107, 62, 0.12)", 2);
    try {
      const logo = await loadImage(settings.logo);
      context.drawImage(logo, 120, 134, 94, 94);
    } catch (error) {
      context.fillStyle = "#2f6b3e";
      context.font = '700 34px "Baloo 2", "Mukta", sans-serif';
      context.textAlign = "center";
      context.fillText("JBN", 167, 193);
      context.textAlign = "left";
    }

    context.fillStyle = "#1f2f23";
    context.font = '700 46px "Baloo 2", "Mukta", sans-serif';
    context.fillText(settings.companyName, 258, 156);
    context.font = '600 24px "Mukta", sans-serif';
    context.fillStyle = "#536153";
    context.fillText(settings.taglineEnglish, 258, 194);
    context.fillText(settings.address + " | " + settings.landmark, 258, 228);
    context.fillText("GST No: " + settings.gstNumber, 258, 258);

    drawRoundedRect(context, 832, 118, 292, 136, 24, "#ffffff");
    strokeRoundedRect(context, 832, 118, 292, 136, 24, "rgba(47, 107, 62, 0.12)", 2);
    context.fillStyle = "#2f6b3e";
    context.font = '700 30px "Baloo 2", "Mukta", sans-serif';
    context.fillText("Payment Receipt", 858, 156);
    context.font = '600 20px "Mukta", sans-serif';
    context.fillStyle = "#5f665f";
    context.fillText("Receipt ID", 858, 190);
    context.fillText("Order No", 858, 219);
    context.fillText("Date", 858, 248);
    context.fillStyle = "#1f2f23";
    context.textAlign = "right";
    context.fillText(order.receiptId, 1098, 190);
    context.fillText(order.orderNo, 1098, 219);
    context.fillText(formatDate(order.createdAt, { day: "numeric", month: "long", year: "numeric" }), 1098, 248);
    context.textAlign = "left";

    drawRoundedRect(context, 82, 332, 512, 190, 28, "#ffffff");
    drawRoundedRect(context, 646, 332, 512, 190, 28, "#ffffff");
    strokeRoundedRect(context, 82, 332, 512, 190, 28, "rgba(47, 107, 62, 0.12)", 2);
    strokeRoundedRect(context, 646, 332, 512, 190, 28, "rgba(47, 107, 62, 0.12)", 2);

    context.fillStyle = "#2f6b3e";
    context.font = '700 28px "Baloo 2", "Mukta", sans-serif';
    context.fillText("Bill To", 114, 378);
    context.fillText("Receipt Details", 678, 378);

    context.font = '600 20px "Mukta", sans-serif';
    context.fillStyle = "#6a726a";
    context.fillText("Customer Name", 114, 418);
    context.fillText("Phone", 114, 470);
    context.fillText("Address", 114, 522);
    context.fillText("Payment Method", 678, 418);
    context.fillText("Payment Status", 678, 470);
    context.fillText("Order Status", 678, 522);

    context.fillStyle = "#1f2f23";
    context.font = '700 26px "Mukta", sans-serif';
    context.fillText(order.customerName, 114, 445);
    context.fillText(order.customerPhone, 114, 497);
    drawWrappedText(context, order.address, 114, 549, 440, 28, 2);
    context.fillText(order.paymentMethod, 678, 445);

    const paymentPillFill = order.paymentStatus === "Paid" ? "#dfeccc" : "#fde7cf";
    const paymentPillText = order.paymentStatus === "Paid" ? "#214b2c" : "#8e5316";
    drawRoundedRect(context, 678, 476, 160, 36, 18, paymentPillFill);
    context.fillStyle = paymentPillText;
    context.font = '700 20px "Mukta", sans-serif';
    context.fillText(order.paymentStatus, 698, 501);

    const orderStatusFill = order.orderStatus === "Delivered" ? "#dcefdc" : "#eef2ec";
    const orderStatusText = order.orderStatus === "Delivered" ? "#1d693a" : "#2f6b3e";
    drawRoundedRect(context, 678, 528, 170, 36, 18, orderStatusFill);
    context.fillStyle = orderStatusText;
    context.fillText(order.orderStatus, 698, 553);

    context.font = '600 22px "Mukta", sans-serif';
    const tableRows = [];
    let planningY = 682;
    const maxTableBottom = 1000;

    for (let index = 0; index < order.items.length; index += 1) {
      const item = order.items[index];
      const lines = wrapText(context, item.name, 520);
      const rowHeight = Math.max(64, (lines.length * 28) + 24);

      if ((planningY + rowHeight) > maxTableBottom) {
        const remainingItems = order.items.slice(index);
        tableRows.push({
          kind: "more",
          lines: ["Additional items (" + remainingItems.length + ")"],
          quantity: String(remainingItems.reduce(function (sum, entry) {
            return sum + entry.quantity;
          }, 0)),
          rate: "-",
          amount: formatCurrency(remainingItems.reduce(function (sum, entry) {
            return sum + (entry.price * entry.quantity);
          }, 0)),
          rowHeight: 72
        });
        planningY += 72;
        break;
      }

      tableRows.push({
        kind: "item",
        lines: lines,
        quantity: String(item.quantity),
        rate: formatCurrency(item.price),
        amount: formatCurrency(item.price * item.quantity),
        rowHeight: rowHeight
      });
      planningY += rowHeight;
    }

    const tableBottom = planningY + 14;
    const summaryTop = Math.max(1038, tableBottom + 24);
    const tableHeight = Math.max(360, (summaryTop - 560) - 24);

    drawRoundedRect(context, 82, 560, 1076, tableHeight, 30, "#ffffff");
    strokeRoundedRect(context, 82, 560, 1076, tableHeight, 30, "rgba(47, 107, 62, 0.12)", 2);
    drawRoundedRect(context, 102, 588, 1036, 58, 18, "#f4f8f2");

    context.fillStyle = "#2f6b3e";
    context.font = '700 24px "Baloo 2", "Mukta", sans-serif';
    context.fillText("Item Description", 126, 625);
    context.textAlign = "right";
    context.fillText("Qty", 782, 625);
    context.fillText("Rate", 946, 625);
    context.fillText("Amount", 1110, 625);
    context.textAlign = "left";

    context.font = '600 22px "Mukta", sans-serif';
    context.fillStyle = "#1f2f23";
    let rowY = 682;
    tableRows.forEach(function (row, index) {
      if (row.kind === "more") {
        drawRoundedRect(context, 102, rowY - 36, 1036, row.rowHeight, 16, "#faf4ea");
      } else if (index % 2 === 0) {
        drawRoundedRect(context, 102, rowY - 36, 1036, row.rowHeight, 16, "#fafbf8");
      }

      row.lines.forEach(function (line, lineIndex) {
        context.fillText(line, 126, rowY + (lineIndex * 28));
      });
      context.textAlign = "right";
      context.fillText(row.quantity, 782, rowY);
      context.fillText(row.rate, 946, rowY);
      context.fillText(row.amount, 1110, rowY);
      context.textAlign = "left";
      rowY += row.rowHeight;
    });
    drawRoundedRect(context, 82, summaryTop, 650, 138, 28, "#f7faf5");
    drawRoundedRect(context, 772, summaryTop, 386, 138, 28, "#2f6b3e");

    context.fillStyle = "#2f6b3e";
    context.font = '700 28px "Baloo 2", "Mukta", sans-serif';
    context.fillText("Notes", 114, summaryTop + 42);
    context.fillStyle = "#5f665f";
    context.font = '600 22px "Mukta", sans-serif';
    drawWrappedText(
      context,
      order.notes || "This is a computer-generated receipt for order verification and payment reference.",
      114,
      summaryTop + 82,
      580,
      26,
      2
    );

    context.fillStyle = "#eef6eb";
    context.font = '700 24px "Baloo 2", "Mukta", sans-serif';
    context.fillText("Total Amount", 804, summaryTop + 48);
    context.font = '700 48px "Baloo 2", "Mukta", sans-serif';
    context.fillText(formatCurrency(order.totalAmount), 804, summaryTop + 108);
    context.font = '600 18px "Mukta", sans-serif';
    context.fillText(order.paymentMethod + " | " + order.paymentStatus, 804, summaryTop + 130);

    const contactTop = summaryTop + 164;
    drawRoundedRect(context, 82, contactTop, 1076, 146, 28, "#ffffff");
    strokeRoundedRect(context, 82, contactTop, 1076, 146, 28, "rgba(47, 107, 62, 0.12)", 2);
    context.fillStyle = "#2f6b3e";
    context.font = '700 28px "Baloo 2", "Mukta", sans-serif';
    context.fillText("Support & Verification", 114, contactTop + 44);
    context.fillStyle = "#5f665f";
    context.font = '600 20px "Mukta", sans-serif';
    context.fillText(settings.contacts[0].name + " - " + settings.contacts[0].phone, 114, contactTop + 86);
    context.fillText(settings.contacts[1].name + " - " + settings.contacts[1].phone, 114, contactTop + 114);
    context.fillText(settings.email, 114, contactTop + 142);
    context.textAlign = "right";
    context.fillText("Generated on " + formatDate(new Date().toISOString(), { day: "numeric", month: "long", year: "numeric" }), 1126, contactTop + 86);
    context.fillText("Thank you for trusting our quality.", 1126, contactTop + 114);
    context.textAlign = "left";

    const signatureTop = contactTop + 178;
    drawRoundedRect(context, 82, signatureTop, 1076, 156, 28, "#f7faf5");
    strokeRoundedRect(context, 82, signatureTop, 1076, 156, 28, "rgba(47, 107, 62, 0.12)", 2);
    context.fillStyle = "#2f6b3e";
    context.font = '700 28px "Baloo 2", "Mukta", sans-serif';
    context.fillText("Signature", 114, signatureTop + 44);
    context.fillStyle = "#6a726a";
    context.font = '600 20px "Mukta", sans-serif';
    context.fillText("Please sign below if a physical acknowledgement is needed.", 114, signatureTop + 76);

    context.strokeStyle = "rgba(36, 49, 38, 0.4)";
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(134, signatureTop + 118);
    context.lineTo(474, signatureTop + 118);
    context.moveTo(766, signatureTop + 118);
    context.lineTo(1106, signatureTop + 118);
    context.stroke();

    context.fillStyle = "#1f2f23";
    context.font = '700 20px "Mukta", sans-serif';
    context.fillText("Customer Signature", 134, signatureTop + 146);
    context.textAlign = "right";
    context.fillText("Authorized Signature", 1106, signatureTop + 146);
    context.textAlign = "left";

    return canvas;
  }

  async function downloadReceiptPdf(orderInput) {
    const order = typeof orderInput === "string" ? getOrderById(orderInput) : orderInput;
    const canvas = await buildReceiptCanvas(order);
    const imageBytes = toBase64Bytes(canvas.toDataURL("image/jpeg", 0.92));
    const pdfBytes = buildPdfFromImage(imageBytes, canvas.width, canvas.height);
    downloadBlob(new Blob([pdfBytes], { type: "application/pdf" }), order.receiptId + ".pdf");
    return order;
  }

  window.JayBNStore = {
    init: init,
    categories: CATEGORY_ORDER,
    categoryImages: CATEGORY_IMAGES,
    formatCurrency: formatCurrency,
    formatDate: formatDate,
    getSettings: getSettings,
    updateSettings: updateSettings,
    getProducts: getProducts,
    getProductById: getProductById,
    addProduct: addProduct,
    updateProduct: updateProduct,
    deleteProduct: deleteProduct,
    searchProducts: searchProducts,
    getCart: getCart,
    getCartDetailed: getCartDetailed,
    addToCart: addToCart,
    updateCartItem: updateCartItem,
    removeCartItem: removeCartItem,
    clearCart: clearCart,
    getUsers: getUsers,
    registerFarmer: registerFarmer,
    loginFarmer: loginFarmer,
    logoutFarmer: logoutFarmer,
    getCurrentFarmer: getCurrentFarmer,
    updateFarmerProfile: updateFarmerProfile,
    getCurrentAdmin: getCurrentAdmin,
    loginAdmin: loginAdmin,
    logoutAdmin: logoutAdmin,
    getOrders: getOrders,
    getOrderById: getOrderById,
    getOrdersByUser: getOrdersByUser,
    placeOrder: placeOrder,
    updateOrderStatus: updateOrderStatus,
    getSalesRecords: getSalesRecords,
    addManualSale: addManualSale,
    getSalesSummary: getSalesSummary,
    exportSalesCsv: exportSalesCsv,
    getQueries: getQueries,
    addQuery: addQuery,
    updateQueryStatus: updateQueryStatus,
    getCustomers: getCustomers,
    getOverviewMetrics: getOverviewMetrics,
    downloadReceiptPdf: downloadReceiptPdf,
    buildReceiptCanvas: buildReceiptCanvas
  };
})();
