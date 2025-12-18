const STORAGE_KEYS = {
  theme: "gp_theme",
  session: "gp_session",
  purchases: "gp_purchases",
  reports: "gp_reports",
  impact: "gp_impact",
  posts: "gp_posts",
};

const ROUTES = [
  "home",
  "store",
  "report",
  "impact",
  "resources",
  "partnerships",
  "community",
  "challenges",
  "login",
  "signup",
  "profile",
];

const state = {
  theme: "light",
  session: null,
  selectedCategory: "All",
  selectedResourceTag: "All",
  checkoutProductId: null,
};

const PRODUCTS = [
  {
    id: "prod_eco_pack",
    name: "Eco Startup Pack",
    category: "Bundles",
    price: 499,
    description: "Templates + checklists to launch a sustainability initiative in 7 days.",
    includes: ["Impact plan", "Waste audit sheet", "Pitch deck"],
  },
  {
    id: "prod_waste_audit",
    name: "Waste Audit Toolkit",
    category: "Toolkits",
    price: 299,
    description: "A ready-to-run waste audit workbook with scoring + action plan.",
    includes: ["Audit workbook", "Scorecards", "Action roadmap"],
  },
  {
    id: "prod_brand_kit",
    name: "Green Brand Kit",
    category: "Templates",
    price: 199,
    description: "Modern brand assets for sustainable campaigns and product pages.",
    includes: ["Canva kit", "Email banners", "Social tiles"],
  },
  {
    id: "prod_mini_course",
    name: "Mini Course: Circular Design",
    category: "Courses",
    price: 699,
    description: "Short lessons + assignments to build circular product thinking.",
    includes: ["5 modules", "Assignments", "Certificate"],
  },
  {
    id: "prod_impact_tracker",
    name: "Impact Tracker Spreadsheet",
    category: "Toolkits",
    price: 149,
    description: "Track CO₂, waste diversion, and points with dashboards.",
    includes: ["Sheets version", "Excel version", "Guide"],
  },
  {
    id: "prod_policy_pack",
    name: "Sustainability Policy Pack",
    category: "Templates",
    price: 349,
    description: "Editable policy templates for teams and community groups.",
    includes: ["Policy docs", "Rollout plan", "FAQs"],
  },
];

const RESOURCES = [
  {
    id: "res_plastic",
    title: "Plastic reduction playbook",
    tag: "Guides",
    description: "A practical playbook to cut plastic usage in daily operations.",
    minutes: 10,
  },
  {
    id: "res_waste_sort",
    title: "Waste sorting basics",
    tag: "Basics",
    description: "Simple rules to set up waste streams that people actually follow.",
    minutes: 7,
  },
  {
    id: "res_compost",
    title: "Composting 101",
    tag: "Basics",
    description: "Starter guide to composting at home or in small teams.",
    minutes: 8,
  },
  {
    id: "res_transport",
    title: "Low-carbon commuting",
    tag: "Lifestyle",
    description: "Options and incentives that make commuting greener.",
    minutes: 6,
  },
  {
    id: "res_events",
    title: "Zero-waste events checklist",
    tag: "Checklists",
    description: "Run community events with less waste and better procurement.",
    minutes: 12,
  },
  {
    id: "res_business",
    title: "Small business sustainability",
    tag: "Guides",
    description: "A framework to prioritize actions with measurable outcomes.",
    minutes: 15,
  },
  {
    id: "res_water",
    title: "Water-saving quick wins",
    tag: "Lifestyle",
    description: "Quick improvements that reduce water use without friction.",
    minutes: 5,
  },
  {
    id: "res_audit",
    title: "How to run a waste audit",
    tag: "Guides",
    description: "Step-by-step guide to measure waste and plan improvements.",
    minutes: 11,
  },
];

const PARTNERSHIP_CARDS = [
  {
    title: "For municipalities",
    body: "Run public challenges and collect anonymized impact metrics for reporting.",
    icon: "apartment",
  },
  {
    title: "For brands",
    body: "Offer sustainability toolkits as digital perks for your customers.",
    icon: "storefront",
  },
  {
    title: "For schools",
    body: "Curriculum-aligned resources and student engagement programs.",
    icon: "school",
  },
];

const CHALLENGES = [
  {
    title: "7-day plastic-free",
    body: "Reduce single-use plastic for a week. Track swaps and earn points.",
    points: 100,
    icon: "recycling",
  },
  {
    title: "Compost starter",
    body: "Compost one organic waste stream at home or work.",
    points: 80,
    icon: "yard",
  },
  {
    title: "Public transport week",
    body: "Use public transport or carpool for 5+ trips.",
    points: 120,
    icon: "train",
  },
  {
    title: "Community clean-up",
    body: "Join or host a local clean-up and submit a report.",
    points: 150,
    icon: "cleaning_services",
  },
];

function $(id) {
  return document.getElementById(id);
}

function formatMoneyINR(amount) {
  try {
    return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(amount);
  } catch {
    return `₹${amount}`;
  }
}

function loadJSON(key, fallback) {
  const raw = localStorage.getItem(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function setTheme(theme) {
  state.theme = theme;
  document.documentElement.dataset.theme = theme;
  saveJSON(STORAGE_KEYS.theme, theme);
  const icon = $("icon-theme");
  if (icon) icon.textContent = theme === "dark" ? "light_mode" : "dark_mode";
}

function toggleTheme() {
  setTheme(state.theme === "dark" ? "light" : "dark");
  toast(`Switched to ${state.theme === "dark" ? "dark" : "light"} mode`, "Appearance");
}

function getSession() {
  return loadJSON(STORAGE_KEYS.session, null);
}

function setSession(session) {
  state.session = session;
  if (session) saveJSON(STORAGE_KEYS.session, session);
  else localStorage.removeItem(STORAGE_KEYS.session);
  syncAuthUI();
}

function isAuthed() {
  return Boolean(state.session && state.session.email);
}

function syncAuthUI() {
  const showWhenAuthed = ["link-profile", "drawer-profile", "drawer-logout"];
  const hideWhenAuthed = ["link-login", "link-signup", "drawer-login", "drawer-signup"];

  showWhenAuthed.forEach((id) => {
    const el = $(id);
    if (!el) return;
    el.classList.toggle("hidden", !isAuthed());
  });

  hideWhenAuthed.forEach((id) => {
    const el = $(id);
    if (!el) return;
    el.classList.toggle("hidden", isAuthed());
  });

  const profileName = $("profile-name");
  const profileEmail = $("profile-email");
  if (profileName) profileName.textContent = state.session?.name || "—";
  if (profileEmail) profileEmail.textContent = state.session?.email || "—";

  syncPurchasesUI();
}

function openDrawer() {
  const drawer = $("drawer");
  if (!drawer) return;
  drawer.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
}

function closeDrawer() {
  const drawer = $("drawer");
  if (!drawer) return;
  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
}

function openModal() {
  const modal = $("modal");
  if (!modal) return;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  const modal = $("modal");
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  state.checkoutProductId = null;
}

function toast(message, title = "Saved") {
  const stack = $("toast-stack");
  if (!stack) return;

  const el = document.createElement("div");
  el.className = "toast";
  el.innerHTML = `
    <div>
      <div class="toast-title">${escapeHTML(title)}</div>
      <div class="toast-body">${escapeHTML(message)}</div>
    </div>
    <button class="icon-button" type="button" aria-label="Dismiss">
      <span class="material-symbols-outlined">close</span>
    </button>
  `;

  const btn = el.querySelector("button");
  btn.addEventListener("click", () => el.remove());

  stack.appendChild(el);
  setTimeout(() => {
    if (el.isConnected) el.remove();
  }, 3200);
}

function escapeHTML(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getCurrentRoute() {
  const hash = window.location.hash || "#/home";
  const clean = hash.replace(/^#\//, "");
  const route = clean.split("?")[0].trim();
  if (!route) return "home";
  return ROUTES.includes(route) ? route : "notfound";
}

function navigate(route) {
  window.location.hash = `#/${route}`;
}

function setActiveScreen(route) {
  const screens = document.querySelectorAll(".screen");
  screens.forEach((screen) => {
    const isTarget = screen.dataset.route === route;
    screen.classList.toggle("is-active", isTarget);
    screen.setAttribute("aria-hidden", isTarget ? "false" : "true");
  });

  // Bottom nav active state
  const tabs = document.querySelectorAll(".bottom-tab");
  tabs.forEach((tab) => {
    const isActive = tab.dataset.tab === route;
    tab.classList.toggle("is-active", isActive);
  });

  // Desktop nav active state
  const links = document.querySelectorAll("[data-nav]");
  links.forEach((lnk) => {
    const isActive = lnk.dataset.nav === route;
    lnk.style.color = isActive ? "var(--text)" : "";
    lnk.style.background = isActive ? "color-mix(in srgb, var(--surface-2) 70%, transparent)" : "";
  });

  // Auth gating
  if (route === "profile" && !isAuthed()) {
    toast("Please log in to view your profile.", "Authentication");
    navigate("login");
    return;
  }

  // Keep mobile screens scrollable
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Featured products removed

function renderStore() {
  const chipWrap = $("store-chips");
  const grid = $("store-products");
  if (!chipWrap || !grid) return;

  const categories = ["All", ...new Set(PRODUCTS.map((p) => p.category))];

  chipWrap.innerHTML = "";
  categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip" + (cat === state.selectedCategory ? " is-active" : "");
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      state.selectedCategory = cat;
      renderStore();
    });
    chipWrap.appendChild(btn);
  });

  const items = PRODUCTS.filter((p) => state.selectedCategory === "All" || p.category === state.selectedCategory);
  grid.innerHTML = "";
  items.forEach((p) => grid.appendChild(productCard(p)));
}

function productCard(product) {
  const card = document.createElement("div");
  card.className = "card product-card";

  const meta = product.includes.map((x) => `<div class="resource-tag"><span class="material-symbols-outlined">check</span>${escapeHTML(x)}</div>`).join("");

  card.innerHTML = `
    <div class="product-top">
      <div>
        <div class="product-name">${escapeHTML(product.name)}</div>
        <div class="product-meta">${escapeHTML(product.description)}</div>
      </div>
      <div class="price">${formatMoneyINR(product.price)}</div>
    </div>

    <div class="stack" style="gap:8px">${meta}</div>

    <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:6px">
      <button class="primary-button" type="button" data-buy="${product.id}">Buy</button>
      <button class="ghost-button" type="button" data-preview="${product.id}">Preview</button>
    </div>
  `;

  card.querySelector("[data-buy]").addEventListener("click", () => {
    state.checkoutProductId = product.id;
    const checkout = $("checkout-item");
    if (checkout) checkout.textContent = `${product.name} — ${formatMoneyINR(product.price)}`;
    openModal();
  });

  card.querySelector("[data-preview]").addEventListener("click", () => {
    toast("Preview opened (demo)", product.name);
  });

  return card;
}

function renderResources() {
  const chipWrap = $("resource-chips");
  const list = $("resource-list");
  if (!chipWrap || !list) return;

  const tags = ["All", ...new Set(RESOURCES.map((r) => r.tag))];
  chipWrap.innerHTML = "";
  tags.forEach((tag) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip" + (tag === state.selectedResourceTag ? " is-active" : "");
    btn.textContent = tag;
    btn.addEventListener("click", () => {
      state.selectedResourceTag = tag;
      renderResources();
    });
    chipWrap.appendChild(btn);
  });

  const items = RESOURCES.filter((r) => state.selectedResourceTag === "All" || r.tag === state.selectedResourceTag);
  list.innerHTML = "";
  items.forEach((r) => {
    const card = document.createElement("div");
    card.className = "card resource-card";
    card.innerHTML = `
      <div class="resource-title">${escapeHTML(r.title)}</div>
      <div class="resource-tag"><span class="material-symbols-outlined">schedule</span>${r.minutes} min · ${escapeHTML(r.tag)}</div>
      <div class="product-meta">${escapeHTML(r.description)}</div>
      <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:6px">
        <button class="tonal-button" type="button" data-read="${r.id}">Open</button>
        <button class="ghost-button" type="button" data-save="${r.id}">Save</button>
      </div>
    `;

    card.querySelector("[data-read]").addEventListener("click", () => toast("Opened resource (demo)", r.title));
    card.querySelector("[data-save]").addEventListener("click", () => toast("Saved to your library (demo)", r.title));

    list.appendChild(card);
  });
}

function renderPartnerships() {
  const wrap = $("partnership-cards");
  if (!wrap) return;

  wrap.innerHTML = "";
  PARTNERSHIP_CARDS.forEach((p) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div style="display:flex; align-items:flex-start; gap:12px">
        <div class="icon-button" style="background: color-mix(in srgb, var(--primary) 14%, transparent)">
          <span class="material-symbols-outlined">${escapeHTML(p.icon)}</span>
        </div>
        <div>
          <div style="font-weight:900">${escapeHTML(p.title)}</div>
          <div class="product-meta" style="margin-top:6px">${escapeHTML(p.body)}</div>
        </div>
      </div>
    `;
    wrap.appendChild(card);
  });
}

function renderChallenges() {
  const wrap = $("challenge-list");
  if (!wrap) return;

  wrap.innerHTML = "";
  CHALLENGES.forEach((c) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div style="display:flex; align-items:flex-start; gap:12px">
        <div class="icon-button" style="background: color-mix(in srgb, var(--secondary) 14%, transparent)">
          <span class="material-symbols-outlined">${escapeHTML(c.icon)}</span>
        </div>
        <div style="flex:1">
          <div style="display:flex; align-items:baseline; justify-content:space-between; gap:12px">
            <div style="font-weight:900">${escapeHTML(c.title)}</div>
            <div style="font-weight:900; color: var(--muted)">+${c.points} pts</div>
          </div>
          <div class="product-meta" style="margin-top:6px">${escapeHTML(c.body)}</div>
          <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:10px">
            <button class="primary-button" type="button" data-join="${escapeHTML(c.title)}">Join</button>
            <button class="ghost-button" type="button" data-share="${escapeHTML(c.title)}">Share</button>
          </div>
        </div>
      </div>
    `;

    card.querySelector("[data-join]").addEventListener("click", () => {
      addImpactPoints(c.points);
      toast(`Joined: ${c.title}`, "Challenge");
    });

    card.querySelector("[data-share]").addEventListener("click", () => toast("Share link copied (demo)", c.title));

    wrap.appendChild(card);
  });
}

function getReports() {
  return loadJSON(STORAGE_KEYS.reports, []);
}

function saveReports(reports) {
  saveJSON(STORAGE_KEYS.reports, reports);
}

function renderReports() {
  const wrap = $("report-history");
  if (!wrap) return;

  const reports = getReports();
  wrap.innerHTML = "";

  if (reports.length === 0) {
    const empty = document.createElement("div");
    empty.className = "card";
    empty.textContent = "No reports yet. Submit your first one above.";
    wrap.appendChild(empty);
    return;
  }

  reports.slice().reverse().slice(0, 10).forEach((r) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div style="display:flex; justify-content:space-between; gap:12px">
        <div>
          <div style="font-weight:900">${escapeHTML(r.type)}</div>
          <div class="product-meta" style="margin-top:4px">${escapeHTML(r.location || "—")}</div>
        </div>
        <div style="text-align:right">
          <div style="font-weight:900">${Number(r.amount).toFixed(1)} kg</div>
          <div class="product-meta" style="margin-top:4px">${new Date(r.ts).toLocaleString()}</div>
        </div>
      </div>
    `;
    wrap.appendChild(card);
  });
}

function getImpact() {
  return loadJSON(STORAGE_KEYS.impact, { wasteKg: 0, co2Kg: 0, points: 0, timeline: [] });
}

function saveImpact(impact) {
  saveJSON(STORAGE_KEYS.impact, impact);
}

function computeCO2FromWaste(type, kg) {
  const factors = {
    Plastic: 2.8,
    Paper: 1.1,
    Glass: 0.9,
    Metal: 3.2,
    Organic: 0.5,
    "E-waste": 4.0,
  };
  const f = factors[type] ?? 1.2;
  return kg * f;
}

function addImpactPoints(points) {
  const impact = getImpact();
  impact.points += points;
  impact.timeline.push({ ts: Date.now(), label: `+${points} points`, points });
  saveImpact(impact);
  renderImpact();
  renderHomeMetrics();
  syncAuthUI();
}

function renderImpact() {
  const impact = getImpact();

  const totalWaste = $("impact-total-waste");
  const totalCo2 = $("impact-total-co2");
  const totalPoints = $("impact-total-points");
  if (totalWaste) totalWaste.textContent = `${impact.wasteKg.toFixed(1)} kg`;
  if (totalCo2) totalCo2.textContent = `${impact.co2Kg.toFixed(1)} kg`;
  if (totalPoints) totalPoints.textContent = `${impact.points}`;

  const timeline = $("impact-timeline");
  if (!timeline) return;
  timeline.innerHTML = "";

  if (impact.timeline.length === 0) {
    const empty = document.createElement("div");
    empty.className = "card";
    empty.textContent = "No activities yet. Add one above.";
    timeline.appendChild(empty);
    return;
  }

  impact.timeline
    .slice()
    .reverse()
    .slice(0, 12)
    .forEach((item) => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <div style="display:flex; justify-content:space-between; gap:12px">
          <div style="font-weight:900">${escapeHTML(item.label)}</div>
          <div class="product-meta">${new Date(item.ts).toLocaleString()}</div>
        </div>
      `;
      timeline.appendChild(card);
    });
}

function renderHomeMetrics() {
  const reports = getReports();
  const impact = getImpact();

  const waste = reports.reduce((sum, r) => sum + Number(r.amount || 0), 0);

  const mw = $("metric-waste");
  const mc = $("metric-co2");
  const mp = $("metric-points");
  if (mw) mw.textContent = `${waste.toFixed(1)} kg`;
  if (mc) mc.textContent = `${impact.co2Kg.toFixed(1)} kg`;
  if (mp) mp.textContent = `${impact.points}`;

  const pw = $("profile-waste");
  const pc = $("profile-co2");
  const pp = $("profile-points");
  if (pw) pw.textContent = `${waste.toFixed(1)} kg`;
  if (pc) pc.textContent = `${impact.co2Kg.toFixed(1)} kg`;
  if (pp) pp.textContent = `${impact.points}`;
}

function getPosts() {
  return loadJSON(STORAGE_KEYS.posts, []);
}

function savePosts(posts) {
  saveJSON(STORAGE_KEYS.posts, posts);
}

function renderCommunity() {
  const feed = $("community-feed");
  if (!feed) return;

  const posts = getPosts();
  feed.innerHTML = "";

  if (posts.length === 0) {
    const empty = document.createElement("div");
    empty.className = "card";
    empty.textContent = "No posts yet. Start the conversation above.";
    feed.appendChild(empty);
    return;
  }

  posts
    .slice()
    .reverse()
    .slice(0, 12)
    .forEach((p) => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <div style="display:flex; justify-content:space-between; gap:12px">
          <div style="font-weight:900">${escapeHTML(p.author)}</div>
          <div class="product-meta">${new Date(p.ts).toLocaleString()}</div>
        </div>
        <div class="product-meta" style="margin-top:10px; white-space:pre-wrap">${escapeHTML(p.text)}</div>
      `;
      feed.appendChild(card);
    });
}

function getPurchases() {
  return loadJSON(STORAGE_KEYS.purchases, []);
}

function savePurchases(purchases) {
  saveJSON(STORAGE_KEYS.purchases, purchases);
}

function syncPurchasesUI() {
  const list = $("purchase-list");
  if (!list) return;

  const purchases = getPurchases();
  list.innerHTML = "";

  if (!isAuthed()) {
    const empty = document.createElement("div");
    empty.className = "card";
    empty.textContent = "Log in to see your purchased products.";
    list.appendChild(empty);
    return;
  }

  if (purchases.length === 0) {
    const empty = document.createElement("div");
    empty.className = "card";
    empty.textContent = "No purchases yet. Visit the Store to buy your first product.";
    list.appendChild(empty);
    return;
  }

  purchases.slice().reverse().forEach((p) => {
    const card = document.createElement("div");
    card.className = "card";
    const product = PRODUCTS.find((x) => x.id === p.productId);
    card.innerHTML = `
      <div style="display:flex; justify-content:space-between; gap:12px">
        <div>
          <div style="font-weight:900">${escapeHTML(product?.name || "Product")}</div>
          <div class="product-meta" style="margin-top:4px">Purchased ${new Date(p.ts).toLocaleString()}</div>
        </div>
        <button class="tonal-button" type="button" data-download="${escapeHTML(p.productId)}">Download</button>
      </div>
    `;
    card.querySelector("[data-download]").addEventListener("click", () => toast("Download started (demo)", "Library"));
    list.appendChild(card);
  });
}

function bindForms() {
  const reportForm = $("form-report");
  if (reportForm) {
    reportForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(reportForm);
      const type = String(fd.get("type") || "");
      const amount = Number(fd.get("amount") || 0);
      const location = String(fd.get("location") || "").trim();

      if (!type || !Number.isFinite(amount) || amount <= 0) {
        toast("Please fill in the required fields.", "Validation");
        return;
      }

      const reports = getReports();
      reports.push({ ts: Date.now(), type, amount, location });
      saveReports(reports);

      const impact = getImpact();
      impact.wasteKg += amount;
      const co2 = computeCO2FromWaste(type, amount);
      impact.co2Kg += co2;
      impact.points += Math.max(5, Math.round(amount * 10));
      impact.timeline.push({ ts: Date.now(), label: `Reported ${amount.toFixed(1)} kg ${type}`, points: Math.max(5, Math.round(amount * 10)) });
      saveImpact(impact);

      reportForm.reset();
      renderReports();
      renderImpact();
      renderHomeMetrics();
      syncAuthUI();
      toast("Report submitted.", "Waste reporting");
    });
  }

  const activityForm = $("form-activity");
  if (activityForm) {
    activityForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(activityForm);
      const type = String(fd.get("type") || "");
      const points = Number(fd.get("points") || 0);
      if (!type || !Number.isFinite(points) || points <= 0) {
        toast("Please add a valid activity and points.", "Validation");
        return;
      }

      const impact = getImpact();
      impact.points += points;
      impact.timeline.push({ ts: Date.now(), label: `${type} (+${points})`, points });
      saveImpact(impact);

      activityForm.reset();
      renderImpact();
      renderHomeMetrics();
      syncAuthUI();
      toast("Activity added.", "Impact tracker");
    });
  }

  const loginForm = $("form-login");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(loginForm);
      const email = String(fd.get("email") || "").trim().toLowerCase();
      const password = String(fd.get("password") || "");

      const users = loadJSON("gp_users", []);
      const user = users.find((u) => u.email === email);

      if (!user || user.password !== password) {
        toast("Invalid email or password.", "Log in");
        return;
      }

      setSession({ name: user.name, email: user.email });
      loginForm.reset();
      toast("Welcome back!", "Logged in");
      navigate("profile");
    });
  }

  const signupForm = $("form-signup");
  if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(signupForm);
      const name = String(fd.get("name") || "").trim();
      const email = String(fd.get("email") || "").trim().toLowerCase();
      const password = String(fd.get("password") || "");

      if (!name || !email || password.length < 4) {
        toast("Please fill all fields (password 4+ chars).", "Sign up");
        return;
      }

      const users = loadJSON("gp_users", []);
      if (users.some((u) => u.email === email)) {
        toast("Email already exists. Please log in.", "Sign up");
        navigate("login");
        return;
      }

      users.push({ name, email, password });
      saveJSON("gp_users", users);
      setSession({ name, email });
      signupForm.reset();
      toast("Account created.", "Welcome");
      navigate("profile");
    });
  }

  const partnerForm = $("form-partner");
  if (partnerForm) {
    partnerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      toast("Request sent. We'll reach out soon.", "Partnerships");
      partnerForm.reset();
    });
  }

  const postForm = $("form-post");
  if (postForm) {
    postForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(postForm);
      const text = String(fd.get("text") || "").trim();
      if (!text) {
        toast("Write something first.", "Community");
        return;
      }

      const posts = getPosts();
      posts.push({
        ts: Date.now(),
        text,
        author: state.session?.name || "Guest",
      });
      savePosts(posts);
      postForm.reset();
      renderCommunity();
      toast("Posted.", "Community");
    });
  }

  const logoutBtn = $("btn-logout");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      setSession(null);
      toast("You have been logged out.", "Session");
      navigate("home");
    });
  }

  const drawerLogout = $("drawer-logout");
  if (drawerLogout) {
    drawerLogout.addEventListener("click", () => {
      setSession(null);
      closeDrawer();
      toast("Logged out.", "Session");
      navigate("home");
    });
  }
}

function bindNavigation() {
  const openBtn = $("btn-open-drawer");
  const closeBtn = $("btn-close-drawer");
  const scrim = $("drawer-scrim");

  if (openBtn) openBtn.addEventListener("click", openDrawer);
  if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
  if (scrim) scrim.addEventListener("click", closeDrawer);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDrawer();
      closeModal();
    }
  });

  // Close drawer on navigation
  document.querySelectorAll(".drawer a").forEach((a) => {
    a.addEventListener("click", () => setTimeout(closeDrawer, 0));
  });

  // Theme toggles
  const themeBtn = $("btn-theme");
  const desktopTheme = $("desktop-theme");
  const profileTheme = $("profile-theme");
  if (themeBtn) themeBtn.addEventListener("click", toggleTheme);
  if (desktopTheme) desktopTheme.addEventListener("click", toggleTheme);
  if (profileTheme) profileTheme.addEventListener("click", toggleTheme);

  // Checkout modal and purchase flow removed

  // Profile tabs
  document.querySelectorAll("[data-profile-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.profileTab;
      document.querySelectorAll("[data-profile-tab]").forEach((b) => b.classList.toggle("is-active", b === btn));
      document.querySelectorAll("[data-profile-panel]").forEach((p) => p.classList.toggle("is-active", p.dataset.profilePanel === tab));
    });
  });
}

function handleRouteChange() {
  const route = getCurrentRoute();
  setActiveScreen(route);
}

function init() {
  // Theme
  const savedTheme = loadJSON(STORAGE_KEYS.theme, null);
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  setTheme(savedTheme || (prefersDark ? "dark" : "light"));

  // Session
  state.session = getSession();
  syncAuthUI();

  // Render initial UI
  renderResources();
  renderPartnerships();
  renderChallenges();
  renderReports();
  renderImpact();
  renderCommunity();
  renderHomeMetrics();

  bindNavigation();
  bindForms();

  // Routing
  window.addEventListener("hashchange", handleRouteChange);
  handleRouteChange();
}

document.addEventListener("DOMContentLoaded", init);
