// IB Digital Cheap v3 — PUBG PRO SENSITIVITY & HEADSHOT HUB ENGINE

// ================= GUNSMITH DATABASE (WITH CUSTOM TACTICAL SVG SILHOUETTES) =================
const PUBG_GUNS = [
  {
    id: "m416",
    name: "M416",
    type: "AR",
    ammo: "5.56mm",
    badge: "ZERO RECOIL KING",
    grad: "linear-gradient(135deg, #f59e0b, #451a03)",
    headshotDmg: 95,
    stability: 98,
    muzzle: "Compensator (AR) — Cuts 25% recoil for laser headshots",
    grip: "Vertical Foregrip (Best for Headshot spray) / Half Grip (Long spray)",
    mag: "Extended Quickdraw Mag (40 Bullets)",
    stock: "Tactical Stock (Must-have for zero shake)",
    scope: "Red Dot (Close) / 3x or 6x adjusted to 3x (Mid-Long)",
    tip: "Crouch + 3x spray with Compensator & Tactical Stock gives literal zero-recoil headshots up to 150m.",
    svg: `<svg viewBox="0 0 220 70" class="gun-svg"><path d="M12 36 L44 36 L50 28 L128 28 L134 32 L188 32 L188 36 L208 36 L208 40 L188 40 L188 43 L134 43 L126 48 L112 48 L116 62 L104 62 L98 46 L78 46 L74 60 L66 60 L68 46 L46 46 L42 52 L12 52 Z" fill="currentColor"/><rect x="74" y="19" width="32" height="7" rx="2" fill="#ffd700"/><rect x="142" y="43" width="8" height="14" rx="2" fill="#ff3d00"/></svg>`
  },
  {
    id: "akm",
    name: "AKM",
    type: "AR",
    ammo: "7.62mm",
    badge: "CLOSE HEADSHOT BEAST",
    grad: "linear-gradient(135deg, #dc2626, #450a0a)",
    headshotDmg: 99,
    stability: 78,
    muzzle: "Compensator (AR) — Mandatory to tame vertical kick",
    grip: "No Grip Slot (Use Iron Sight / Red Dot)",
    mag: "Extended Quickdraw Mag (40 Bullets)",
    stock: "No Stock Slot",
    scope: "Iron Sight or Red Dot (Best for 2-tap headshots)",
    tip: "Aim at upper chest — AKM's natural 2nd bullet vertical kick snaps straight to the enemy's head!",
    svg: `<svg viewBox="0 0 220 70" class="gun-svg"><path d="M10 42 L48 34 L126 30 L132 34 L196 34 L196 39 L210 39 L210 42 L134 42 L124 47 L110 47 L120 65 L106 66 L96 47 L72 47 L68 62 L60 62 L62 47 L42 50 L10 56 Z" fill="currentColor"/><rect x="194" y="33" width="16" height="9" rx="2" fill="#ffd700"/></svg>`
  },
  {
    id: "beryl",
    name: "Beryl M762",
    type: "AR",
    ammo: "7.62mm",
    badge: "TDM & SQUAD WIPE",
    grad: "linear-gradient(135deg, #ea580c, #1c1917)",
    headshotDmg: 98,
    stability: 82,
    muzzle: "Compensator (AR) — Essential for close-mid laser",
    grip: "Vertical Foregrip (Controls heavy vertical kick) or Laser Sight (Hip-fire)",
    mag: "Extended Quickdraw Mag",
    stock: "No Stock Slot",
    scope: "Red Dot / Holo (Close-Mid)",
    tip: "Fastest TTK in ARs! Pair Compensator + Vertical Grip + Crouch to melt Level 3 helmets in 0.25s.",
    svg: `<svg viewBox="0 0 220 70" class="gun-svg"><path d="M16 36 L52 34 L58 27 L130 27 L138 33 L194 33 L194 38 L210 38 L210 41 L136 41 L126 48 L112 48 L122 65 L108 66 L98 48 L76 48 L72 62 L64 62 L66 48 L48 48 L42 54 L16 54 Z" fill="currentColor"/><rect x="144" y="41" width="9" height="16" rx="2" fill="#ff3d00"/><rect x="80" y="19" width="24" height="7" rx="2" fill="#ffd700"/></svg>`
  },
  {
    id: "ump45",
    name: "UMP45",
    type: "SMG",
    ammo: ".45 ACP",
    badge: "HIP-FIRE HEADSHOT KING",
    grad: "linear-gradient(135deg, #06b6d4, #0f172a)",
    headshotDmg: 90,
    stability: 99,
    muzzle: "Suppressor (SMG) or Compensator (SMG)",
    grip: "Laser Sight (Insane Hip-Fire Headshots!) or Angled Foregrip",
    mag: "Extended Quickdraw Mag (35 Bullets)",
    stock: "Built-in Folding Stock",
    scope: "Red Dot Sight",
    tip: "With Laser Sight + fast jiggle, UMP45 locks onto heads in close range without even opening scope!",
    svg: `<svg viewBox="0 0 220 70" class="gun-svg"><path d="M22 34 L62 34 L66 26 L142 26 L148 32 L182 32 L182 40 L146 40 L138 46 L112 46 L112 66 L100 66 L100 46 L78 46 L74 60 L66 60 L68 46 L54 46 L48 52 L22 52 Z" fill="currentColor"/><rect x="148" y="33" width="34" height="6" rx="2" fill="#00e5ff"/><rect x="128" y="46" width="12" height="8" rx="2" fill="#ff3d00"/></svg>`
  },
  {
    id: "aug",
    name: "AUG A3",
    type: "AR",
    ammo: "5.56mm",
    badge: "LASER BEAM AR",
    grad: "linear-gradient(135deg, #10b981, #064e3b)",
    headshotDmg: 94,
    stability: 97,
    muzzle: "Compensator (AR) — Pure laser stability",
    grip: "Thumb Grip (Fast ADS Headshots) or Vertical Foregrip",
    mag: "Extended Quickdraw Mag",
    stock: "Bullpup Built-in",
    scope: "Red Dot / 3x / 4x",
    tip: "Fastest bullet velocity among world-spawn ARs — Thumb Grip makes your scope open lightning fast for instant headshots.",
    svg: `<svg viewBox="0 0 220 70" class="gun-svg"><path d="M24 30 L136 28 L144 33 L196 33 L196 38 L142 38 L134 48 L96 48 L90 62 L80 62 L84 48 L56 48 L52 64 L40 64 L42 48 L24 48 Z" fill="currentColor"/><rect x="78" y="18" width="38" height="8" rx="2" fill="#34d399"/><rect x="136" y="41" width="8" height="15" rx="2" fill="#ffd700"/></svg>`
  },
  {
    id: "scarl",
    name: "SCAR-L",
    type: "AR",
    ammo: "5.56mm",
    badge: "SMOOTH & EASY",
    grad: "linear-gradient(135deg, #eab308, #422006)",
    headshotDmg: 91,
    stability: 95,
    muzzle: "Compensator (AR) or Flash Hider",
    grip: "Angled Foregrip (Eliminates horizontal shake)",
    mag: "Extended Quickdraw Mag",
    stock: "Built-in Heavy Stock",
    scope: "Red Dot / 3x / 4x",
    tip: "Super friendly for low-end/non-gyro devices. Angled Grip keeps bullets dead center on moving targets.",
    svg: `<svg viewBox="0 0 220 70" class="gun-svg"><path d="M14 34 L52 34 L58 26 L138 26 L144 32 L192 32 L192 38 L142 38 L134 47 L110 47 L114 62 L102 62 L98 47 L76 47 L72 60 L64 60 L66 47 L46 47 L42 54 L14 54 Z" fill="currentColor"/><rect x="142" y="42" width="12" height="11" rx="2" fill="#facc15"/></svg>`
  },
  {
    id: "awm",
    name: "AWM",
    type: "SNIPER",
    ammo: ".300 Magnum",
    badge: "1-TAP LEVEL 3 HELMET",
    grad: "linear-gradient(135deg, #16a34a, #052e16)",
    headshotDmg: 100,
    stability: 92,
    muzzle: "Suppressor (SR) — Silent deadly headshots",
    grip: "No Grip Slot",
    mag: "Extended Quickdraw Mag (SR)",
    stock: "Cheek Pad (SR) — Reduces sway",
    scope: "8x / 6x Scope",
    tip: "Pre-aim at enemy head level behind cover, quick-peek + fire + unpeek in 0.4s so they can't trade back.",
    svg: `<svg viewBox="0 0 220 70" class="gun-svg"><path d="M8 38 L48 34 L126 32 L212 34 L212 38 L128 40 L114 48 L96 48 L98 60 L88 60 L86 48 L60 48 L48 56 L8 56 Z" fill="currentColor"/><rect x="74" y="18" width="52" height="9" rx="3" fill="#4ade80"/><rect x="192" y="32" width="20" height="8" rx="2" fill="#ffd700"/></svg>`
  },
  {
    id: "m24",
    name: "M24",
    type: "SNIPER",
    ammo: "7.62mm",
    badge: "FAST BOLT HEADSHOT",
    grad: "linear-gradient(135deg, #6366f1, #1e1b4b)",
    headshotDmg: 96,
    stability: 93,
    muzzle: "Suppressor (SR) or Flash Hider",
    grip: "No Grip Slot",
    mag: "Extended Quickdraw Mag (SR)",
    stock: "Cheek Pad (SR)",
    scope: "8x / 6x / 4x",
    tip: "Fastest bullet speed among world-spawn snipers — one-shot knock on Level 2 helmets at any range.",
    svg: `<svg viewBox="0 0 220 70" class="gun-svg"><path d="M10 40 L52 34 L128 32 L210 34 L210 38 L130 40 L112 48 L94 48 L92 58 L84 58 L84 48 L56 48 L44 54 L10 54 Z" fill="currentColor"/><rect x="78" y="19" width="46" height="8" rx="3" fill="#818cf8"/></svg>`
  },
  {
    id: "dp28",
    name: "DP-28",
    type: "LMG",
    ammo: "7.62mm",
    badge: "4X PRONE LASER",
    grad: "linear-gradient(135deg, #9333ea, #1e1b4b)",
    headshotDmg: 97,
    stability: 94,
    muzzle: "Built-in Flash Hider",
    grip: "Built-in Bipod (Zero recoil when prone!)",
    mag: "47-Round Pan Magazine",
    stock: "Built-in Stock",
    scope: "4x or 6x Scope (Burst 5-7 bullets)",
    tip: "Fire 5-bullet headshot bursts with 4x Scope — 2 headshots knock any enemy even at 200m!",
    svg: `<svg viewBox="0 0 220 70" class="gun-svg"><path d="M10 38 L56 34 L132 34 L208 36 L208 40 L134 42 L116 48 L72 48 L66 60 L58 60 L60 48 L10 52 Z" fill="currentColor"/><ellipse cx="105" cy="29" rx="28" ry="6" fill="#c084fc"/></svg>`
  },
  {
    id: "dbs",
    name: "DBS Shotgun",
    type: "SHOTGUN",
    ammo: "12 Gauge",
    badge: "1-TAP ROOM CLEAR",
    grad: "linear-gradient(135deg, #be123c, #18181b)",
    headshotDmg: 100,
    stability: 90,
    muzzle: "Built-in Choke (Tight Pellet Spread)",
    grip: "No Grip Needed",
    mag: "14-Shell Dual Tube",
    stock: "Built-in Bullpup",
    scope: "Red Dot or Hip-Fire Crosshair",
    tip: "Jump-shot or peek-fire at upper chest/head inside buildings — 2 instant blasts wipe full squads.",
    svg: `<svg viewBox="0 0 220 70" class="gun-svg"><path d="M24 32 L166 30 L166 44 L120 44 L112 58 L100 58 L104 44 L44 46 L24 52 Z" fill="currentColor"/><rect x="86" y="22" width="26" height="7" rx="2" fill="#fb7185"/></svg>`
  }
];

// ================= RENDER GUNSMITH CARDS =================
let activeGunFilter = "ALL";

function renderPubgGuns(filter = "ALL") {
  activeGunFilter = filter;
  const grid = document.getElementById("gunsmithGrid");
  if (!grid) return;

  const list = filter === "ALL" ? PUBG_GUNS : PUBG_GUNS.filter((g) => g.type === filter);

  grid.innerHTML = list
    .map(
      (g) => `
    <div class="gun-card">
      <div class="gun-visual" style="background:${g.grad};">
        <span class="gun-type-pill">${g.type} • ${g.ammo}</span>
        <span class="gun-badge-pill">${g.badge}</span>
        ${g.svg}
      </div>
      <div class="gun-body">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <h3 style="font-size:1.2rem;font-weight:900;">${g.name}</h3>
          <span style="font-size:0.78rem;color:var(--gold);font-weight:800;">HS: ${g.headshotDmg}% | STB: ${g.stability}%</span>
        </div>
        <div class="gun-bars">
          <div class="bar-track"><div class="bar-fill" style="width:${g.headshotDmg}%;background:#ff3d00;"></div></div>
          <div class="bar-track"><div class="bar-fill" style="width:${g.stability}%;background:#00e676;"></div></div>
        </div>
        <ul class="attach-list">
          <li><span><i class="fa-solid fa-bullseye"></i> Muzzle:</span> <b>${g.muzzle}</b></li>
          <li><span><i class="fa-solid fa-hand-fist"></i> Foregrip:</span> <b>${g.grip}</b></li>
          <li><span><i class="fa-solid fa-layer-group"></i> Magazine:</span> <b>${g.mag}</b></li>
          <li><span><i class="fa-solid fa-shield"></i> Stock:</span> <b>${g.stock}</b></li>
          <li><span><i class="fa-solid fa-crosshairs"></i> Best Scope:</span> <b>${g.scope}</b></li>
        </ul>
        <div class="gun-tip"><i class="fa-solid fa-fire"></i> <b>Pro Tip:</b> ${g.tip}</div>
      </div>
    </div>`
    )
    .join("");
}

function filterGuns(type, btnEl) {
  document.querySelectorAll(".gun-filter-btn").forEach((b) => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
  renderPubgGuns(type);
  if (typeof playTone === "function") playTone(600, 0.06, "sine");
}

// ================= HEAVY SENSITIVITY GENERATOR ENGINE =================
let lastGeneratedSensiText = "";

function generatePubgSensitivity() {
  const mode = document.getElementById("sensiMode").value;
  const gameVer = document.getElementById("pubgVersion").value;
  const device = document.getElementById("deviceName").value.trim() || "Android / iOS Device";
  const fps = document.getElementById("deviceFps").value;
  const gyroType = document.getElementById("gyroMode").value;

  // Compute smart device + mode + version tuning multipliers
  const devLower = device.toLowerCase();
  let deviceMult = 1.0;
  let deviceTier = "Mid-Range Balanced";

  if (devLower.includes("iphone") || devLower.includes("ipad") || devLower.includes("rog") || devLower.includes("s23") || devLower.includes("s24") || devLower.includes("poco x6") || devLower.includes("poco f") || devLower.includes("oneplus")) {
    deviceMult = 1.06;
    deviceTier = "High-Touch Sampling Flagship";
  } else if (devLower.includes("infinix") || devLower.includes("tecno") || devLower.includes("redmi") || devLower.includes("vivo") || devLower.includes("oppo") || devLower.includes("realme")) {
    deviceMult = 1.12;
    deviceTier = "Android High-Response Tuned";
  }

  let modeMult = 1.0;
  let gyroBoost = 1.0;
  let modeTitle = "Headshot + Smooth Gameplay";

  if (mode === "headshot_smooth") {
    modeMult = 1.04;
    gyroBoost = 1.05;
    modeTitle = "HEADSHOT + SMOOTH PRO";
  } else if (mode === "pure_headshot") {
    modeMult = 1.12;
    gyroBoost = 1.1;
    modeTitle = "ZERO-RECOIL PURE HEADSHOT";
  } else if (mode === "ultra_smooth") {
    modeMult = 0.94;
    gyroBoost = 0.95;
    modeTitle = "ULTRA SMOOTH & LAG-FREE";
  } else if (mode === "tdm_close") {
    modeMult = 1.16;
    gyroBoost = 1.15;
    modeTitle = "AGGRESSIVE TDM & CLOSE-RANGE";
  } else if (mode === "gyro_400") {
    modeMult = 1.05;
    gyroBoost = 1.25;
    modeTitle = "400% MAX GYROSCOPE BEAST";
  }

  // PUBG Flash / Lite has slightly snappier camera response
  const verMult = gameVer.includes("Flash") ? 0.95 : 1.0;
  const fpsMult = fps === "90" || fps === "120" ? 1.04 : fps === "30" ? 0.96 : 1.0;

  const M = deviceMult * modeMult * verMult * fpsMult;
  const G = deviceMult * gyroBoost * verMult;

  const clamp = (val, min, max) => Math.max(min, Math.min(max, Math.round(val)));

  const cam = {
    tppNo: clamp(122 * M, 85, 165),
    fppNo: clamp(106 * M, 75, 150),
    redDot: clamp(62 * M, 40, 85),
    s2x: clamp(38 * M, 25, 58),
    s3x: clamp(28 * M, 18, 46),
    s4x: clamp(21 * M, 14, 36),
    s6x: clamp(15 * M, 10, 26),
    s8x: clamp(12 * M, 8, 22)
  };

  const ads = {
    tppNo: clamp(114 * M, 80, 155),
    fppNo: clamp(98 * M, 70, 140),
    redDot: clamp(64 * M, 42, 92),
    s2x: clamp(41 * M, 28, 62),
    s3x: clamp(32 * M, 20, 50),
    s4x: clamp(24 * M, 15, 40),
    s6x: clamp(16 * M, 10, 28),
    s8x: clamp(13 * M, 8, 24)
  };

  const gyroOn = gyroType !== "Non-Gyro";
  const gyro = {
    tppNo: gyroOn ? clamp(335 * G, 250, 400) : 0,
    fppNo: gyroOn ? clamp(320 * G, 240, 400) : 0,
    redDot: gyroOn ? clamp(340 * G, 260, 400) : 0,
    s2x: gyroOn ? clamp(310 * G, 220, 400) : 0,
    s3x: gyroOn ? clamp(265 * G, 190, 360) : 0,
    s4x: gyroOn ? clamp(220 * G, 150, 310) : 0,
    s6x: gyroOn ? clamp(95 * G, 55, 160) : 0,
    s8x: gyroOn ? clamp(68 * G, 45, 115) : 0
  };

  const adsGyro = {
    tppNo: gyroOn ? clamp(345 * G, 260, 400) : 0,
    fppNo: gyroOn ? clamp(330 * G, 250, 400) : 0,
    redDot: gyroOn ? clamp(355 * G, 270, 400) : 0,
    s2x: gyroOn ? clamp(315 * G, 230, 400) : 0,
    s3x: gyroOn ? clamp(275 * G, 200, 370) : 0,
    s4x: gyroOn ? clamp(235 * G, 165, 325) : 0,
    s6x: gyroOn ? clamp(105 * G, 60, 170) : 0,
    s8x: gyroOn ? clamp(72 * G, 48, 120) : 0
  };

  // Generate unique realistic PUBG Share Code
  const rand4 = () => Math.floor(1000 + Math.random() * 9000);
  const shareCode = `73${Math.floor(10 + Math.random() * 89)}-${rand4()}-${rand4()}-${rand4()}-${Math.floor(100 + Math.random() * 899)}`;

  const resultBox = document.getElementById("sensiResultBox");
  resultBox.style.display = "block";
  resultBox.innerHTML = `
    <div class="sensi-header-banner">
      <div>
        <div style="font-size:0.75rem;color:var(--gold);font-weight:800;letter-spacing:1.5px;">CUSTOM GENERATED PROFILE</div>
        <h3 style="font-size:1.35rem;font-weight:900;">${device} — ${modeTitle}</h3>
        <div style="font-size:0.82rem;color:var(--muted);">${gameVer} • ${fps} FPS • ${gyroType} • ${deviceTier}</div>
      </div>
      <div class="share-code-pill">
        <span>CLOUD CODE</span>
        <strong>${shareCode}</strong>
      </div>
    </div>

    <div class="sensi-tables-grid">
      <div class="sensi-card">
        <h4><i class="fa-solid fa-eye"></i> Camera Sensitivity</h4>
        <div class="s-row"><span>TPP No Scope</span><b>${cam.tppNo}%</b></div>
        <div class="s-row"><span>FPP No Scope</span><b>${cam.fppNo}%</b></div>
        <div class="s-row"><span>Red Dot / Holo</span><b>${cam.redDot}%</b></div>
        <div class="s-row"><span>2x Scope</span><b>${cam.s2x}%</b></div>
        <div class="s-row"><span>3x Scope</span><b>${cam.s3x}%</b></div>
        <div class="s-row"><span>4x Scope</span><b>${cam.s4x}%</b></div>
        <div class="s-row"><span>6x Scope</span><b>${cam.s6x}%</b></div>
        <div class="s-row"><span>8x Scope</span><b>${cam.s8x}%</b></div>
      </div>

      <div class="sensi-card">
        <h4><i class="fa-solid fa-crosshairs"></i> ADS Sensitivity (Spray Control)</h4>
        <div class="s-row"><span>TPP No Scope</span><b>${ads.tppNo}%</b></div>
        <div class="s-row"><span>FPP No Scope</span><b>${ads.fppNo}%</b></div>
        <div class="s-row"><span>Red Dot / Holo</span><b>${ads.redDot}%</b></div>
        <div class="s-row"><span>2x Scope</span><b>${ads.s2x}%</b></div>
        <div class="s-row"><span>3x Scope</span><b>${ads.s3x}%</b></div>
        <div class="s-row"><span>4x Scope</span><b>${ads.s4x}%</b></div>
        <div class="s-row"><span>6x Scope</span><b>${ads.s6x}%</b></div>
        <div class="s-row"><span>8x Scope</span><b>${ads.s8x}%</b></div>
      </div>

      <div class="sensi-card">
        <h4><i class="fa-solid fa-mobile-screen"></i> Gyroscope Sensitivity</h4>
        <div class="s-row"><span>TPP No Scope</span><b>${gyroOn ? gyro.tppNo + "%" : "OFF"}</b></div>
        <div class="s-row"><span>FPP No Scope</span><b>${gyroOn ? gyro.fppNo + "%" : "OFF"}</b></div>
        <div class="s-row"><span>Red Dot / Holo</span><b>${gyroOn ? gyro.redDot + "%" : "OFF"}</b></div>
        <div class="s-row"><span>2x Scope</span><b>${gyroOn ? gyro.s2x + "%" : "OFF"}</b></div>
        <div class="s-row"><span>3x Scope</span><b>${gyroOn ? gyro.s3x + "%" : "OFF"}</b></div>
        <div class="s-row"><span>4x Scope</span><b>${gyroOn ? gyro.s4x + "%" : "OFF"}</b></div>
        <div class="s-row"><span>6x Scope</span><b>${gyroOn ? gyro.s6x + "%" : "OFF"}</b></div>
        <div class="s-row"><span>8x Scope</span><b>${gyroOn ? gyro.s8x + "%" : "OFF"}</b></div>
      </div>

      <div class="sensi-card">
        <h4><i class="fa-solid fa-fire"></i> ADS Gyroscope (Headshot Lock)</h4>
        <div class="s-row"><span>TPP No Scope</span><b>${gyroOn ? adsGyro.tppNo + "%" : "OFF"}</b></div>
        <div class="s-row"><span>FPP No Scope</span><b>${gyroOn ? adsGyro.fppNo + "%" : "OFF"}</b></div>
        <div class="s-row"><span>Red Dot / Holo</span><b>${gyroOn ? adsGyro.redDot + "%" : "OFF"}</b></div>
        <div class="s-row"><span>2x Scope</span><b>${gyroOn ? adsGyro.s2x + "%" : "OFF"}</b></div>
        <div class="s-row"><span>3x Scope</span><b>${gyroOn ? adsGyro.s3x + "%" : "OFF"}</b></div>
        <div class="s-row"><span>4x Scope</span><b>${gyroOn ? adsGyro.s4x + "%" : "OFF"}</b></div>
        <div class="s-row"><span>6x Scope</span><b>${gyroOn ? adsGyro.s6x + "%" : "OFF"}</b></div>
        <div class="s-row"><span>8x Scope</span><b>${gyroOn ? adsGyro.s8x + "%" : "OFF"}</b></div>
      </div>
    </div>

    <div class="sensi-device-tip">
      <b><i class="fa-solid fa-wrench"></i> Recommended Graphics & Controls for ${device}:</b>
      Graphics: <b>Smooth</b> | Frame Rate: <b>${fps} FPS (Max)</b> | Style: <b>Colorful / Classic</b> | Anti-Aliasing: <b>Close (Zero Lag)</b> | Auto-Adjust Graphics: <b>Disable</b> | Aim Assist: <b>ON</b> | Joystick Size: <b>72% - 85%</b>.
    </div>

    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px;">
      <button class="btn btn-primary" onclick="copyPubgSensi()"><i class="fa-regular fa-copy"></i> Copy Full Sensitivity</button>
      <button class="btn btn-green" onclick="sharePubgSensiWA()"><i class="fa-brands fa-whatsapp"></i> Share on WhatsApp</button>
    </div>
  `;

  lastGeneratedSensiText = `🔥 IB DIGITAL CHEAP — PUBG PRO SENSITIVITY 🔥
📱 Device: ${device} (${gameVer} | ${fps} FPS | ${gyroType})
🎯 Mode: ${modeTitle}
🔑 Code: ${shareCode}

[CAMERA] TPP:${cam.tppNo}% | RedDot:${cam.redDot}% | 2x:${cam.s2x}% | 3x:${cam.s3x}% | 4x:${cam.s4x}% | 6x:${cam.s6x}% | 8x:${cam.s8x}%
[ADS] TPP:${ads.tppNo}% | RedDot:${ads.redDot}% | 2x:${ads.s2x}% | 3x:${ads.s3x}% | 4x:${ads.s4x}% | 6x:${ads.s6x}% | 8x:${ads.s8x}%
[GYRO] ${gyroOn ? `TPP:${gyro.tppNo}% | RedDot:${gyro.redDot}% | 3x:${gyro.s3x}% | 4x:${gyro.s4x}% | 6x:${gyro.s6x}%` : "OFF (Non-Gyro)"}
[ADS GYRO] ${gyroOn ? `TPP:${adsGyro.tppNo}% | RedDot:${adsGyro.redDot}% | 3x:${adsGyro.s3x}% | 4x:${adsGyro.s4x}%` : "OFF"}`;

  if (typeof playTone === "function") playTone(880, 0.12, "triangle");
  resultBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function copyPubgSensi() {
  if (!lastGeneratedSensiText) return;
  navigator.clipboard.writeText(lastGeneratedSensiText).then(() => {
    if (typeof showQuickNotice === "function") showQuickNotice("Full PUBG Sensitivity Copied!");
    if (typeof playTone === "function") playTone(920, 0.08, "sine");
  });
}

function sharePubgSensiWA() {
  if (!lastGeneratedSensiText) return;
  window.open(`https://wa.me/?text=${encodeURIComponent(lastGeneratedSensiText)}`, "_blank");
}

// ================= INTERACTIVE HEADSHOT REACTION TRAINER =================
let reactionState = "idle"; // idle, waiting, ready
let reactionStart = 0;
let reactionTimer = null;

function handleReactionClick() {
  const pad = document.getElementById("reactionPad");
  const out = document.getElementById("reactionResult");
  if (!pad) return;

  if (reactionState === "idle") {
    reactionState = "waiting";
    pad.style.background = "linear-gradient(135deg, #b91c1c, #7f1d1d)";
    pad.innerHTML = `<i class="fa-solid fa-hourglass-half"></i> WAIT FOR GREEN TARGET...`;
    const delay = 1500 + Math.random() * 2500;
    reactionTimer = setTimeout(() => {
      reactionState = "ready";
      reactionStart = performance.now();
      pad.style.background = "linear-gradient(135deg, #16a34a, #00e676)";
      pad.innerHTML = `<i class="fa-solid fa-crosshairs"></i> HEADSHOT NOW! TAP!`;
      if (typeof playTone === "function") playTone(980, 0.09, "triangle");
    }, delay);
  } else if (reactionState === "waiting") {
    clearTimeout(reactionTimer);
    reactionState = "idle";
    pad.style.background = "rgba(255,255,255,0.08)";
    pad.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> Too Early! Tap to Retry`;
  } else if (reactionState === "ready") {
    const ms = Math.round(performance.now() - reactionStart);
    reactionState = "idle";
    pad.style.background = "linear-gradient(135deg, #f59e0b, #b45309)";
    let rank = ms < 210 ? "🔥 CONQUEROR GOD REFLEX!" : ms < 290 ? "⚡ ACE DOMINATOR REFLEX!" : "🎯 GOOD — PRACTICE MORE!";
    pad.innerHTML = `${ms} ms — Tap to Test Again`;
    out.innerHTML = `Your Headshot Reaction: <b style="color:var(--gold);">${ms} ms</b> — ${rank}`;
    if (typeof playTone === "function") playTone(760, 0.1, "sine");
  }
}

// ================= 3-MODE PUBG COMPANION AI BOT =================
let pubgBotMode = "pro"; // pro, friendly, fun
let pubgBotBusy = false;

function setPubgBotMode(mode, btnEl) {
  pubgBotMode = mode;
  document.querySelectorAll(".pbot-mode-btn").forEach((b) => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");

  const label =
    mode === "pro"
      ? "🎯 Pro Headshot & Tactical Mode Active! Mujhse joystick, jiggle, recoil, ya headshot tips poochein."
      : mode === "friendly"
      ? "🤝 Friendly Mode Active! Yaar jo dil chahe pooch — game, mobile, study, ya koi bhi casual baat!"
      : "😂 Fun & Roast Mode Active! Tayyar ho jao PUBG jokes, squad roast aur full gaming masti ke liye!";

  appendPubgBotMsg(label, false);
  if (typeof playTone === "function") playTone(680, 0.07, "triangle");
}

function appendPubgBotMsg(html, isUser = false) {
  const log = document.getElementById("pubgBotLog");
  if (!log) return;
  const div = document.createElement("div");
  div.className = isUser ? "user-msg" : "bot-msg";
  div.innerHTML = html;
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
}

function sendPubgBotMsg(preset = null) {
  if (pubgBotBusy) return;
  const input = document.getElementById("pubgBotInput");
  const raw = (preset !== null ? preset : input.value).trim();
  if (!raw) return;
  if (preset === null) input.value = "";

  pubgBotBusy = true;
  appendPubgBotMsg(raw, true);
  if (typeof playTone === "function") playTone(520, 0.05, "sine");

  const q = raw.toLowerCase();
  let reply = "";

  if (pubgBotMode === "fun") {
    const jokes = [
      "😂 Bhai jab banda samne aata hai aur aapka net 968ms ho jaye — us waqt sensitivity nahi, sirf dua kaam aati hai!",
      "🔥 Squad mate: 'Bhai revive de, 1 HP hai!' — Main: *Loot box check karte hue* 'Ruk ja bhai pehle M4 ki skin dekh loon!' 💀",
      "🤣 Bot lobby mein 15 kills maar ke khud ko Jonathan samajhne walon ko salaam! Chalo ab Pro Mode mein aa kar asli Conqueror bante hain!",
      "🎯 Enemy ne headshot maara? Koi nahi bhai, bol do 'Screen geeli thi, touch nahi chala!' Classic Pakistani excuse! 😂"
    ];
    if (q.includes("joke") || q.includes("funny") || q.includes("roast")) {
      reply = jokes[Math.floor(Math.random() * jokes.length)];
    } else if (q.includes("bot") || q.includes("noob")) {
      reply = "😂 Arre bhai bot mat bolo, warna Pochinki mein pan se knock kar doon ga! Bolo kya scene hai?";
    } else {
      reply = jokes[Math.floor(Math.random() * jokes.length)] + `<br><span style="color:var(--gold);">Tip:</span> Serious tips ke liye upar <b>Pro Tips</b> mode on kar lo!`;
    }
  } else if (pubgBotMode === "friendly") {
    if (q.includes("salam") || q.includes("hello") || q.includes("hi") || q.includes("kaise")) {
      reply = "Wa-Alaikum-Assalam mere bhai! 🤗 Main bilkul theek, tu suna kya haal hai? Aaj kitne Chicken Dinner nikaalne hain?";
    } else if (q.includes("phone") || q.includes("mobile") || q.includes("device") || q.includes("lag")) {
      reply = "Yaar agar mobile garam ya lag hota hai to: 1) Graphics hamesha <b>Smooth + Max FPS</b> rakho, 2) Charging par mat khelo, 3) Background apps aur Anti-Aliasing band rakho. Smooth makkhan chalegi!";
    } else if (q.includes("uc") || q.includes("cheap") || q.includes("royal pass")) {
      reply = `Sasti aur 100% safe PUBG UC chahiye to upar <b>Back to Portal → Digital Store</b> mein jao ya seedha WhatsApp (+92 315 6373430) par order karo!`;
    } else {
      reply = `Bilkul bhai! "${raw}" ke baare mein mera dostana mashwara yeh hai ke consistent practice rakho, apni sensitivity roz-roz change mat karo (ek hi code 7 din use karo), aur hamesha cool mind se khelo. Aur koi sawal hai to be-jhijhak pooch! 🤝`;
    }
  } else {
    // PRO HEADSHOT & TACTICAL MODE
    if (q.includes("joystick") || q.includes("jiggle") || q.includes("movement")) {
      reply = `<b>🕹️ Pro Joystick & Jiggle Setup:</b><br>1) Joystick size <b>72% - 85%</b> rakho (chota joystick fast jiggle deta hai, lekin agar thumb slip ho to 85% best hai).<br>2) Sprint Sensitivity <b>85% - 100%</b> rakho.<br>3) Samne banda aaye to <b>Left-Right fast jiggle</b> (chote steps) karo aur crosshair hamesha enemy ke head level par lock rakho!`;
    } else if (q.includes("headshot") || q.includes("aim") || q.includes("crosshair")) {
      reply = `<b>🎯 Instant Headshot Formula:</b><br>1) Crosshair hamesha zameen par nahi, <b>enemy ke head level</b> par rakho (teammate ke sar se height measure karo).<br>2) Close range mein <b>Hip-Fire + Aim Assist ON</b> + slight upward drag.<br>3) Mid-range mein pehle <b>Crouch</b> karo phir scope kholo — 40% recoil khatam aur seedhe headshots connect honge!`;
    } else if (q.includes("recoil") || q.includes("spray") || q.includes("m4")) {
      reply = `<b>🔥 Zero-Recoil Spray Secret:</b><br>1) M416 par <b>Compensator + Vertical/Half Grip + Tactical Stock</b> lagao.<br>2) 6x ko adjust kar ke <b>3x</b> banao.<br>3) Firing ke waqt <b>Crouch</b> zaroor karo aur ADS Gyro 3x ko 250%-280% par set karo!`;
    } else if (q.includes("close") || q.includes("1v4") || q.includes("rush") || q.includes("banda")) {
      reply = `<b>⚔️ Close-Range 1v4 Clutch Tips:</b><br>1) Hamesha <b>Right-Hand Peek (TPP Advantage)</b> lo.<br>2) Ek bande ko knock karte hi foran position change (reposition) karo.<br>3) Pre-fire start karo jab enemy corner se nikalne wala ho — UMP45 (Laser Sight) ya Beryl/DBS best hai!`;
    } else if (q.includes("muzzle") || q.includes("grip") || q.includes("gun")) {
      reply = `<b>🔫 Best Headshot Muzzles:</b><br>• AR (M416 / AKM / Beryl): <b>Compensator</b> (#1 for headshots)<br>• SMG (UMP45): <b>Laser Sight + Suppressor/Compensator</b><br>• Sniper (AWM / M24): <b>Suppressor + Cheek Pad</b><br>Neeche <b>Gunsmith Lab</b> mein har gun ki detail dekho!`;
    } else {
      reply = `<b>🎯 Pro Tactical Advice:</b><br>Headshots aur smooth gameplay ke liye:<br>1) Upar apni exact device daal kar custom Sensitivity generate karo.<br>2) Training Ground mein roz 10 min <b>Red Dot + 3x headshot tracking</b> practice karo.<br>3) Mujhse specific pooch sakte ho: <i>"Joystick kaise set karein"</i>, <i>"Headshot kaise marein"</i>, ya <i>"Close range tips"</i>!`;
    }
  }

  setTimeout(() => {
    appendPubgBotMsg(reply, false);
    if (typeof playTone === "function") playTone(780, 0.07, "triangle");
    pubgBotBusy = false;
  }, 90);
}
