const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

// ─── State ────────────────────────────────────────────────────────────────────
const blockedIPs = new Set();
const connectedClients = new Map(); // ip -> { ip, lastSeen, requestCount }

// ─── Middleware ───────────────────────────────────────────────────────────────

// Parse JSON bodies (for admin API calls)
app.use(express.json());

// Track every client + enforce IP block
app.use((req, res, next) => {
  // Grab real IP (works locally and behind proxies)
  const ip =
    req.headers["x-forwarded-for"]?.split(",")[0].trim() ||
    req.socket.remoteAddress;

  // Store / update client record
  const existing = connectedClients.get(ip) || { ip, requestCount: 0 };
  connectedClients.set(ip, {
    ...existing,
    lastSeen: new Date().toISOString(),
    requestCount: existing.requestCount + 1,
  });

  // Block check — skip for admin routes so the admin UI still works
  if (blockedIPs.has(ip) && !req.path.startsWith("/admin")) {
    console.log(`[BLOCKED] ${ip} tried to access ${req.path}`);
    return res
      .status(403)
      .json({ error: "Your IP has been blocked by the server." });
  }

  next();
});

// ─── Serve the client UI ──────────────────────────────────────────────────────
// Serve client.html at the root
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "client.html"));
});

// ─── File listing ─────────────────────────────────────────────────────────────
// Returns a JSON array of filenames available in ./public/
app.get("/files", (req, res) => {
  const publicDir = path.join(__dirname, "public");

  // Create the folder if it doesn't exist yet
  if (!fs.existsSync(publicDir)) fs.mkdirSync(publicDir);

  const files = fs.readdirSync(publicDir).map((name) => {
    const stats = fs.statSync(path.join(publicDir, name));
    return {
      name,
      size: stats.size,
      modified: stats.mtime.toISOString(),
    };
  });

  res.json(files);
});

// ─── File download ────────────────────────────────────────────────────────────
app.get("/files/:filename", (req, res) => {
  const filename = path.basename(req.params.filename); // prevent path traversal
  const filePath = path.join(__dirname, "public", filename);

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: "File not found." });
  }

  console.log(`[DOWNLOAD] ${req.socket.remoteAddress} → ${filename}`);
  res.download(filePath);
});

// ─── Admin API ────────────────────────────────────────────────────────────────

// GET /admin/clients  — list all clients the server has seen
app.get("/admin/clients", (req, res) => {
  const list = Array.from(connectedClients.values()).map((c) => ({
    ...c,
    blocked: blockedIPs.has(c.ip),
  }));
  res.json(list);
});

// GET /admin/blocked  — list blocked IPs
app.get("/admin/blocked", (req, res) => {
  res.json(Array.from(blockedIPs));
});

// POST /admin/block   — block an IP  { "ip": "192.168.1.5" }
app.post("/admin/block", (req, res) => {
  const { ip } = req.body;
  if (!ip) return res.status(400).json({ error: "IP is required." });
  blockedIPs.add(ip);
  console.log(`[ADMIN] Blocked ${ip}`);
  res.json({ message: `${ip} has been blocked.` });
});

// POST /admin/unblock — unblock an IP  { "ip": "192.168.1.5" }
app.post("/admin/unblock", (req, res) => {
  const { ip } = req.body;
  if (!ip) return res.status(400).json({ error: "IP is required." });
  blockedIPs.delete(ip);
  console.log(`[ADMIN] Unblocked ${ip}`);
  res.json({ message: `${ip} has been unblocked.` });
});

// ─── Admin dashboard (simple HTML page served from server) ───────────────────
app.get("/admin", (req, res) => {
  res.sendFile(path.join(__dirname, "admin.html"));
});

// ─── Start ────────────────────────────────────────────────────────────────────
app.listen(PORT, "0.0.0.0", () => {
  console.log(`\n✅  Server running on http://0.0.0.0:${PORT}`);
  console.log(`   Client UI  → http://<YOUR_IP>:${PORT}/`);
  console.log(`   Admin UI   → http://<YOUR_IP>:${PORT}/admin`);
  console.log(`   Put files to share inside the  ./public/  folder\n`);
});
