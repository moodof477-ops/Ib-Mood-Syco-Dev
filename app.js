// IB Digital Cheap — Core Engine (3D Canvas, Store, Cart, WhatsApp, AI Bot, SEO Tools, Spin Wheel, Audio SFX)

// ================= WEB AUDIO SFX ENGINE =================
let soundEnabled = true;
const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;

function playTone(freq = 520, duration = 0.08, type = "sine", vol = 0.08) {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) audioCtx = new AudioCtx();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(vol, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (e) {}
}

function toggleSound() {
  soundEnabled = !soundEnabled;
  const btn = document.getElementById("soundToggleBtn");
  btn.innerHTML = soundEnabled
    ? '<i class="fa-solid fa-volume-high"></i> SFX'
    : '<i class="fa-solid fa-volume-xmark"></i> Mute';
  if (soundEnabled) playTone(660, 0.1, "triangle");
}

// ================= THEME SWITCHER =================
const themes = ["", "theme-cyan", "theme-gold"];
let themeIdx = 0;
function cycleTheme() {
  themeIdx = (themeIdx + 1) % themes.length;
  document.body.className = themes[themeIdx];
  playTone(720, 0.1, "sine");
}

// ================= THREE.JS 3D BACKGROUND =================
function init3DBackground() {
  const canvas = document.getElementById("bg-canvas");
  if (!window.THREE || !canvas) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 32;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Neon Wireframe Torus Knot
  const knotGeo = new THREE.TorusKnotGeometry(9, 2.2, 110, 16);
  const knotMat = new THREE.MeshBasicMaterial({
    color: 0xff1e42,
    wireframe: true,
    transparent: true,
    opacity: 0.22
  });
  const knot = new THREE.Mesh(knotGeo, knotMat);
  knot.position.set(11, 2, -6);
  scene.add(knot);

  // Floating Cyber Particles
  const pCount = 900;
  const pGeo = new THREE.BufferGeometry();
  const positions = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 110;
  }
  pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const pMat = new THREE.PointsMaterial({
    color: 0x00e5ff,
    size: 0.28,
    transparent: true,
    opacity: 0.75
  });
  const particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);

  let mouseX = 0, mouseY = 0;
  window.addEventListener("mousemove", (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  function animate() {
    requestAnimationFrame(animate);
    knot.rotation.x += 0.004;
    knot.rotation.y += 0.007;
    particles.rotation.y += 0.0012;
    particles.rotation.x += 0.0005;
    camera.position.x += (mouseX * 4 - camera.position.x) * 0.04;
    camera.position.y += (-mouseY * 3 - camera.position.y) * 0.04;
    camera.lookAt(scene.position);
    renderer.render(scene, camera);
  }
  animate();
}

// ================= WHATSAPP LINK GENERATOR =================
function buildWhatsAppBuyLink(itemName, duration, price) {
  const text = `Assalam-o-Alaikum IB Digital Cheap!%0A%0AMujhe yeh product chahiye:%0A• *Product:* ${encodeURIComponent(itemName)}%0A• *Plan:* ${encodeURIComponent(duration)}%0A• *Price:* PKR ${price}%0A%0APlease payment & activation details send kar dein.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

// ================= RENDER STORE & AGENCY =================
let activeCategory = "all";
let searchQuery = "";
let sortMode = "default";

function renderProducts() {
  const grid = document.getElementById("productGrid");
  let list = PRODUCTS.filter((p) => {
    const matchCat = activeCategory === "all" || p.category === activeCategory;
    const matchSearch =
      p.name.toLowerCase().includes(searchQuery) ||
      p.desc.toLowerCase().includes(searchQuery) ||
      p.category.toLowerCase().includes(searchQuery);
    return matchCat && matchSearch;
  });

  if (sortMode === "low") list.sort((a, b) => a.price - b.price);
  if (sortMode === "high") list.sort((a, b) => b.price - a.price);

  document.getElementById("productCountLabel").textContent = `${list.length} Products Available`;

  if (list.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--muted);">No matching product found. Ask our AI Bot or WhatsApp us directly for custom orders!</div>`;
    return;
  }

  grid.innerHTML = list
    .map((p) => {
      const waLink = buildWhatsAppBuyLink(p.name, p.duration, p.price);
      return `
      <div class="product-card">
        <div>
          <div class="card-top">
            <div class="prod-icon"><i class="fa-solid ${p.icon}"></i></div>
            <span class="prod-badge">${p.badge}</span>
          </div>
          <h3 class="prod-title">${p.name}</h3>
          <div class="prod-meta">
            <span><i class="fa-regular fa-clock"></i> ${p.duration}</span>
            <span>• ${p.warranty}</span>
          </div>
          <p class="prod-desc" style="margin-top:8px;">${p.desc}</p>
        </div>

        <div>
          <div class="price-row">
            <span class="price-now">PKR ${p.price}</span>
            <span class="price-old">PKR ${p.oldPrice}</span>
          </div>
          <div class="card-actions" style="margin-top:12px;">
            <button class="btn-cart" onclick="addToCart('${p.id}')">
              <i class="fa-solid fa-cart-plus"></i> Add to Cart
            </button>
            <a class="btn-buy" href="${waLink}" target="_blank" onclick="playTone(880, 0.12, 'triangle')">
              <i class="fa-brands fa-whatsapp"></i> Buy This Product
            </a>
          </div>
        </div>
      </div>`;
    })
    .join("");
}

function renderAgency() {
  const grid = document.getElementById("agencyGrid");
  grid.innerHTML = AGENCY_SERVICES.map((s) => {
    const waLink = buildWhatsAppBuyLink(s.name, s.duration, s.price);
    return `
    <div class="product-card">
      <div>
        <div class="card-top">
          <div class="prod-icon"><i class="fa-solid ${s.icon}"></i></div>
          <span class="prod-badge">${s.badge}</span>
        </div>
        <h3 class="prod-title">${s.name}</h3>
        <div class="prod-meta"><span><i class="fa-solid fa-bolt"></i> ${s.duration}</span></div>
        <p class="prod-desc" style="margin-top:8px;">${s.desc}</p>
      </div>
      <div>
        <div class="price-row">
          <span class="price-now">PKR ${s.price}</span>
          <span class="price-old">PKR ${s.oldPrice}</span>
        </div>
        <div class="card-actions" style="margin-top:12px;">
          <button class="btn-cart" onclick="addAgencyToCart('${s.id}')">
            <i class="fa-solid fa-cart-plus"></i> Add to Cart
          </button>
          <a class="btn-buy" href="${waLink}" target="_blank" onclick="playTone(880, 0.12, 'triangle')">
            <i class="fa-brands fa-whatsapp"></i> Buy This Product
          </a>
        </div>
      </div>
    </div>`;
  }).join("");
}

// ================= WORKING CART SYSTEM =================
let cart = JSON.parse(localStorage.getItem("ib_digital_cart") || "[]");
let discountPercent = 0;

function saveCart() {
  localStorage.setItem("ib_digital_cart", JSON.stringify(cart));
  updateCartUI();
}

function addToCart(id) {
  const prod = PRODUCTS.find((p) => p.id === id);
  if (!prod) return;
  const existing = cart.find((c) => c.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ id: prod.id, name: prod.name, duration: prod.duration, price: prod.price, qty: 1 });
  playTone(620, 0.09, "triangle");
  saveCart();
  showQuickNotice(`Added "${prod.name}" to Cart!`);
}

function addAgencyToCart(id) {
  const srv = AGENCY_SERVICES.find((s) => s.id === id);
  if (!srv) return;
  const existing = cart.find((c) => c.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ id: srv.id, name: srv.name, duration: srv.duration, price: srv.price, qty: 1 });
  playTone(620, 0.09, "triangle");
  saveCart();
  showQuickNotice(`Added "${srv.name}" to Cart!`);
}

function changeQty(id, delta) {
  const item = cart.find((c) => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter((c) => c.id !== id);
  playTone(460, 0.06, "sine");
  saveCart();
}

function clearCart() {
  cart = [];
  discountPercent = 0;
  saveCart();
}

function applyCoupon() {
  const code = document.getElementById("couponInput").value.trim().toUpperCase();
  const msg = document.getElementById("couponMsg");
  if (code === "IB10" || code === "IBCHEAP") {
    discountPercent = 10;
    msg.style.color = "var(--green)";
    msg.textContent = "10% Discount Applied!";
    playTone(900, 0.14, "triangle");
  } else if (code === "SYCO15") {
    discountPercent = 15;
    msg.style.color = "var(--green)";
    msg.textContent = "15% VIP Discount Applied!";
    playTone(960, 0.14, "triangle");
  } else {
    discountPercent = 0;
    msg.style.color = "var(--accent)";
    msg.textContent = "Invalid code! Try IB10 or spin the Lucky Wheel.";
  }
  updateCartUI();
}

function updateCartUI() {
  const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
  const subTotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const discountAmt = Math.round((subTotal * discountPercent) / 100);
  const finalTotal = subTotal - discountAmt;

  document.getElementById("bottomCartCount").textContent = totalQty;
  document.getElementById("bottomCartTotal").textContent = `PKR ${finalTotal}`;
  document.getElementById("drawerTotal").textContent = `PKR ${finalTotal}`;
  document.getElementById("navCartCount").textContent = totalQty;

  const container = document.getElementById("drawerItems");
  if (cart.length === 0) {
    container.innerHTML = `<div style="text-align:center;color:var(--muted);padding:40px 10px;">Your cart is empty.<br>Click <b>Add to Cart</b> on any product!</div>`;
    return;
  }

  container.innerHTML = cart
    .map(
      (item) => `
    <div class="cart-item">
      <div>
        <div style="font-weight:700;font-size:0.9rem;">${item.name}</div>
        <div style="font-size:0.76rem;color:var(--muted);">${item.duration} • PKR ${item.price}</div>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" onclick="changeQty('${item.id}', -1)">-</button>
        <span style="min-width:18px;text-align:center;font-weight:700;">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty('${item.id}', 1)">+</button>
      </div>
    </div>`
    )
    .join("");
}

function toggleCartDrawer() {
  document.getElementById("cartDrawer").classList.toggle("open");
  playTone(540, 0.08, "sine");
}

function checkoutCartWhatsApp() {
  if (cart.length === 0) {
    alert("Pehle cart mein koi product add karein!");
    return;
  }
  const subTotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const discountAmt = Math.round((subTotal * discountPercent) / 100);
  const finalTotal = subTotal - discountAmt;

  let lines = "Assalam-o-Alaikum IB Digital Cheap!%0A%0AMera Cart Order:%0A";
  cart.forEach((item, idx) => {
    lines += `${idx + 1}. ${encodeURIComponent(item.name)} (${encodeURIComponent(item.duration)}) x${item.qty} = PKR ${item.price * item.qty}%0A`;
  });
  if (discountPercent > 0) {
    lines += `%0ADiscount (${discountPercent}%): -PKR ${discountAmt}`;
  }
  lines += `%0A*Total Payable: PKR ${finalTotal}*%0A%0APlease payment details send kar dein.`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${lines}`, "_blank");
}

// ================= FLOATING AI SUPPORT BOT =================
function toggleAIBot() {
  document.getElementById("aiChatWindow").classList.toggle("open");
  playTone(680, 0.09, "triangle");
}

function appendChatMessage(html, isUser = false) {
  const body = document.getElementById("aiChatBody");
  const div = document.createElement("div");
  div.className = isUser ? "user-msg" : "bot-msg";
  div.innerHTML = html;
  body.appendChild(div);
  body.scrollTop = body.scrollHeight;
}

function handleBotQuery(customText = null) {
  const input = document.getElementById("aiChatInput");
  const raw = (customText || input.value).trim();
  if (!raw) return;
  if (!customText) input.value = "";

  appendChatMessage(raw, true);
  playTone(500, 0.06, "sine");

  const q = raw.toLowerCase();
  setTimeout(() => {
    let reply = "";

    // Search live products first
    const matched = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (q.length > 2 && p.category.toLowerCase().includes(q))
    );

    if (q.includes("channel") || q.includes("group")) {
      reply = `Hamara official WhatsApp Channel join karein daily cheap deals ke liye:<br><a href="${WHATSAPP_CHANNEL}" target="_blank" style="color:#25d366;font-weight:800;">👉 Join WhatsApp Channel</a>`;
    } else if (q.includes("complaint") || q.includes("issue") || q.includes("problem") || q.includes("support") || q.includes("number")) {
      reply = `Kisi bhi complaint ya support ke liye seedha hamare WhatsApp <b>+92 315 6373430</b> par rabta karein:<br><a href="https://wa.me/${WHATSAPP_NUMBER}?text=Assalam-o-Alaikum%20IB%20Digital%20Cheap%2C%20mujhe%20support%2Fcomplaint%20ke%20liye%20baat%20karni%20hai." target="_blank" style="color:#25d366;font-weight:800;">👉 Chat on WhatsApp</a>`;
    } else if (q.includes("how") || q.includes("kaise") || q.includes("order") || q.includes("buy")) {
      reply = `Order karna bohot aasan hai:<br>1) Kisi bhi product par <b>Buy This Product</b> dabayein (direct WhatsApp khul jayega).<br>2) Ya <b>Add to Cart</b> kar ke multiple items aik sath order karein.<br>3) JazzCash / Easypaisa se pay karein aur 5-15 min mein delivery lein!`;
    } else if (q.includes("warranty") || q.includes("guarantee")) {
      reply = `Ji bilkul! Tamam verified subscriptions par full <b>Replacement Warranty</b> milti hai. Agar koi issue aaye to +923156373430 par message karein.`;
    } else if (q.includes("coupon") || q.includes("discount") || q.includes("free")) {
      reply = `Cart mein promo code <b>IB10</b> use karein 10% off ke liye, ya neeche <b>Lucky Spin Wheel</b> ghumayein!`;
    } else if (matched.length > 0) {
      const top = matched.slice(0, 3);
      reply = `Yeh rahay best cheap rates:<br>` + top.map((p) => {
        const link = buildWhatsAppBuyLink(p.name, p.duration, p.price);
        return `• <b>${p.name}</b> (${p.duration}): <span style="color:#00e676;font-weight:800;">PKR ${p.price}</span> <a href="${link}" target="_blank" style="color:#00e5ff;">[Buy]</a>`;
      }).join("<br>");
    } else {
      reply = `Main <b>IB AI Assistant</b> hoon! Aap mujhse kisi bhi app ka rate pooch sakte hain (jaise <i>CapCut, ChatGPT, Gemini, Netflix, PUBG UC, Free Fire, Canva</i>) ya direct WhatsApp par order kar sakte hain:<br><a href="https://wa.me/${WHATSAPP_NUMBER}?text=Assalam-o-Alaikum%20IB%20Digital%20Cheap!" target="_blank" style="color:#25d366;font-weight:800;">👉 Direct WhatsApp (+923156373430)</a>`;
    }

    appendChatMessage(reply, false);
    playTone(760, 0.08, "triangle");
  }, 350);
}

// ================= YOUTUBE SHORTS & REELS SEO HUB =================
function generateSEO() {
  const topic = document.getElementById("seoTopic").value.trim() || "AI Tools 2026";
  const titles = [
    `🔥 ${topic} That Feels ILLEGAL to Know! (2026)`,
    `Stop Doing ${topic} Wrong — Try This 10-Second Hack! 🚀`,
    `Top 3 Cheap Secrets for ${topic} Nobody Tells You 😱`
  ];
  const hashtags = `#${topic.replace(/\s+/g, "")} #Shorts #Reels #Viral2026 #TechPK #IBDigitalCheap #TrendingNow #CreatorTips`;
  const tags = `${topic}, ${topic} tutorial, ${topic} pakistan, viral shorts, trending reels, cheap digital tools, ${topic} 2026`;

  document.getElementById("seoOutput").textContent =
    `📌 VIRAL TITLES:\n${titles.join("\n")}\n\n🏷️ HASHTAGS:\n${hashtags}\n\n🔎 SEO TAGS:\n${tags}`;
  playTone(700, 0.08, "triangle");
}

function generateFancyText() {
  const text = document.getElementById("fancyInput").value.trim() || "IB DIGITAL CHEAP";
  const boldMap = (str) =>
    str.replace(/[A-Za-z0-9]/g, (ch) => {
      const code = ch.charCodeAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(0x1d5d4 + (code - 65));
      if (code >= 97 && code <= 122) return String.fromCodePoint(0x1d5ee + (code - 97));
      if (code >= 48 && code <= 57) return String.fromCodePoint(0x1d7ec + (code - 48));
      return ch;
    });

  const out = [
    `⚡ ${boldMap(text)} ⚡`,
    `『🔥 ${text.toUpperCase()} 🔥』`,
    `🦇꙰⃝⚡ ${boldMap(text)} ⚡`,
    `【👑 ${text.split("").join(" ")} 👑】`
  ].join("\n");

  document.getElementById("fancyOutput").textContent = out;
  playTone(740, 0.08, "triangle");
}

function generateAIPrompt() {
  const idea = document.getElementById("promptIdea").value.trim() || "Cyberpunk Gaming Setup";
  const prompt = `SHOT 1 (0-5s): Ultra-detailed 8K 3D cinematic macro zoom into ${idea}, neon red and cyan rim lighting, volumetric fog, Unreal Engine 5 render, dramatic bass drop SFX.\nSHOT 2 (5-10s): Smooth orbit camera sweep revealing glowing glassmorphism HUD interfaces around ${idea}, crisp particles floating, 60fps smooth motion.\nSHOT 3 (10-15s): Dynamic hero freeze-frame with bold kinetic typography flash, high-contrast dark background, hyper-satisfying audio transition.`;
  document.getElementById("promptOutput").textContent = prompt;
  playTone(780, 0.08, "triangle");
}

function copyText(elId) {
  const txt = document.getElementById(elId).textContent;
  navigator.clipboard.writeText(txt).then(() => {
    showQuickNotice("Copied to clipboard!");
    playTone(900, 0.08, "sine");
  });
}

// ================= FUN LUCKY SPIN WHEEL =================
let wheelDeg = 0;
let isSpinning = false;
const wheelPrizes = [
  { label: "10% OFF Code: IB10", code: "IB10" },
  { label: "Better Luck! Try Again 😄", code: null },
  { label: "15% VIP Code: SYCO15 🔥", code: "SYCO15" },
  { label: "Free SEO Title Pack! Check Hub 🎬", code: null },
  { label: "10% OFF Code: IBCHEAP ⚡", code: "IBCHEAP" },
  { label: "VIP Priority Delivery Unlocked 🚀", code: null }
];

function spinLuckyWheel() {
  if (isSpinning) return;
  isSpinning = true;
  playTone(420, 0.12, "sawtooth");
  const extra = 1440 + Math.floor(Math.random() * 360);
  wheelDeg += extra;
  document.getElementById("spinWheel").style.transform = `rotate(${wheelDeg}deg)`;

  setTimeout(() => {
    const prize = wheelPrizes[Math.floor(Math.random() * wheelPrizes.length)];
    document.getElementById("spinResult").innerHTML = `🎉 Result: <b style="color:var(--gold);">${prize.label}</b>`;
    if (prize.code) {
      document.getElementById("couponInput").value = prize.code;
    }
    playTone(980, 0.2, "triangle");
    isSpinning = false;
  }, 4100);
}

// ================= COMPLAINT / CONTACT FORM =================
function sendComplaintWhatsApp(e) {
  e.preventDefault();
  const name = document.getElementById("cName").value.trim();
  const type = document.getElementById("cType").value;
  const msg = document.getElementById("cMsg").value.trim();
  const text = `Assalam-o-Alaikum IB Digital Cheap!%0A%0A*${encodeURIComponent(type)}*%0A• Name: ${encodeURIComponent(name)}%0A• Details: ${encodeURIComponent(msg)}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
}

// ================= LIVE DEMO TOAST & FLASH TIMER =================
const demoBuyers = [
  "Hamza (Lahore) ordered CapCut Pro 1M",
  "Ayesha (Karachi) ordered Canva Pro 1 Year",
  "Zain (Multan) bought PUBG 325 UC",
  "Bilal (Islamabad) ordered ChatGPT Plus",
  "Usman (Sahiwal) bought Netflix 4K UHD",
  "Saad (Faisalabad) ordered Free Fire 310 Diamonds"
];

function showQuickNotice(msg) {
  const toast = document.getElementById("liveToast");
  document.getElementById("liveToastText").textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3200);
}

function startFlashTimer() {
  let seconds = 4 * 3600 + 37 * 60 + 52;
  setInterval(() => {
    seconds = seconds > 0 ? seconds - 1 : 4 * 3600;
    const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
    const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    document.getElementById("flashTimer").textContent = `${h}:${m}:${s}`;
  }, 1000);
}

// ================= INIT =================
window.addEventListener("DOMContentLoaded", () => {
  init3DBackground();
  renderProducts();
  renderAgency();
  updateCartUI();
  startFlashTimer();

  // Category filter clicks
  document.querySelectorAll(".cat-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".cat-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.cat;
      playTone(580, 0.06, "sine");
      renderProducts();
    });
  });

  // Live search
  document.getElementById("searchInput").addEventListener("input", (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    renderProducts();
  });

  // Sort select
  document.getElementById("sortSelect").addEventListener("change", (e) => {
    sortMode = e.target.value;
    renderProducts();
  });

  // Periodic live order toast
  setInterval(() => {
    const pick = demoBuyers[Math.floor(Math.random() * demoBuyers.length)];
    showQuickNotice(pick);
  }, 14000);
});
