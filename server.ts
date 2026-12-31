import express, { NextFunction, Request, Response } from "express";
import path from "path";
import dotenv from "dotenv";
import contactHandler from "./api/contact";
import chatHandler from "./api/chat";
import healthHandler from "./api/health";

dotenv.config({ path: ".env.local" });
dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// Remove framework fingerprint header
app.disable("x-powered-by");

// Apply consistent baseline HTTP security headers
app.use((req: Request, res: Response, next: NextFunction) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");

  if (process.env.NODE_ENV === "production") {
    res.setHeader("Strict-Transport-Security", "max-age=31536000");
    res.setHeader("X-Frame-Options", "DENY");
    res.setHeader(
      "Content-Security-Policy",
      "default-src 'self'; script-src 'self' 'sha256-HIM3Gv3HQs5H9VMfVcV6ckVBhUDafiw+6kBoNbov+GM=' 'sha256-1jC7EKJ9cWjRJ5Kopl+3BpxMn9lP7JtkiBYYirOhOdI=' https://www.clarity.ms https://*.clarity.ms https://www.googletagmanager.com https://tagmanager.google.com https://cct.google https://www.google-analytics.com https://ssl.google-analytics.com https://www.google.com https://www.googleadservices.com https://pagead2.googlesyndication.com; style-src 'self' https://fonts.googleapis.com https://tagmanager.google.com 'unsafe-inline'; style-src-elem 'self' https://fonts.googleapis.com https://tagmanager.google.com 'unsafe-inline'; style-src-attr 'unsafe-inline'; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' https://xd92d5z735f07l9p.public.blob.vercel-storage.com https://www.clarity.ms https://*.clarity.ms https://c.bing.com https://www.googletagmanager.com https://*.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://*.g.doubleclick.net https://www.google.com https://*.google.com https://www.googleadservices.com https://pagead2.googlesyndication.com https://fonts.gstatic.com data: blob:; media-src 'self' https://xd92d5z735f07l9p.public.blob.vercel-storage.com; connect-src 'self' https://aniketdubey.com https://www.aniketdubey.com https://www.clarity.ms https://*.clarity.ms https://c.bing.com https://www.googletagmanager.com https://*.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://stats.g.doubleclick.net https://*.g.doubleclick.net https://www.google.com https://*.google.com https://cct.google https://adservice.google.com https://pagead2.googlesyndication.com https://www.googleadservices.com https://tagmanager.google.com; frame-src 'self' https://www.googletagmanager.com https://tagmanager.google.com https://td.doubleclick.net https://bid.g.doubleclick.net; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'"
    );
  }
  const host = (req.headers.host || "").toLowerCase();
  const isNonProdHost =
    process.env.NODE_ENV !== "production" ||
    process.env.VERCEL_ENV === "preview" ||
    host.endsWith(".run.app") ||
    host.startsWith("localhost") ||
    host.startsWith("127.0.0.1");

  if (isNonProdHost) {
    res.setHeader("X-Robots-Tag", "noindex, nofollow");
  }

  next();
});

// Strict request body cap for API JSON parsing
app.use(express.json({ limit: "32kb" }));

// Handle Express JSON syntax / entity-too-large errors without exposing stack traces
app.use((err: any, _req: Request, res: Response, next: NextFunction) => {
  if (err?.type === "entity.too.large") {
    return res.status(413).json({ success: false, error: "Request body exceeds maximum allowed size." });
  }
  if (err instanceof SyntaxError && "body" in err) {
    return res.status(400).json({ success: false, error: "Malformed JSON request body." });
  }
  return next(err);
});

// Robots and Sitemap routes
const ROBOTS_CONTENT = `User-agent: *

# Allow crawling of all public website pages and AI search crawlers
Allow: /
Disallow: /api/

# Canonical sitemap location
Sitemap: https://aniketdubey.com/sitemap.xml
`;

app.get(["/robots.txt", "/robots.text"], (_req, res) => {
  res.type("text/plain");
  res.send(ROBOTS_CONTENT);
});

app.get("/sitemap.xml", (_req, res) => {
  res.sendFile(path.join(process.cwd(), "public", "sitemap.xml"));
});

// Unified API handlers (shared identically with Vercel serverless functions)
app.all("/api/health", (req, res) => healthHandler(req, res));
app.all("/api/contact", (req, res) => contactHandler(req, res));
app.all("/api/chat", (req, res) => chatHandler(req, res));

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    // Express 5 compatible SPA catch-all middleware (avoids path-to-regexp '*' PathError)
    app.use((_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Aniket Dubey Consulting website server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
