// IB Digital Cheap v5 — GTA VI: VICE NEON RUSH (Heavy 3D Highway Traffic & Mission Engine)

const GTA_CARS = {
  lambo:   { name: "Lamborghini Revuelto", color: "#ff1e42", accent: "#ffd700", topSpeed: 340, accel: 1.35, handling: 1.15, pitch: 115 },
  bmw:     { name: "BMW M4 Competition",   color: "#00e5ff", accent: "#ffffff", topSpeed: 310, accel: 1.2,  handling: 1.3,  pitch: 98 },
  bugatti: { name: "Bugatti Chiron SS",    color: "#7c3aed", accent: "#00e676", topSpeed: 380, accel: 1.5,  handling: 1.05, pitch: 132 },
  hellcat: { name: "Dodge Hellcat SRT",    color: "#ff6b00", accent: "#111111", topSpeed: 325, accel: 1.3,  handling: 1.1,  pitch: 82 }
};

const GTA_MISSIONS = [
  { id: 1, title: "Vice Rain Escape",    targetDist: 1200, targetNear: 3,  reward: "5,000 RP" },
  { id: 2, title: "Midnight Highway Cut",targetDist: 2500, targetNear: 8,  reward: "15,000 RP" },
  { id: 3, title: "Conqueror Nitro Run", targetDist: 4500, targetNear: 15, reward: "50,000 RP" }
];

let gtaCanvas, gtaCtx;
let gtaRunning = false;
let gtaRafId = null;
let gtaCarKey = "lambo";
let gtaWeather = "rain"; // rain, neon, storm
let gtaPlayer = { laneX: 0, speed: 120, nitro: 100, hp: 100, boosting: false };
let gtaKeys = { left: false, right: false, nitro: false, brake: false };
let gtaTraffic = [];
let gtaRainDrops = [];
let gtaRoadOffset = 0;
let gtaDist = 0;
let gtaScore = 0;
let gtaNearMiss = 0;
let gtaMissionIdx = 0;
let gtaLastTime = 0;
let gtaFps = 120;
let gtaSpawnCooldown = 0;

// Leaderboard storage
let gtaLeaderboard = JSON.parse(localStorage.getItem("ib_gta6_lb") || "null") || [
  { name: "Mood Syco", score: 18450, car: "Bugatti Chiron SS" },
  { name: "Vice King", score: 14200, car: "Lamborghini Revuelto" },
  { name: "Neon Drift", score: 9800, car: "BMW M4 Competition" }
];

function saveGtaScore(score) {
  if (score < 200) return;
  gtaLeaderboard.push({
    name: "YOU (" + GTA_CARS[gtaCarKey].name.split(" ")[0] + ")",
    score: Math.round(score),
    car: GTA_CARS[gtaCarKey].name
  });
  gtaLeaderboard.sort((a, b) => b.score - a.score);
  gtaLeaderboard = gtaLeaderboard.slice(0, 5);
  localStorage.setItem("ib_gta6_lb", JSON.stringify(gtaLeaderboard));
  renderGtaLeaderboard();
}

function renderGtaLeaderboard() {
  const el = document.getElementById("gtaLeaderboardList");
  if (!el) return;
  el.innerHTML = gtaLeaderboard
    .map((r, i) => `
      <div class="lb-row">
        <span><b>#${i + 1}</b> ${r.name}</span>
        <span style="color:var(--gold);font-weight:900;">${r.score.toLocaleString()} PTS</span>
      </div>`)
    .join("");
}

// Realistic Car SFX
function playGtaSFX(type) {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) audioCtx = new AudioCtx();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    if (type === "nitro") {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(420, now + 0.25);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(now); osc.stop(now + 0.26);
    } else if (type === "nearmiss") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(760, now);
      osc.frequency.exponentialRampToValueAtTime(1240, now + 0.12);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(now); osc.stop(now + 0.13);
    } else if (type === "crash") {
      osc.type = "square";
      osc.frequency.setValueAtTime(95, now);
      osc.frequency.exponentialRampToValueAtTime(28, now + 0.28);
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(now); osc.stop(now + 0.3);
    } else if (type === "horn") {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(340, now);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(now); osc.stop(now + 0.22);
    }
  } catch (e) {}
}

function selectGtaCar(key, btnEl) {
  if (!GTA_CARS[key]) return;
  gtaCarKey = key;
  document.querySelectorAll(".gta-car-btn").forEach((b) => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
  playGtaSFX("horn");
  updateGtaHud();
}

function selectGtaWeather(w, btnEl) {
  gtaWeather = w;
  document.querySelectorAll(".gta-weather-btn").forEach((b) => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
  playTone(620, 0.06, "sine");
}

function updateGtaHud() {
  const m = GTA_MISSIONS[gtaMissionIdx] || GTA_MISSIONS[GTA_MISSIONS.length - 1];
  const elSpd = document.getElementById("gtaSpeedVal");
  const elScore = document.getElementById("gtaScoreVal");
  const elDist = document.getElementById("gtaDistVal");
  const elNear = document.getElementById("gtaNearVal");
  const elHp = document.getElementById("gtaHpBar");
  const elNitro = document.getElementById("gtaNitroBar");
  const elMission = document.getElementById("gtaMissionText");
  const elFps = document.getElementById("gtaFpsBadge");

  if (elSpd) elSpd.textContent = `${Math.round(gtaPlayer.speed)} KM/H`;
  if (elScore) elScore.textContent = Math.round(gtaScore).toLocaleString();
  if (elDist) elDist.textContent = `${Math.round(gtaDist)}m`;
  if (elNear) elNear.textContent = gtaNearMiss;
  if (elHp) elHp.style.width = `${Math.max(0, gtaPlayer.hp)}%`;
  if (elNitro) elNitro.style.width = `${Math.max(0, gtaPlayer.nitro)}%`;
  if (elMission) elMission.innerHTML = `🎯 <b>MISSION ${m.id}: ${m.title}</b> — ${Math.round(gtaDist)}/${m.targetDist}m • Near Miss: ${gtaNearMiss}/${m.targetNear}`;
  if (elFps) elFps.textContent = `${gtaFps} FPS • ${GTA_CARS[gtaCarKey].name}`;
}

function spawnGtaTraffic() {
  const lanes = [-0.66, -0.22, 0.22, 0.66];
  const laneX = lanes[Math.floor(Math.random() * lanes.length)];
  const colors = ["#ef4444", "#3b82f6", "#f59e0b", "#10b981", "#e2e8f0", "#ec4899"];
  const weaves = Math.random() > 0.62;
  gtaTraffic.push({
    laneX: laneX,
    targetLaneX: weaves ? lanes[Math.floor(Math.random() * lanes.length)] : laneX,
    z: 1.0, // 1.0 = horizon, 0.0 = player plane
    speed: 65 + Math.random() * 55,
    color: colors[Math.floor(Math.random() * colors.length)],
    passed: false
  });
}

function startGtaGame() {
  gtaCanvas = document.getElementById("gtaCanvas");
  if (!gtaCanvas) return;
  gtaCtx = gtaCanvas.getContext("2d");

  gtaRunning = true;
  gtaPlayer = { laneX: 0, speed: 125, nitro: 100, hp: 100, boosting: false };
  gtaTraffic = [];
  gtaDist = 0;
  gtaScore = 0;
  gtaNearMiss = 0;
  gtaMissionIdx = 0;
  gtaLastTime = performance.now();

  // Init rain particles
  gtaRainDrops = [];
  for (let i = 0; i < 95; i++) {
    gtaRainDrops.push({ x: Math.random() * gtaCanvas.width, y: Math.random() * gtaCanvas.height, len: 12 + Math.random() * 14, spd: 11 + Math.random() * 8 });
  }

  const overlay = document.getElementById("gtaOverlay");
  if (overlay) overlay.style.display = "none";

  renderGtaLeaderboard();
  updateGtaHud();
  cancelAnimationFrame(gtaRafId);
  gtaRafId = requestAnimationFrame(gtaLoop);
}

function stopGtaGame() {
  gtaRunning = false;
  cancelAnimationFrame(gtaRafId);
}

function endGtaGame(reason) {
  gtaRunning = false;
  cancelAnimationFrame(gtaRafId);
  saveGtaScore(gtaScore);
  playGtaSFX("crash");

  const overlay = document.getElementById("gtaOverlay");
  if (overlay) {
    overlay.style.display = "flex";
    overlay.innerHTML = `
      <h2 style="font-size:1.75rem;color:var(--accent);text-align:center;">${reason}</h2>
      <p style="color:#fff;font-size:1rem;">Distance: <b style="color:var(--cyan);">${Math.round(gtaDist)}m</b> • Score: <b style="color:var(--gold);">${Math.round(gtaScore).toLocaleString()}</b> • Near Misses: <b style="color:var(--green);">${gtaNearMiss}</b></p>
      <button class="btn btn-primary" onclick="startGtaGame()"><i class="fa-solid fa-rotate-right"></i> DRIVE AGAIN</button>
    `;
  }
}

function gtaLoop(now) {
  if (!gtaRunning || !gtaCtx || !gtaCanvas) return;
  const dt = Math.min(0.05, (now - gtaLastTime) / 1000);
  gtaLastTime = now;
  if (dt > 0) gtaFps = Math.min(360, Math.round(1 / dt));

  const w = gtaCanvas.width;
  const h = gtaCanvas.height;
  const ctx = gtaCtx;
  const car = GTA_CARS[gtaCarKey];

  // Steering & Speed physics
  const steerSpeed = 1.65 * car.handling * dt;
  if (gtaKeys.left) gtaPlayer.laneX = Math.max(-0.82, gtaPlayer.laneX - steerSpeed);
  if (gtaKeys.right) gtaPlayer.laneX = Math.min(0.82, gtaPlayer.laneX + steerSpeed);

  const maxSpd = gtaKeys.nitro && gtaPlayer.nitro > 4 ? car.topSpeed * 1.25 : car.topSpeed;
  if (gtaKeys.brake) {
    gtaPlayer.speed = Math.max(70, gtaPlayer.speed - 240 * dt);
  } else {
    gtaPlayer.speed = Math.min(maxSpd, gtaPlayer.speed + 55 * car.accel * dt);
  }

  if (gtaKeys.nitro && gtaPlayer.nitro > 2) {
    if (!gtaPlayer.boosting) playGtaSFX("nitro");
    gtaPlayer.boosting = true;
    gtaPlayer.nitro = Math.max(0, gtaPlayer.nitro - 28 * dt);
  } else {
    gtaPlayer.boosting = false;
    gtaPlayer.nitro = Math.min(100, gtaPlayer.nitro + 10 * dt);
  }

  gtaDist += (gtaPlayer.speed * dt) * 0.42;
  gtaScore += (gtaPlayer.speed * dt) * (gtaPlayer.boosting ? 2.4 : 1.1);
  gtaRoadOffset = (gtaRoadOffset + gtaPlayer.speed * dt * 0.08) % 1;

  // Check mission progression
  const curM = GTA_MISSIONS[gtaMissionIdx];
  if (curM && gtaDist >= curM.targetDist && gtaNearMiss >= curM.targetNear) {
    gtaScore += 2500;
    playGtaSFX("nearmiss");
    if (gtaMissionIdx < GTA_MISSIONS.length - 1) {
      gtaMissionIdx++;
    }
  }

  // Spawn traffic
  gtaSpawnCooldown -= dt;
  if (gtaSpawnCooldown <= 0 && gtaTraffic.length < 7) {
    spawnGtaTraffic();
    gtaSpawnCooldown = Math.max(0.42, 1.15 - gtaDist / 6000);
  }

  // ================= DRAW 3D PERSPECTIVE VICE CITY HIGHWAY =================
  const horizonY = h * 0.42;

  // Sky Gradient (Vice Neon / Storm)
  const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
  if (gtaWeather === "storm") {
    skyGrad.addColorStop(0, "#05070f");
    skyGrad.addColorStop(1, "#1e1b4b");
  } else if (gtaWeather === "neon") {
    skyGrad.addColorStop(0, "#120624");
    skyGrad.addColorStop(1, "#be185d");
  } else {
    skyGrad.addColorStop(0, "#081021");
    skyGrad.addColorStop(1, "#1e293b");
  }
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, horizonY);

  // Neon City Skyline Silhouette
  ctx.fillStyle = "rgba(10, 12, 24, 0.85)";
  const buildings = [40, 75, 55, 95, 65, 110, 50, 85, 70, 90, 60, 80];
  buildings.forEach((bh, i) => {
    const bx = i * (w / buildings.length);
    ctx.fillRect(bx, horizonY - bh, (w / buildings.length) - 4, bh);
    ctx.fillStyle = i % 2 === 0 ? "rgba(0,229,255,0.45)" : "rgba(255,30,66,0.45)";
    ctx.fillRect(bx + 6, horizonY - bh + 8, 8, 4);
    ctx.fillRect(bx + 20, horizonY - bh + 20, 10, 4);
    ctx.fillStyle = "rgba(10, 12, 24, 0.85)";
  });

  // Ground / Wet Asphalt Glow
  ctx.fillStyle = "#0b0e17";
  ctx.fillRect(0, horizonY, w, h - horizonY);

  // 3D Trapezoid Road
  const roadTopW = w * 0.14;
  const roadBotW = w * 0.96;
  ctx.fillStyle = "#161a26";
  ctx.beginPath();
  ctx.moveTo(w / 2 - roadTopW / 2, horizonY);
  ctx.lineTo(w / 2 + roadTopW / 2, horizonY);
  ctx.lineTo(w / 2 + roadBotW / 2, h);
  ctx.lineTo(w / 2 - roadBotW / 2, h);
  ctx.closePath();
  ctx.fill();

  // Neon Road Guardrails
  ctx.strokeStyle = gtaPlayer.boosting ? "#00e5ff" : "#ff1e42";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(w / 2 - roadTopW / 2, horizonY);
  ctx.lineTo(w / 2 - roadBotW / 2, h);
  ctx.moveTo(w / 2 + roadTopW / 2, horizonY);
  ctx.lineTo(w / 2 + roadBotW / 2, h);
  ctx.stroke();

  // Animated 3D Dashed Lane Lines
  ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
  ctx.lineWidth = 2;
  for (let seg = 0; seg < 10; seg++) {
    const t1 = ((seg + gtaRoadOffset) / 10);
    const t2 = Math.min(1, t1 + 0.05);
    const y1 = horizonY + (h - horizonY) * (t1 * t1);
    const y2 = horizonY + (h - horizonY) * (t2 * t2);
    [-0.44, 0, 0.44].forEach((laneFrac) => {
      const rw1 = roadTopW + (roadBotW - roadTopW) * (t1 * t1);
      const rw2 = roadTopW + (roadBotW - roadTopW) * (t2 * t2);
      ctx.beginPath();
      ctx.moveTo(w / 2 + laneFrac * rw1 * 0.5, y1);
      ctx.lineTo(w / 2 + laneFrac * rw2 * 0.5, y2);
      ctx.stroke();
    });
  }

  // Update & Draw Traffic (sorted far to near)
  gtaTraffic.sort((a, b) => b.z - a.z);
  for (let i = gtaTraffic.length - 1; i >= 0; i--) {
    const t = gtaTraffic[i];
    const relSpd = Math.max(25, gtaPlayer.speed - t.speed);
    t.z -= (relSpd * dt) * 0.0028;

    // Smooth lane weaving
    t.laneX += (t.targetLaneX - t.laneX) * dt * 1.4;

    if (t.z <= -0.08) {
      gtaTraffic.splice(i, 1);
      continue;
    }

    const depth = 1 - t.z; // 0 = horizon, 1 = bottom
    const persp = depth * depth;
    const y = horizonY + (h - horizonY) * persp;
    const roadW = roadTopW + (roadBotW - roadTopW) * persp;
    const x = w / 2 + t.laneX * (roadW * 0.46);
    const carW = 14 + 78 * persp;
    const carH = 10 + 48 * persp;

    // Traffic Car Body
    ctx.fillStyle = t.color;
    ctx.fillRect(x - carW / 2, y - carH, carW, carH);
    // Windshield
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(x - carW * 0.36, y - carH * 0.84, carW * 0.72, carH * 0.32);
    // Taillights
    ctx.fillStyle = "#ff1e42";
    ctx.fillRect(x - carW * 0.44, y - carH * 0.25, carW * 0.22, carH * 0.14);
    ctx.fillRect(x + carW * 0.22, y - carH * 0.25, carW * 0.22, carH * 0.14);

    // Collision / Near Miss Detection near player plane
    if (t.z < 0.12 && t.z > 0.01) {
      const dx = Math.abs(t.laneX - gtaPlayer.laneX);
      if (dx < 0.2) {
        gtaPlayer.hp -= 35;
        gtaTraffic.splice(i, 1);
        playGtaSFX("crash");
        if (gtaPlayer.hp <= 0) {
          endGtaGame("💥 WASTED! VEHICLE WRECKED!");
          return;
        }
      } else if (dx < 0.38 && !t.passed) {
        t.passed = true;
        gtaNearMiss += 1;
        gtaScore += 350;
        playGtaSFX("nearmiss");
      }
    }
  }

  // ================= DRAW PLAYER SUPERCAR =================
  const px = w / 2 + gtaPlayer.laneX * (roadBotW * 0.42);
  const py = h - 22;
  const pw = 96;
  const ph = 54;

  // Underglow Neon
  ctx.fillStyle = gtaPlayer.boosting ? "rgba(0, 229, 255, 0.45)" : "rgba(255, 30, 66, 0.35)";
  ctx.beginPath();
  ctx.ellipse(px, py + 2, pw * 0.62, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  // Supercar Body
  ctx.fillStyle = car.color;
  ctx.beginPath();
  ctx.roundRect(px - pw / 2, py - ph, pw, ph, 10);
  ctx.fill();

  // Racing Stripe & Rear Glass
  ctx.fillStyle = car.accent;
  ctx.fillRect(px - 6, py - ph, 12, ph);
  ctx.fillStyle = "#0b1120";
  ctx.fillRect(px - pw * 0.34, py - ph * 0.85, pw * 0.68, ph * 0.34);

  // Nitro Flames
  if (gtaPlayer.boosting) {
    ctx.fillStyle = "#00e5ff";
    ctx.beginPath();
    ctx.moveTo(px - 22, py);
    ctx.lineTo(px - 14, py + 24 + Math.random() * 14);
    ctx.lineTo(px - 6, py);
    ctx.moveTo(px + 6, py);
    ctx.lineTo(px + 14, py + 24 + Math.random() * 14);
    ctx.lineTo(px + 22, py);
    ctx.fill();
  }

  // ================= RAIN & STORM EFFECTS =================
  if (gtaWeather === "rain" || gtaWeather === "storm") {
    ctx.strokeStyle = "rgba(180, 220, 255, 0.45)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    for (let r of gtaRainDrops) {
      ctx.moveTo(r.x, r.y);
      ctx.lineTo(r.x - 4, r.y + r.len);
      r.y += r.spd * (gtaWeather === "storm" ? 1.5 : 1);
      r.x -= 2;
      if (r.y > h) { r.y = -15; r.x = Math.random() * w; }
    }
    ctx.stroke();
  }

  updateGtaHud();
  gtaRafId = requestAnimationFrame(gtaLoop);
}

// Keyboard & Mobile Touch Controls
function initGtaControls() {
  window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") gtaKeys.left = true;
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") gtaKeys.right = true;
    if (e.key === " " || e.key === "ArrowUp" || e.key === "w" || e.key === "W") gtaKeys.nitro = true;
    if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") gtaKeys.brake = true;
  });
  window.addEventListener("keyup", (e) => {
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") gtaKeys.left = false;
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") gtaKeys.right = false;
    if (e.key === " " || e.key === "ArrowUp" || e.key === "w" || e.key === "W") gtaKeys.nitro = false;
    if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") gtaKeys.brake = false;
  });
}

function setGtaTouch(control, active) {
  gtaKeys[control] = active;
}

function toggleGtaFullscreen() {
  const stage = document.querySelector(".gta-stage-wrap");
  if (!stage) return;
  if (!document.fullscreenElement) {
    if (stage.requestFullscreen) stage.requestFullscreen();
  } else {
    if (document.exitFullscreen) document.exitFullscreen();
  }
}
