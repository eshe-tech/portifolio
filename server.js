const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const UPLOADS_DIR = path.join(ROOT, "uploads");
const GALLERY_FILE = path.join(UPLOADS_DIR, "gallery.json");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".pdf": "application/pdf"
};

function ensureStorage() {
  if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  if (!fs.existsSync(GALLERY_FILE)) {
    fs.writeFileSync(GALLERY_FILE, JSON.stringify({ profilePhoto: "", certifications: [] }, null, 2));
  }
}

function readGallery() {
  ensureStorage();
  try {
    return JSON.parse(fs.readFileSync(GALLERY_FILE, "utf8"));
  } catch {
    return { profilePhoto: "", certifications: [] };
  }
}

function writeGallery(data) {
  ensureStorage();
  fs.writeFileSync(GALLERY_FILE, JSON.stringify(data, null, 2));
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 20 * 1024 * 1024) {
        reject(new Error("Payload too large"));
        req.destroy();
      }
    });
    req.on("end", () => {
      try {
        resolve(JSON.parse(raw || "{}"));
      } catch (err) {
        reject(err);
      }
    });
    req.on("error", reject);
  });
}

function saveDataUrl(dataUrl, baseName) {
  const match = /^data:([^;]+);base64,(.+)$/.exec(dataUrl || "");
  if (!match) return null;
  const mime = match[1].toLowerCase();
  const extMap = {
    "image/jpeg": ".jpg",
    "image/jpg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
    "image/gif": ".gif",
    "application/pdf": ".pdf"
  };
  const ext = extMap[mime] || ".bin";
  const fileName = `${baseName}${ext}`;
  const fullPath = path.join(UPLOADS_DIR, fileName);
  fs.writeFileSync(fullPath, Buffer.from(match[2], "base64"));
  return { relPath: `uploads/${fileName}`, mime };
}

function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
}

const server = http.createServer(async (req, res) => {
  const urlPath = decodeURIComponent(req.url.split("?")[0]);

  // Local PC API endpoints
  if (req.method === "GET" && urlPath === "/api/capabilities") {
    return sendJson(res, 200, { canEdit: true });
  }

  if (req.method === "POST" && urlPath === "/api/profile-photo") {
    try {
      const { dataUrl } = await readJsonBody(req);
      const saved = saveDataUrl(dataUrl, `profile-${Date.now()}`);
      if (!saved) return sendJson(res, 400, { error: "Invalid image data" });

      const gallery = readGallery();
      if (gallery.profilePhoto && gallery.profilePhoto.startsWith("uploads/")) {
        const oldFile = path.join(ROOT, gallery.profilePhoto);
        if (fs.existsSync(oldFile)) fs.unlinkSync(oldFile);
      }
      gallery.profilePhoto = saved.relPath;
      writeGallery(gallery);
      return sendJson(res, 200, { profilePhoto: saved.relPath });
    } catch (err) {
      return sendJson(res, 500, { error: err.message });
    }
  }

  if (req.method === "POST" && urlPath === "/api/certifications") {
    try {
      const { title, issuer, dataUrl, fileType } = await readJsonBody(req);
      if (!title || !issuer) return sendJson(res, 400, { error: "Title and issuer are required" });

      const id = `cert-${Date.now()}`;
      let filePath = "";
      let resolvedType = fileType || "";

      if (dataUrl) {
        const saved = saveDataUrl(dataUrl, id);
        if (saved) {
          filePath = saved.relPath;
          resolvedType = saved.mime;
        }
      }

      const gallery = readGallery();
      const entry = { id, title, issuer, filePath, fileType: resolvedType };
      gallery.certifications.unshift(entry);
      writeGallery(gallery);
      return sendJson(res, 200, entry);
    } catch (err) {
      return sendJson(res, 500, { error: err.message });
    }
  }

  if (req.method === "DELETE" && urlPath.startsWith("/api/certifications/")) {
    const id = urlPath.replace("/api/certifications/", "");
    const gallery = readGallery();
    const target = gallery.certifications.find((c) => c.id === id);
    if (target?.filePath && target.filePath.startsWith("uploads/")) {
      const full = path.join(ROOT, target.filePath);
      if (fs.existsSync(full)) fs.unlinkSync(full);
    }
    gallery.certifications = gallery.certifications.filter((c) => c.id !== id);
    writeGallery(gallery);
    return sendJson(res, 200, { ok: true });
  }

  // Static file serving
  const safeRel = path.normalize(urlPath === "/" ? "/index.html" : urlPath).replace(/^(\.\.[/\\])+/, "");
  const filePath = path.join(ROOT, safeRel);
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403);
    return res.end("Forbidden");
  }

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404);
      return res.end("Not found");
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
    res.end(content);
  });
});

ensureStorage();
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
