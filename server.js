const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;
const DEPLOY_DIR = path.join(__dirname, 'deployed_sites');
fs.mkdirSync(DEPLOY_DIR, { recursive: true });

app.use(express.json());

let state = {
  maintenanceMode: false,
  maintenanceTitle: 'SYSTEM UPGRADE IN PROGRESS',
  maintenanceMessage: 'We are deploying legendary 3D upgrades. Back online shortly!',
  fix404: true,
  activeSite: 'ib-mood-syco-live',
  version: 'v1.0.0'
};

// Dynamic multer storage per deployed website name
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const slug = (req.body.siteName || state.activeSite).toLowerCase().replace(/[^a-z0-9-]+/g, '-') || 'default-site';
    const target = path.join(DEPLOY_DIR, slug);
    fs.mkdirSync(target, { recursive: true });
    cb(null, target);
  },
  filename: (req, file, cb) => cb(null, path.basename(file.originalname))
});
const upload = multer({ storage });

// Maintenance Mode Middleware for deployed sites
app.use('/sites/:slug', (req, res, next) => {
  if (state.maintenanceMode) {
    return res.status(503).send(`<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Maintenance Mode</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#050814;color:#f8fafc;font-family:system-ui,sans-serif;text-align:center}.box{padding:2.5rem;border-radius:1.5rem;background:#0f172a;border:1px solid #f59e0b}h1{color:#fbbf24}</style></head><body><div class="box"><div>IB MOOD SYCO // MAINTENANCE MODE</div><h1>${state.maintenanceTitle}</h1><p>${state.maintenanceMessage}</p></div></body></html>`);
  }
  next();
});

// Serve the 3D Deployment Studio Frontend
app.use(express.static(path.join(__dirname, 'public')));

// API: Upload multi-language files & deploy
app.post('/api/deploy', upload.array('files', 50), (req, res) => {
  const slug = (req.body.siteName || state.activeSite).toLowerCase().replace(/[^a-z0-9-]+/g, '-') || 'default-site';
  state.activeSite = slug;
  state.version = req.body.version || state.version;
  res.json({
    ok: true,
    siteName: slug,
    url: `/sites/${slug}/`,
    uploadedCount: (req.files || []).length,
    fix404: state.fix404,
    maintenanceMode: state.maintenanceMode
  });
});

// API: Toggle Maintenance Mode & Update Settings
app.post('/api/maintenance', (req, res) => {
  if (typeof req.body.enabled === 'boolean') state.maintenanceMode = req.body.enabled;
  if (req.body.title) state.maintenanceTitle = String(req.body.title);
  if (req.body.message) state.maintenanceMessage = String(req.body.message);
  res.json({ ok: true, state });
});

// Serve deployed sites with Zero-404 SPA Fallback
app.use('/sites/:slug', (req, res, next) => {
  const siteDir = path.join(DEPLOY_DIR, req.params.slug);
  express.static(siteDir)(req, res, () => {
    if (state.fix404 && fs.existsSync(path.join(siteDir, 'index.html'))) {
      return res.status(200).sendFile(path.join(siteDir, 'index.html'));
    }
    next();
  });
});

// Global Zero-404 Fallback for main studio app
app.get('*', (req, res) => {
  res.status(200).sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`IB MOOD SYCO by development deploy running on http://localhost:${PORT}`);
});
