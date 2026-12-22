// IB Digital Cheap v4 — PLAYABLE PUBG TDM WAREHOUSE ARENA ENGINE

const TDM_GUNS = {
  m416: { name: "M416", dmg: 38, hsMult: 2.2, mag: 30, rpm: 110, reloadMs: 1300, pitch: 210, noise: 0.11 },
  akm:  { name: "AKM",  dmg: 48, hsMult: 2.3, mag: 30, rpm: 140, reloadMs: 1500, pitch: 145, noise: 0.14 },
  ump:  { name: "UMP45",dmg: 34, hsMult: 2.0, mag: 25, rpm: 95,  reloadMs: 1100, pitch: 290, noise: 0.09 },
  awm:  { name: "AWM",  dmg: 100,hsMult: 3.0, mag: 5,  rpm: 750, reloadMs: 1800, pitch: 95,  noise: 0.24 },
  dbs:  { name: "DBS",  dmg: 88, hsMult: 2.0, mag: 14, rpm: 420, reloadMs: 1600, pitch: 110, noise: 0.20 }
};

const TDM_DIFFICULTY = {
  easy:      { label: "EASY",      spawnMs: 1500, enemySpeed: 1.0, enemyFireMs: 2400, enemyDmg: 7,  maxEnemies: 3 },
  normal:    { label: "NORMAL",    spawnMs: 1150, enemySpeed: 1.5, enemyFireMs: 1700, enemyDmg: 11, maxEnemies: 4 },
  hard:      { label: "HARD",      spawnMs: 850,  enemySpeed: 2.1, enemyFireMs: 1200, enemyDmg: 15, maxEnemies: 5 },
  conqueror: { label: "CONQUEROR", spawnMs: 650,  enemySpeed: 2.8, enemyFireMs: 850,  enemyDmg: 20, maxEnemies: 6 }
};

let tdmCanvas, tdmCtx;
let tdmRunning = false;
let tdmDiffKey = "normal";
let tdmGunKey = "m416";
let tdmAmmo = 30;
let tdmReloading = false;
let tdmHP = 100;
let tdmBlueScore = 0;
let tdmRedScore = 0;
let tdmHeadshots = 0;
let tdmTimeLeft = 90;
let tdmEnemies = [];
let tdmEffects = [];
let tdmLastShot = 0;
let tdmRafId = null;
let tdmSpawnTimer = null;
let tdmClockTimer = null;
let tdmCrosshair = { x: 320, y: 190 };

// Realistic Web Audio Gun & Tactical SFX
function playGunSFX(gunKey) {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) audioCtx = new AudioCtx();
    const g = TDM_GUNS[gunKey] || TDM_GUNS.m416;
    const now = audioCtx.currentTime;

    // White noise burst (gunshot crack)
    const bufferSize = Math.floor(audioCtx.sampleRate * g.noise);
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.28));
    }
    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(g.pitch * 4, now);

    const nGain = audioCtx.createGain();
    nGain.gain.setValueAtTime(0.32, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + g.noise);

    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(audioCtx.destination);
    noise.start(now);

    // Low punch thump
    const osc = audioCtx.createOscillator();
    const oGain = audioCtx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(g.pitch, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.09);
    oGain.gain.setValueAtTime(0.24, now);
    oGain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(oGain);
    oGain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.1);
  } catch (e) {}
}

function playReloadSFX() {
  playTone(320, 0.08, "square", 0.07);
  setTimeout(() => playTone(480, 0.09, "triangle", 0.08), 240);
  setTimeout(() => playTone(640, 0.08, "sine", 0.08), 520);
}

function playHeadshotSFX() {
  playTone(1180, 0.09, "triangle", 0.13);
  setTimeout(() => playTone(1560, 0.12, "sine", 0.12), 70);
}

function playSwitchGunSFX() {
  playTone(260, 0.06, "sawtooth", 0.07);
  setTimeout(() => playTone(520, 0.07, "triangle", 0.08), 65);
}

function selectTdmDifficulty(diff, btnEl) {
  tdmDiffKey = diff;
  document.querySelectorAll(".tdm-diff-btn").forEach((b) => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
  playTone(620, 0.07, "sine");
  if (tdmRunning) startTdmMatch();
}

function selectTdmGun(gunKey, btnEl) {
  if (!TDM_GUNS[gunKey]) return;
  tdmGunKey = gunKey;
  tdmReloading = false;
  tdmAmmo = TDM_GUNS[gunKey].mag;
  document.querySelectorAll(".tdm-gun-btn").forEach((b) => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
  playSwitchGunSFX();
  updateTdmHud();
  addTdmKillFeed(`🔫 Switched to <b>${TDM_GUNS[gunKey].name}</b>`);
}

function reloadTdmGun() {
  if (tdmReloading) return;
  const gun = TDM_GUNS[tdmGunKey];
  if (tdmAmmo === gun.mag) return;
  tdmReloading = true;
  playReloadSFX();
  updateTdmHud();
  setTimeout(() => {
    tdmAmmo = gun.mag;
    tdmReloading = false;
    updateTdmHud();
  }, gun.reloadMs);
}

function addTdmKillFeed(html) {
  const feed = document.getElementById("tdmKillFeed");
  if (!feed) return;
  const item = document.createElement("div");
  item.className = "kill-feed-item";
  item.innerHTML = html;
  feed.prepend(item);
  while (feed.children.length > 4) feed.removeChild(feed.lastChild);
}

function updateTdmHud() {
  const gun = TDM_GUNS[tdmGunKey];
  const elBlue = document.getElementById("tdmBlueScore");
  const elRed = document.getElementById("tdmRedScore");
  const elTime = document.getElementById("tdmTimeLeft");
  const elAmmo = document.getElementById("tdmAmmoLabel");
  const elHp = document.getElementById("tdmHpBar");
  const elHpTxt = document.getElementById("tdmHpText");
  const elHs = document.getElementById("tdmHsCount");

  if (elBlue) elBlue.textContent = tdmBlueScore;
  if (elRed) elRed.textContent = tdmRedScore;
  if (elTime) elTime.textContent = `${tdmTimeLeft}s`;
  if (elAmmo) elAmmo.textContent = tdmReloading ? "RELOADING..." : `${gun.name} | ${tdmAmmo} / ${gun.mag}`;
  if (elHp) elHp.style.width = `${Math.max(0, tdmHP)}%`;
  if (elHpTxt) elHpTxt.textContent = `${Math.max(0, tdmHP)} HP`;
  if (elHs) elHs.textContent = tdmHeadshots;
}

function spawnTdmEnemy() {
  if (!tdmCanvas || !tdmRunning) return;
  const cfg = TDM_DIFFICULTY[tdmDiffKey];
  if (tdmEnemies.length >= cfg.maxEnemies) return;

  const w = tdmCanvas.width;
  const h = tdmCanvas.height;
  const lanes = [h * 0.44, h * 0.56, h * 0.67];
  const y = lanes[Math.floor(Math.random() * lanes.length)];
  const fromLeft = Math.random() > 0.5;

  tdmEnemies.push({
    x: fromLeft ? 45 : w - 45,
    y: y,
    vx: (fromLeft ? 1 : -1) * (cfg.enemySpeed + Math.random() * 0.9),
    hp: 100,
    maxHp: 100,
    lastShot: performance.now() + Math.random() * 700,
    scale: y > h * 0.6 ? 1.15 : y > h * 0.5 ? 0.95 : 0.78
  });
}

function fireTdmAt(x, y) {
  if (!tdmRunning) return;
  if (tdmReloading) return;
  const gun = TDM_GUNS[tdmGunKey];
  const now = performance.now();
  if (now - tdmLastShot < gun.rpm) return;

  if (tdmAmmo <= 0) {
    reloadTdmGun();
    return;
  }

  tdmLastShot = now;
  tdmAmmo -= 1;
  playGunSFX(tdmGunKey);

  // Muzzle flash & bullet impact effect
  tdmEffects.push({ x, y, life: 12, text: "", color: "#ffd700", ring: true });

  // Check enemy hit (Head hitbox vs Body hitbox)
  for (let i = tdmEnemies.length - 1; i >= 0; i--) {
    const e = tdmEnemies[i];
    const headR = 13 * e.scale;
    const headX = e.x;
    const headY = e.y - 34 * e.scale;
    const bodyW = 28 * e.scale;
    const bodyH = 42 * e.scale;

    const distHead = Math.hypot(x - headX, y - headY);
    const hitBody = x >= e.x - bodyW / 2 && x <= e.x + bodyW / 2 && y >= e.y - 22 * e.scale && y <= e.y + bodyH / 2;

    if (distHead <= headR + 6) {
      const dmg = Math.round(gun.dmg * gun.hsMult);
      e.hp -= dmg;
      tdmEffects.push({ x: headX, y: headY - 10, life: 28, text: `HEADSHOT -${dmg}`, color: "#ff3d00", ring: false });
      playHeadshotSFX();
      if (e.hp <= 0) {
        tdmEnemies.splice(i, 1);
        tdmBlueScore += 1;
        tdmHeadshots += 1;
        addTdmKillFeed(`🎯 <b style="color:#00e676;">YOU</b> [${gun.name} HEADSHOT] Red Bot`);
        checkTdmWin();
      }
      break;
    } else if (hitBody) {
      e.hp -= gun.dmg;
      tdmEffects.push({ x, y: y - 8, life: 22, text: `-${gun.dmg}`, color: "#ffffff", ring: false });
      playTone(420, 0.04, "sine", 0.06);
      if (e.hp <= 0) {
        tdmEnemies.splice(i, 1);
        tdmBlueScore += 1;
        addTdmKillFeed(`💥 <b style="color:#00e5ff;">YOU</b> [${gun.name}] Red Bot`);
        checkTdmWin();
      }
      break;
    }
  }

  if (tdmAmmo === 0) reloadTdmGun();
  updateTdmHud();
}

function checkTdmWin() {
  if (tdmBlueScore >= 40) {
    endTdmMatch("🏆 VICTORY! WINNER WINNER CHICKEN DINNER!");
  } else if (tdmRedScore >= 40) {
    endTdmMatch("💀 DEFEAT! RED TEAM WON — REMATCH!");
  }
}

function endTdmMatch(title) {
  tdmRunning = false;
  clearInterval(tdmSpawnTimer);
  clearInterval(tdmClockTimer);
  cancelAnimationFrame(tdmRafId);
  const overlay = document.getElementById("tdmOverlay");
  if (overlay) {
    overlay.style.display = "flex";
    overlay.innerHTML = `
      <h2 style="font-size:1.7rem;color:var(--gold);text-align:center;">${title}</h2>
      <p style="color:#fff;font-size:1rem;">Final Score: <b style="color:#00e5ff;">BLUE ${tdmBlueScore}</b> vs <b style="color:#ff3d00;">RED ${tdmRedScore}</b> • Headshots: <b style="color:var(--gold);">${tdmHeadshots}</b></p>
      <button class="btn btn-gold" onclick="startTdmMatch()"><i class="fa-solid fa-rotate-right"></i> PLAY TDM AGAIN</button>
    `;
  }
  playTone(880, 0.2, "triangle", 0.12);
}

function drawTdmScene() {
  if (!tdmCtx || !tdmCanvas) return;
  const w = tdmCanvas.width;
  const h = tdmCanvas.height;
  const ctx = tdmCtx;

  // Warehouse Sky & Arena Floor
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.45);
  skyGrad.addColorStop(0, "#101626");
  skyGrad.addColorStop(1, "#1e293b");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h * 0.45);

  const floorGrad = ctx.createLinearGradient(0, h * 0.45, 0, h);
  floorGrad.addColorStop(0, "#242938");
  floorGrad.addColorStop(1, "#0f111a");
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, h * 0.45, w, h * 0.55);

  // Warehouse Crates / Containers (Tactical Cover)
  ctx.fillStyle = "#334155";
  ctx.fillRect(w * 0.08, h * 0.34, w * 0.18, h * 0.22);
  ctx.strokeStyle = "#475569";
  ctx.strokeRect(w * 0.08, h * 0.34, w * 0.18, h * 0.22);

  ctx.fillStyle = "#7f1d1d";
  ctx.fillRect(w * 0.72, h * 0.32, w * 0.2, h * 0.24);
  ctx.strokeStyle = "#ef4444";
  ctx.strokeRect(w * 0.72, h * 0.32, w * 0.2, h * 0.24);

  ctx.fillStyle = "#78350f";
  ctx.fillRect(w * 0.41, h * 0.38, w * 0.18, h * 0.15);

  // Update & Draw Enemies
  const now = performance.now();
  const cfg = TDM_DIFFICULTY[tdmDiffKey];

  for (let i = tdmEnemies.length - 1; i >= 0; i--) {
    const e = tdmEnemies[i];
    e.x += e.vx;
    if (e.x < 35 || e.x > w - 35) e.vx *= -1;

    // Enemy shoots player
    if (now - e.lastShot > cfg.enemyFireMs) {
      e.lastShot = now;
      tdmHP -= cfg.enemyDmg;
      tdmEffects.push({ x: e.x, y: e.y - 10, life: 10, text: "", color: "#ff1e42", ring: true });
      if (tdmHP <= 0) {
        tdmRedScore += 1;
        tdmHP = 100;
        addTdmKillFeed(`💀 <b style="color:#ff3d00;">Red Bot</b> eliminated YOU — Respawned!`);
        checkTdmWin();
      }
      updateTdmHud();
    }

    const s = e.scale;
    // Shadow
    ctx.fillStyle = "rgba(0,0,0,0.45)";
    ctx.beginPath();
    ctx.ellipse(e.x, e.y + 24 * s, 16 * s, 5 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    // Body (Tactical Red Vest)
    ctx.fillStyle = "#dc2626";
    ctx.fillRect(e.x - 13 * s, e.y - 20 * s, 26 * s, 36 * s);

    // Helmet / Head (Gold Target Ring for Headshots!)
    ctx.fillStyle = "#1e293b";
    ctx.beginPath();
    ctx.arc(e.x, e.y - 34 * s, 12 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#ffc400";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Enemy HP Bar
    ctx.fillStyle = "rgba(0,0,0,0.65)";
    ctx.fillRect(e.x - 20 * s, e.y - 54 * s, 40 * s, 5);
    ctx.fillStyle = "#00e676";
    ctx.fillRect(e.x - 20 * s, e.y - 54 * s, 40 * s * (e.hp / e.maxHp), 5);
  }

  // Draw Hit Effects & Floating Damage
  for (let i = tdmEffects.length - 1; i >= 0; i--) {
    const fx = tdmEffects[i];
    fx.life -= 1;
    if (fx.ring) {
      ctx.strokeStyle = fx.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(fx.x, fx.y, (14 - fx.life) * 2.2, 0, Math.PI * 2);
      ctx.stroke();
    }
    if (fx.text) {
      ctx.fillStyle = fx.color;
      ctx.font = "bold 13px 'Space Grotesk', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(fx.text, fx.x, fx.y - (28 - fx.life) * 0.7);
    }
    if (fx.life <= 0) tdmEffects.splice(i, 1);
  }

  // Tactical Crosshair
  ctx.strokeStyle = "#00e676";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(tdmCrosshair.x, tdmCrosshair.y, 14, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(tdmCrosshair.x - 20, tdmCrosshair.y);
  ctx.lineTo(tdmCrosshair.x + 20, tdmCrosshair.y);
  ctx.moveTo(tdmCrosshair.x, tdmCrosshair.y - 20);
  ctx.lineTo(tdmCrosshair.x, tdmCrosshair.y + 20);
  ctx.stroke();

  if (tdmRunning) {
    tdmRafId = requestAnimationFrame(drawTdmScene);
  }
}

function startTdmMatch() {
  tdmCanvas = document.getElementById("tdmCanvas");
  if (!tdmCanvas) return;
  tdmCtx = tdmCanvas.getContext("2d");

  tdmRunning = true;
  tdmBlueScore = 0;
  tdmRedScore = 0;
  tdmHeadshots = 0;
  tdmHP = 100;
  tdmTimeLeft = 90;
  tdmAmmo = TDM_GUNS[tdmGunKey].mag;
  tdmReloading = false;
  tdmEnemies = [];
  tdmEffects = [];

  const overlay = document.getElementById("tdmOverlay");
  if (overlay) overlay.style.display = "none";

  clearInterval(tdmSpawnTimer);
  clearInterval(tdmClockTimer);
  cancelAnimationFrame(tdmRafId);

  const cfg = TDM_DIFFICULTY[tdmDiffKey];
  spawnTdmEnemy();
  spawnTdmEnemy();
  tdmSpawnTimer = setInterval(spawnTdmEnemy, cfg.spawnMs);
  tdmClockTimer = setInterval(() => {
    if (!tdmRunning) return;
    tdmTimeLeft -= 1;
    updateTdmHud();
    if (tdmTimeLeft <= 0) {
      endTdmMatch(tdmBlueScore >= tdmRedScore ? "🏆 TIME UP — BLUE TEAM WINS!" : "💀 TIME UP — RED TEAM WINS!");
    }
  }, 1000);

  updateTdmHud();
  addTdmKillFeed(`🔥 TDM Match Started (${cfg.label}) — Target: 40 Kills!`);
  drawTdmScene();
}

function stopTdmMatch() {
  tdmRunning = false;
  clearInterval(tdmSpawnTimer);
  clearInterval(tdmClockTimer);
  cancelAnimationFrame(tdmRafId);
}

function initTdmControls() {
  const canvas = document.getElementById("tdmCanvas");
  if (!canvas) return;

  const getPos = (e) => {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: ((clientX - rect.left) / rect.width) * canvas.width,
      y: ((clientY - rect.top) / rect.height) * canvas.height
    };
  };

  canvas.addEventListener("mousemove", (e) => {
    tdmCrosshair = getPos(e);
  });

  canvas.addEventListener("mousedown", (e) => {
    const pos = getPos(e);
    tdmCrosshair = pos;
    fireTdmAt(pos.x, pos.y);
  });

  canvas.addEventListener("touchstart", (e) => {
    e.preventDefault();
    const pos = getPos(e);
    tdmCrosshair = pos;
    fireTdmAt(pos.x, pos.y);
  }, { passive: false });
}
