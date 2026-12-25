const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const root = __dirname, host = "127.0.0.1", port = 4317;
const origin = `http://${host}:${port}`;
const routes = new Set(["speech-to-text", "text-to-speech", "translate"]);
function readKey() { try { const line = fs.readFileSync(path.join(root, ".env"), "utf8").split(/\r?\n/).find(x => x.startsWith("SARVAM_API_KEY=")); return line ? line.slice(15).trim() : ""; } catch { return ""; } }
function error(res, code, message) { res.writeHead(code, { "Content-Type": "application/json", "Cache-Control": "no-store" }); res.end(JSON.stringify({ error: message })); }
http.createServer(async (req, res) => {
    if (req.headers.host !== `${host}:${port}`) return error(res, 403, "Invalid host");
    if (req.method === "GET" && ["/vendor/pdf.mjs", "/vendor/pdf.worker.mjs"].includes(req.url)) { try { const file = req.url.endsWith("pdf.worker.mjs") ? "pdf.worker.mjs" : "pdf.mjs"; const data = fs.readFileSync(path.join(root, "node_modules", "pdfjs-dist", "build", file)); res.writeHead(200, { "Content-Type": "text/javascript; charset=utf-8", "Cache-Control": "no-store" }); return res.end(data); } catch { return error(res, 404, "PDF parser not installed"); } }
        if (req.method === "GET" && ["/app.js", "/styles.css"].includes(req.url)) { try { const data = fs.readFileSync(path.join(root, "public", req.url.slice(1))); res.writeHead(200, { "Content-Type": req.url === "/app.js" ? "text/javascript; charset=utf-8" : "text/css; charset=utf-8", "Cache-Control": "no-store" }); return res.end(data); } catch { return error(res, 404, "Asset not found"); } }
        if (req.method === "GET" && (req.url === "/" || req.url === "/index.html")) { try { const page = fs.readFileSync(path.join(root, "public", "index.html")); res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" }); return res.end(page); } catch { return error(res, 500, "Page unavailable"); } }
    if (req.method !== "POST" || req.headers.origin !== origin || !req.url.startsWith("/api/")) return error(res, 404, "Not found");
    const route = req.url.slice(5); if (!routes.has(route)) return error(res, 404, "Not found");
    const key = readKey(); if (!key) return error(res, 503, "Add SARVAM_API_KEY to .env first");
    try {
        let size = 0; const chunks = []; for await (const chunk of req) { size += chunk.length; if (size > 5 * 1024 * 1024) return error(res, 413, "Request too large"); chunks.push(chunk); }
        const upstream = await fetch("https://api.sarvam.ai/" + route, { method: "POST", headers: { "api-subscription-key": key, "Content-Type": req.headers["content-type"] || "application/json" }, body: Buffer.concat(chunks) });
        const body = Buffer.from(await upstream.arrayBuffer()); res.writeHead(upstream.status, { "Content-Type": upstream.headers.get("content-type") || "application/json", "Cache-Control": "no-store" }); res.end(body);
    } catch { return error(res, 502, "Sarvam request failed"); }
}).listen(port, host, () => console.log(`Form Relay: ${origin}`));