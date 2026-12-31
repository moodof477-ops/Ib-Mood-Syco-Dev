// IB Digital Cheap v3 — Dual Portal & Store Engine

// ================= VIEW / PORTAL ROUTER =================
let threeKnotMat = null;

function openView(viewName) {
  document.querySelectorAll(".view-section").forEach((v) => v.classList.remove("active-view"));
  const target = document.getElementById(viewName);
  if (target) target.classList.add("active-view");

  document.body.classList.remove("mode-portal", "mode-store", "mode-gta");
  if (viewName === "portalView") {
    document.body.classList.add("mode-portal");
  } else if (viewName === "storeView") {
    document.body.classList.add("mode-store");
    try { renderProducts(); renderAgency(); } catch(e) {}
  } else if (viewName === "gtaView") {
    document.body.classList.add("mode-gta");
    if (typeof startGtaGame === "function") setTimeout(startGtaGame, 160);
  }
  if (viewName !== "gtaView" && typeof stopGtaGame === "function") stopGtaGame();

  window.scrollTo({ top: 0, behavior: "smooth" });
  playTone(740, 0.09, "triangle");
}

// ================= WEB AUDIO SFX =================
let soundEnabled = true;
const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;

function playTone(freq = 520, duration = 0.08, type = "sine", vol = 0.07) {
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
  if (btn) {
    btn.innerHTML = soundEnabled
      ? '<i class="fa-solid fa-volume-high"></i> SFX'
      : '<i class="fa-solid fa-volume-xmark"></i> Mute';
  }
  if (soundEnabled) playTone(660, 0.08, "triangle");
}

// ================= UNLIMITED + AUTO + MIXED COLOR ENGINE =================
let autoColorTimer = null;
let autoHue = 350;
let colorMode = "auto"; // auto, mixed, custom

function applyAccentHue(h) {
  const c1 = `hsl(${h % 360}, 95%, 56%)`;
  const c2 = `hsl(${(h + 45) % 360}, 95%, 54%)`;
  const glow = `hsla(${h % 360}, 95%, 56%, 0.48)`;
  document.documentElement.style.setProperty("--accent", c1);
  document.documentElement.style.setProperty("--accent-2", c2);
  document.documentElement.style.setProperty("--accent-glow", glow);
  if (threeKnotMat) threeKnotMat.color.setHSL((h % 360) / 360, 0.9, 0.55);
}

function setAutoColorMode() {
  colorMode = "auto";
  document.body.classList.remove("mode-mixed-colors");
  clearInterval(autoColorTimer);
  updateColorModeUI("auto");
  autoColorTimer = setInterval(() => {
    autoHue = (autoHue + 3) % 360;
    applyAccentHue(autoHue);
  }, 180);
}

function setMixedColorMode() {
  colorMode = "mixed";
  clearInterval(autoColorTimer);
  document.body.classList.add("mode-mixed-colors");
  updateColorModeUI("mixed");
  autoColorTimer = setInterval(() => {
    autoHue = (autoHue + 55) % 360;
    applyAccentHue(autoHue);
  }, 700);
}

function setCustomUnlimitedColor(hexVal) {
  colorMode = "custom";
  clearInterval(autoColorTimer);
  document.body.classList.remove("mode-mixed-colors");
  document.documentElement.style.setProperty("--accent", hexVal);
  document.documentElement.style.setProperty("--accent-2", hexVal);
  document.documentElement.style.setProperty("--accent-glow", hexVal + "77");
  if (threeKnotMat) threeKnotMat.color.set(hexVal);
  updateColorModeUI("custom");
}

function updateColorModeUI(active) {
  document.querySelectorAll(".color-mode-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.cmode === active);
  });
}

// ================= THREE.JS 3D PRODUCT-INSPIRED PARALLAX BACKGROUND =================
function init3DBackground() {
  const canvas = document.getElementById("bg-canvas");
  if (!window.THREE || !canvas) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 34;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Main 3D Wireframe Centerpiece
  const knotGeo = new THREE.TorusKnotGeometry(8.5, 2.0, 100, 16);
  threeKnotMat = new THREE.MeshBasicMaterial({
    color: 0xff1e42,
    wireframe: true,
    transparent: true,
    opacity: 0.14
  });
  const knot = new THREE.Mesh(knotGeo, threeKnotMat);
  knot.position.set(12, 2, -6);
  scene.add(knot);

  // Floating 3D Product-Inspired Glass Cubes & Neon Cards
  const floatingObjs = [];
  const boxGeo = new THREE.BoxGeometry(3.2, 4.4, 0.6);
  const cubeGeo = new THREE.IcosahedronGeometry(2.2, 0);
  const palette = [0xff1e42, 0x00e5ff, 0x00e676, 0xffc400, 0xa855f7];

  for (let i = 0; i < 10; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: palette[i % palette.length],
      wireframe: true,
      transparent: true,
      opacity: 0.16
    });
    const mesh = new THREE.Mesh(i % 2 === 0 ? boxGeo : cubeGeo, mat);
    mesh.position.set(
      (Math.random() - 0.5) * 48,
      (Math.random() - 0.5) * 28,
      -8 - Math.random() * 14
    );
    mesh.userData = {
      rx: 0.005 + Math.random() * 0.008,
      ry: 0.006 + Math.random() * 0.009,
      baseY: mesh.position.y,
      phase: Math.random() * Math.PI * 2
    };
    scene.add(mesh);
    floatingObjs.push(mesh);
  }

  // Glowing Starfield Particles
  const pCount = 420;
  const pGeo = new THREE.BufferGeometry();
  const positions = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 115;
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

  let targetX = 0, targetY = 0;
  window.addEventListener("mousemove", (e) => {
    targetX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetY = (e.clientY / window.innerHeight - 0.5) * 2;
  });
  window.addEventListener("touchmove", (e) => {
    if (e.touches && e.touches[0]) {
      targetX = (e.touches[0].clientX / window.innerWidth - 0.5) * 2.4;
      targetY = (e.touches[0].clientY / window.innerHeight - 0.5) * 2.4;
    }
  }, { passive: true });

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  function animate(t) {
    requestAnimationFrame(animate);
    const scrollShift = (window.scrollY || 0) * 0.004;
    knot.rotation.x += 0.004;
    knot.rotation.y += 0.007 + scrollShift * 0.01;
    particles.rotation.y += 0.0014;

    floatingObjs.forEach((m) => {
      m.rotation.x += m.userData.rx;
      m.rotation.y += m.userData.ry;
      m.position.y = m.userData.baseY + Math.sin(t * 0.0012 + m.userData.phase) * 1.4;
    });

    camera.position.x += (targetX * 5.5 - camera.position.x) * 0.05;
    camera.position.y += (-targetY * 3.8 - scrollShift - camera.position.y) * 0.05;
    camera.lookAt(scene.position);
    renderer.render(scene, camera);
  }
  animate(0);
}

// ================= WHATSAPP LINK GENERATOR =================
function buildWhatsAppBuyLink(itemName, duration, price) {
  const text = `Assalam-o-Alaikum IB Digital Cheap!%0A%0AMujhe yeh product chahiye:%0A• *Product:* ${encodeURIComponent(itemName)}%0A• *Plan:* ${encodeURIComponent(duration)}%0A• *Price:* PKR ${price}%0A%0APlease payment aur activation details send kar dein.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

// ================= RENDER VISUAL PRODUCT CARDS =================
let activeCategory = "all";
let searchQuery = "";
let sortMode = "default";

function renderProducts() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;
  let list = PRODUCTS.filter((p) => {
    const matchCat = activeCategory === "all" || p.category === activeCategory;
    const matchSearch =
      p.name.toLowerCase().includes(searchQuery) ||
      p.desc.toLowerCase().includes(searchQuery) ||
      p.brandTag.toLowerCase().includes(searchQuery) ||
      p.category.toLowerCase().includes(searchQuery);
    return matchCat && matchSearch;
  });

  if (sortMode === "low") list.sort((a, b) => a.price - b.price);
  if (sortMode === "high") list.sort((a, b) => b.price - a.price);

  document.getElementById("productCountLabel").textContent = `${list.length} Products Available`;

  if (list.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--muted);">No matching product found. Ask our AI Bot or WhatsApp us directly!</div>`;
    return;
  }

  grid.innerHTML = list
    .map((p) => {
      const waLink = buildWhatsAppBuyLink(p.name, p.duration, p.price);
      return `
      <div class="product-card">
        <div class="prod-cover" style="background:${p.themeGrad};">
          <span class="prod-duration-pill"><i class="fa-regular fa-clock"></i> ${p.duration}</span>
          <span class="prod-badge">${p.badge}</span>
          <i class="fa-solid ${p.icon} prod-cover-icon"></i>
          <div class="prod-cover-label">${p.brandTag}</div>
        </div>
        <div class="prod-body">
          <div>
            <h3 class="prod-title">${p.name}</h3>
            <div class="prod-warranty"><i class="fa-solid fa-shield-check"></i> ${p.warranty}</div>
            <p class="prod-desc">${p.desc}</p>
          </div>
          <div>
            <div class="price-row">
              <span class="price-now">PKR ${p.price}</span>
              <span class="price-old">PKR ${p.oldPrice}</span>
            </div>
            <div class="card-actions">
              <button class="btn-cart" onclick="addToCart('${p.id}')">
                <i class="fa-solid fa-cart-plus"></i> Add to Cart
              </button>
              <a class="btn-buy" href="${waLink}" target="_blank" onclick="playTone(880, 0.1, 'triangle')">
                <i class="fa-brands fa-whatsapp"></i> Buy Now
              </a>
            </div>
          </div>
        </div>
      </div>`;
    })
    .join("");
}

function renderAgency() {
  const grid = document.getElementById("agencyGrid");
  if (!grid) return;
  grid.innerHTML = AGENCY_SERVICES.map((s) => {
    const waLink = buildWhatsAppBuyLink(s.name, s.duration, s.price);
    return `
    <div class="product-card">
      <div class="prod-cover" style="background:${s.themeGrad};">
        <span class="prod-duration-pill"><i class="fa-solid fa-bolt"></i> ${s.duration}</span>
        <span class="prod-badge">${s.badge}</span>
        <i class="fa-solid ${s.icon} prod-cover-icon"></i>
        <div class="prod-cover-label">${s.brandTag}</div>
      </div>
      <div class="prod-body">
        <div>
          <h3 class="prod-title">${s.name}</h3>
          <p class="prod-desc">${s.desc}</p>
        </div>
        <div>
          <div class="price-row">
            <span class="price-now">PKR ${s.price}</span>
            <span class="price-old">PKR ${s.oldPrice}</span>
          </div>
          <div class="card-actions">
            <button class="btn-cart" onclick="addAgencyToCart('${s.id}')">
              <i class="fa-solid fa-cart-plus"></i> Add to Cart
            </button>
            <a class="btn-buy" href="${waLink}" target="_blank" onclick="playTone(880, 0.1, 'triangle')">
              <i class="fa-brands fa-whatsapp"></i> Buy Now
            </a>
          </div>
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
  playTone(620, 0.08, "triangle");
  saveCart();
  showQuickNotice(`Added "${prod.name}" to Cart!`);
}

function addAgencyToCart(id) {
  const srv = AGENCY_SERVICES.find((s) => s.id === id);
  if (!srv) return;
  const existing = cart.find((c) => c.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ id: srv.id, name: srv.name, duration: srv.duration, price: srv.price, qty: 1 });
  playTone(620, 0.08, "triangle");
  saveCart();
  showQuickNotice(`Added "${srv.name}" to Cart!`);
}

function changeQty(id, delta) {
  const item = cart.find((c) => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter((c) => c.id !== id);
  playTone(460, 0.05, "sine");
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
    playTone(900, 0.12, "triangle");
  } else if (code === "SYCO15") {
    discountPercent = 15;
    msg.style.color = "var(--green)";
    msg.textContent = "15% VIP Discount Applied!";
    playTone(960, 0.12, "triangle");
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
  playTone(540, 0.07, "sine");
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

// ================= FAST FLOATING STORE AI BOT =================
let botBusy = false;

function toggleAIBot() {
  const win = document.getElementById("aiChatWindow");
  win.classList.toggle("open");
  playTone(680, 0.08, "triangle");
  if (win.classList.contains("open")) {
    const body = document.getElementById("aiChatBody");
    body.scrollTop = body.scrollHeight;
  }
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
  if (botBusy) return;
  const input = document.getElementById("aiChatInput");
  const raw = (customText !== null ? customText : input.value).trim();
  if (!raw) return;
  if (customText === null) input.value = "";

  botBusy = true;
  appendChatMessage(raw, true);
  playTone(500, 0.05, "sine");

  const q = raw.toLowerCase();
  let reply = "";

  const matched = PRODUCTS.filter((p) => {
    const hay = `${p.name} ${p.brandTag} ${p.category} ${p.desc}`.toLowerCase();
    return hay.includes(q) || q.split(" ").some((w) => w.length >= 3 && hay.includes(w));
  });

  if (q.includes("channel") || q.includes("group")) {
    reply = `Hamara official WhatsApp Channel join karein daily cheap deals ke liye:<br><a href="${WHATSAPP_CHANNEL}" target="_blank" style="color:#25d366;font-weight:800;">👉 Join WhatsApp Channel</a>`;
  } else if (q.includes("complaint") || q.includes("issue") || q.includes("problem") || q.includes("support") || q.includes("number")) {
    reply = `Kisi bhi complaint ya support ke liye seedha hamare WhatsApp <b>+503 6606 1763</b> par rabta karein:<br><a href="https://wa.me/${WHATSAPP_NUMBER}?text=Assalam-o-Alaikum%20IB%20Digital%20Cheap%2C%20mujhe%20support%2Fcomplaint%20ke%20liye%20baat%20karni%20hai." target="_blank" style="color:#25d366;font-weight:800;">👉 Chat on WhatsApp</a>`;
  } else if (q.includes("how") || q.includes("kaise") || q.includes("order") || q.includes("buy")) {
    reply = `Order karna bohot aasan hai:<br>1) Kisi bhi product par <b>Buy Now</b> dabayein (direct WhatsApp khul jayega).<br>2) Ya <b>Add to Cart</b> kar ke multiple items aik sath order karein.<br>3) JazzCash / Easypaisa se pay karein aur 5-15 min mein delivery lein!`;
  } else if (q.includes("warranty") || q.includes("guarantee")) {
    reply = `Ji bilkul! Tamam verified subscriptions par full <b>Replacement Warranty</b> milti hai. Issue aane par +50366061763 par message karein.`;
  } else if (q.includes("coupon") || q.includes("discount") || q.includes("free")) {
    reply = `Cart mein promo code <b>IB10</b> use karein 10% off ke liye, ya neeche <b>Lucky Spin Wheel</b> ghumayein!`;
  } else if (matched.length > 0) {
    const top = matched.slice(0, 4);
    reply =
      `Yeh rahay best cheap rates:<br>` +
      top
        .map((p) => {
          const link = buildWhatsAppBuyLink(p.name, p.duration, p.price);
          return `• <b>${p.name}</b> (${p.duration}): <span style="color:#00e676;font-weight:800;">PKR ${p.price}</span> <a href="${link}" target="_blank" style="color:#00e5ff;font-weight:700;">[Buy]</a>`;
        })
        .join("<br>");
  } else if (q.includes("salam") || q.includes("hello") || q.includes("hi") || q.includes("kaise") || q.includes("haal")) {
    reply = `Wa-Alaikum-Assalam mere dost! 🤗 Main bilkul fit-faaat hoon! Bolo aaj kya help karoon? Store rates, koi mazaak/joke, coding/study tip, ya koi bhi casual baat — main har cheez ke liye ready hoon!`;
  } else if (q.includes("joke") || q.includes("funny") || q.includes("mazak") || q.includes("hasi")) {
    const jokes = [
      "😂 Ek banda mobile shop par gaya: 'Bhai aisa phone do jo hang na ho!' — Shopkeeper: 'Bhai phir Nokia 3310 le lo, na hang hoga na zameen par gir kar tootega!'",
      "🤣 Teacher: 'Tum late kyun aaye?' — Student: 'Sir board par likha tha School Ahead, Go Slow!'",
      "😂 Jab WiFi chala jaye aur ghar walon se baat karni pade — tab pata chalta hai yeh log bhi kaafi ache hain! 💀"
    ];
    reply = jokes[Math.floor(Math.random() * jokes.length)];
  } else if (q.includes("love") || q.includes("sad") || q.includes("shayari") || q.includes("shairi")) {
    reply = `✨ <i>"Waqt sab kuch sikha deta hai,<br>Khamoshi bhi aur muskurana bhi..."</i><br>Tension mat lo dost, sab behtar ho jayega! 💪`;
  } else if (q.includes("study") || q.includes("exam") || q.includes("physics") || q.includes("math") || q.includes("padhai")) {
    reply = `📚 <b>Smart Study Tip:</b> 25 minute full focus se parho aur 5 minute break lo (Pomodoro method). Har topic ko chote hisson mein baant kar likh kar revise karo — 100% yaad rahega!`;
  } else if (q.includes("money") || q.includes("earn") || q.includes("online") || q.includes("business")) {
    reply = `💼 <b>Online Earning Tip:</b> Video editing (CapCut Pro), graphic designing (Canva Pro), ya digital reselling shuru karein! Cheap pro tools aap hamare store se le kar apna freelance business start kar sakte hain.`;
  } else if (q.includes("who are you") || q.includes("naam") || q.includes("name")) {
    reply = `Main <b>IB Heavy AI Assistant</b> hoon — aapka all-in-one smart dost! Store rates, jokes, study tips, tech help, ya koi bhi sawal be-jhijhak poochein! 🤖🔥`;
  } else {
    reply = `🤖 <b>IB Smart AI:</b> Zabardast sawal hai! "${raw}" ke baare mein mera mashwara yeh hai ke hamesha smart aur step-by-step approach rakho. Agar aapko kisi app ka rate chahiye (CapCut, ChatGPT, PUBG UC), koi joke sunna ho, ya direct order karna ho to neeche click karein:<br><a href="https://wa.me/${WHATSAPP_NUMBER}?text=Assalam-o-Alaikum%20IB%20Digital%20Cheap!" target="_blank" style="color:#25d366;font-weight:800;">👉 WhatsApp (+503 6606 1763)</a>`;
  }

  setTimeout(() => {
    appendChatMessage(reply, false);
    playTone(760, 0.07, "triangle");
    botBusy = false;
  }, 80);
}

// ================= CHATGPT o1 INTERACTIVE CHAT STUDIO =================
let o1Busy = false;

function appendO1Message(text, isUser = false) {
  const log = document.getElementById("o1ChatLog");
  const div = document.createElement("div");
  div.className = isUser ? "o1-msg-user" : "o1-msg-bot";
  div.textContent = text;
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
}

async function sendO1Message(preset = null) {
  if (o1Busy) return;
  const input = document.getElementById("o1Input");
  const apiKeyEl = document.getElementById("o1ApiKey");
  const prompt = (preset !== null ? preset : input.value).trim();
  if (!prompt) return;
  if (preset === null) input.value = "";

  o1Busy = true;
  appendO1Message(prompt, true);
  playTone(540, 0.06, "sine");

  const apiKey = apiKeyEl ? apiKeyEl.value.trim() : "";

  if (apiKey.startsWith("sk-")) {
    appendO1Message("⏳ ChatGPT o1 is thinking...", false);
    try {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: "o1-mini",
          messages: [{ role: "user", content: prompt }]
        })
      });
      const data = await res.json();
      const log = document.getElementById("o1ChatLog");
      if (log.lastChild) log.removeChild(log.lastChild);
      if (data.choices && data.choices[0]) {
        appendO1Message(data.choices[0].message.content, false);
      } else {
        appendO1Message("⚠️ API Error: " + (data.error ? data.error.message : "Check your API key or quota."), false);
      }
    } catch (err) {
      const log = document.getElementById("o1ChatLog");
      if (log.lastChild) log.removeChild(log.lastChild);
      appendO1Message("⚠️ Network error connecting to OpenAI API. Using instant built-in o1 reasoning mode instead.", false);
    }
    o1Busy = false;
    return;
  }

  const q = prompt.toLowerCase();
  let answer = "";

  if (q.includes("script") || q.includes("short") || q.includes("reel") || q.includes("video")) {
    answer = `🧠 [o1 Reasoning — Viral Script]\n• Hook (0-3s): "99% log yeh ghalti karte hain—sirf 10 second mein fix dekhein!"\n• Body (3-12s): Fast zoom cuts, bold yellow/white captions, crisp whoosh SFX, aur real demo dikhayein.\n• CTA (12-15s): "Bio mein link hai, abhi check karein aur follow dabayein!"`;
  } else if (q.includes("code") || q.includes("html") || q.includes("js") || q.includes("python") || q.includes("website")) {
    answer = `🧠 [o1 Reasoning — Coding Helper]\nStep 1: Structure banayein (HTML/UI).\nStep 2: Responsive CSS + dark glassmorphism add karein.\nStep 3: Clean JS event listeners lagayein aur GitHub + Vercel par deploy karein.\nAgar exact code chahiye to language aur feature likh kar bhejein!`;
  } else if (q.includes("math") || q.includes("physics") || q.includes("solve") || q.includes("formula")) {
    answer = `🧠 [o1 Reasoning — Study Tutor]\nQuestion ko step-by-step solve karne ke liye:\n1) Given data list karein (SI units mein).\n2) Required quantity aur exact formula likhein.\n3) Values put kar ke final answer unit ke sath verify karein.\nApna exact numerical ya equation paste karein!`;
  } else if (q.includes("price") || q.includes("rate") || q.includes("cheap") || q.includes("chatgpt") || q.includes("capcut") || q.includes("pubg")) {
    answer = `🧠 [o1 Store Guide]\nIB Digital Cheap par best rates:\n• CapCut Pro (1M): PKR 203\n• Canva Pro (1M): PKR 232\n• Gemini Pro (1M): PKR 285\n• ChatGPT Plus (1M): PKR 376\n• PUBG 60 UC: PKR 280 | FF 100 Diamonds: PKR 220\nOrder ke liye kisi bhi product par "Buy Now" dabayein!`;
  } else if (q.includes("salam") || q.includes("hello") || q.includes("hi") || q.includes("hey")) {
    answer = `Wa-Alaikum-Assalam! 👋 Main ChatGPT o1 Reasoning Assistant hoon. Mujhse Shorts scripts, coding help, study concepts, business ideas ya product recommendations pooch sakte hain!`;
  } else {
    answer = `🧠 [ChatGPT o1 Analysis for "${prompt}"]\n1) Core Goal: Is topic par sabse pehle clear objective aur target audience fix karein.\n2) Action Plan: Chote steps mein execute karein aur results test karein.\n3) Pro Tip: Agar aap full live OpenAI o1 API connect karna chahte hain to upar apni API key paste kar sakte hain—ya cheap ChatGPT Plus account PKR 376 mein store se le sakte hain!`;
  }

  setTimeout(() => {
    appendO1Message(answer, false);
    playTone(780, 0.07, "triangle");
    o1Busy = false;
  }, 140);
}

// ================= YOUTUBE SHORTS & REELS SEO HUB =================
function generateSEO() {
  const topic = document.getElementById("seoTopic").value.trim() || "AI Tools 2026";
  const titles = [
    `🔥 ${topic} That Feels ILLEGAL to Know! (2026)`,
    `Stop Doing ${topic} Wrong — Try This 10-Second Hack! 🚀`,
    `Top 3 Cheap Secrets for ${topic} Nobody Tells You 😱`
  ];
  const hashtags = `#${topic.replace(/\s+/g, "")} #Shorts #Reels #Viral2026 #TechPK #IBDigitalCheap #TrendingNow`;
  const tags = `${topic}, ${topic} tutorial, ${topic} pakistan, viral shorts, trending reels, cheap digital tools`;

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

  document.getElementById("fancyOutput").textContent = [
    `⚡ ${boldMap(text)} ⚡`,
    `『🔥 ${text.toUpperCase()} 🔥』`,
    `🦇꙰⃝⚡ ${boldMap(text)} ⚡`,
    `【👑 ${text.split("").join(" ")} 👑】`
  ].join("\n");
  playTone(740, 0.08, "triangle");
}

function generateAIPrompt() {
  const idea = document.getElementById("promptIdea").value.trim() || "Cyberpunk Gaming Setup";
  document.getElementById("promptOutput").textContent =
    `SHOT 1 (0-5s): Ultra-detailed 8K 3D cinematic macro zoom into ${idea}, neon red and cyan rim lighting, volumetric fog, Unreal Engine 5 render, bass drop SFX.\nSHOT 2 (5-10s): Smooth 60fps orbit camera sweep revealing glowing glassmorphism HUD interfaces around ${idea}, floating particles.\nSHOT 3 (10-15s): Hero freeze-frame with bold kinetic typography flash, dark high-contrast backdrop.`;
  playTone(780, 0.08, "triangle");
}

function copyText(elId) {
  const txt = document.getElementById(elId).textContent;
  navigator.clipboard.writeText(txt).then(() => {
    showQuickNotice("Copied to clipboard!");
    playTone(900, 0.07, "sine");
  });
}

// ================= LUCKY SPIN WHEEL =================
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
  playTone(420, 0.1, "sawtooth");
  wheelDeg += 1440 + Math.floor(Math.random() * 360);
  document.getElementById("spinWheel").style.transform = `rotate(${wheelDeg}deg)`;

  setTimeout(() => {
    const prize = wheelPrizes[Math.floor(Math.random() * wheelPrizes.length)];
    document.getElementById("spinResult").innerHTML = `🎉 Result: <b style="color:var(--gold);">${prize.label}</b>`;
    if (prize.code) document.getElementById("couponInput").value = prize.code;
    playTone(980, 0.16, "triangle");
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
  "Saad (Faisalabad) generated PUBG Headshot Sensi"
];

function showQuickNotice(msg) {
  const toast = document.getElementById("liveToast");
  if (!toast) return;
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
    const el = document.getElementById("flashTimer");
    if (el) el.textContent = `${h}:${m}:${s}`;
  }, 1000);
}

// ================= INIT =================
window.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("mode-portal");
  try { renderProducts(); } catch (e) { console.error("renderProducts err:", e); }
  try { renderAgency(); } catch (e) { console.error("renderAgency err:", e); }
  try { init3DBackground(); } catch (e) { console.error("3D err:", e); }
  try { if (typeof initGtaControls === "function") initGtaControls(); } catch (e) {}
  try { setAutoColorMode(); } catch (e) {}
  try { updateCartUI(); } catch (e) {}
  try { startFlashTimer(); } catch (e) {}

  document.querySelectorAll(".cat-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".cat-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.cat;
      playTone(580, 0.06, "sine");
      renderProducts();
    });
  });

  const sInput = document.getElementById("searchInput");
  if (sInput) {
    sInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      renderProducts();
    });
  }

  const sSelect = document.getElementById("sortSelect");
  if (sSelect) {
    sSelect.addEventListener("change", (e) => {
      sortMode = e.target.value;
      renderProducts();
    });
  }

  setInterval(() => {
    if (document.body.classList.contains("mode-store")) {
      const pick = demoBuyers[Math.floor(Math.random() * demoBuyers.length)];
      showQuickNotice(pick);
    }
  }, 16000);
});

// ================= STUDIO-GRADE CYBER PHONK / LO-FI TRAP BGM ENGINE =================
let bgmPlaying = false;
let bgmInterval = null;
let bgmStep = 0;

// Warm minor progression chords (Cm7 -> Abmaj7 -> Fm7 -> G7)
const chordProg = [
  [130.81, 155.56, 196.00, 233.08], // Cm7
  [103.83, 130.81, 155.56, 196.00], // Abmaj7
  [87.31,  103.83, 130.81, 155.56], // Fm7
  [98.00,  123.47, 146.83, 174.61]  // G7
];
const subNotes = [65.41, 51.91, 43.65, 49.00];

function playHiHat(now, open = false) {
  const bufferSize = audioCtx.sampleRate * (open ? 0.12 : 0.04);
  const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
  const noise = audioCtx.createBufferSource();
  noise.buffer = buffer;
  const filter = audioCtx.createBiquadFilter();
  filter.type = "highpass";
  filter.frequency.setValueAtTime(7500, now);
  const gain = audioCtx.createGain();
  gain.gain.setValueAtTime(open ? 0.06 : 0.035, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + (open ? 0.11 : 0.038));
  noise.connect(filter); filter.connect(gain); gain.connect(audioCtx.destination);
  noise.start(now);
}

function startBGM() {
  if (bgmPlaying) return;
  try {
    if (!audioCtx) audioCtx = new AudioCtx();
    if (audioCtx.state === "suspended") audioCtx.resume();
    bgmPlaying = true;
    updateBgmButtons();

    // 16th-note groove at ~105 BPM (142ms per step)
    bgmInterval = setInterval(() => {
      if (!bgmPlaying || !soundEnabled) return;
      const now = audioCtx.currentTime;
      const step = bgmStep % 16;
      const bar = Math.floor(bgmStep / 16) % 4;
      bgmStep++;

      // 1. Warm Atmospheric Pad Chord on beat 0 of every bar
      if (step === 0) {
        chordProg[bar].forEach((freq) => {
          const osc = audioCtx.createOscillator();
          const filter = audioCtx.createBiquadFilter();
          const gain = audioCtx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(freq * 2, now);
          filter.type = "lowpass";
          filter.frequency.setValueAtTime(900, now);
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(0.04, now + 0.15);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 2.1);
          osc.connect(filter); filter.connect(gain); gain.connect(audioCtx.destination);
          osc.start(now); osc.stop(now + 2.15);
        });
      }

      // 2. Deep 808 Sub-Bass + Punchy Kick on steps 0, 6, 10
      if (step === 0 || step === 6 || step === 10) {
        const kOsc = audioCtx.createOscillator();
        const kGain = audioCtx.createGain();
        kOsc.type = "sine";
        kOsc.frequency.setValueAtTime(135, now);
        kOsc.frequency.exponentialRampToValueAtTime(subNotes[bar], now + 0.09);
        kGain.gain.setValueAtTime(0.28, now);
        kGain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
        kOsc.connect(kGain); kGain.connect(audioCtx.destination);
        kOsc.start(now); kOsc.stop(now + 0.4);
      }

      // 3. Soft Snare / Clap on steps 4 and 12
      if (step === 4 || step === 12) {
        playHiHat(now, true);
        const sOsc = audioCtx.createOscillator();
        const sGain = audioCtx.createGain();
        sOsc.type = "triangle";
        sOsc.frequency.setValueAtTime(210, now);
        sOsc.frequency.exponentialRampToValueAtTime(90, now + 0.08);
        sGain.gain.setValueAtTime(0.11, now);
        sGain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
        sOsc.connect(sGain); sGain.connect(audioCtx.destination);
        sOsc.start(now); sOsc.stop(now + 0.11);
      }

      // 4. Crisp Trap Hi-Hats on every even step + roll on step 15
      if (step % 2 === 0 || step === 15) {
        playHiHat(now, step === 14);
      }
    }, 145);
  } catch (e) {}
}

function stopBGM() {
  bgmPlaying = false;
  clearInterval(bgmInterval);
  updateBgmButtons();
}

function toggleBGM() {
  if (bgmPlaying) stopBGM();
  else startBGM();
}

function updateBgmButtons() {
  document.querySelectorAll(".bgm-toggle-btn").forEach((btn) => {
    btn.innerHTML = bgmPlaying
      ? '<i class="fa-solid fa-music" style="color:var(--green);"></i> Music ON'
      : '<i class="fa-solid fa-music"></i> Music OFF';
  });
}

window.addEventListener("click", function autoStartBgmOnce() {
  if (!bgmPlaying && soundEnabled) startBGM();
  window.removeEventListener("click", autoStartBgmOnce);
});
