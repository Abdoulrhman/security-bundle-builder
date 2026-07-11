import express from "express";
import cors from "cors";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();
const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;

app.use(cors());

// GET /api/products — the same catalog the frontend uses at build time,
// served fresh from disk so it's a genuine live source rather than a
// duplicated copy. This is the bonus API mentioned in the take-home spec;
// the app works fully without it via the local JSON file.
app.get("/api/products", (_req, res) => {
  try {
    const jsonPath = path.join(__dirname, "..", "src", "data", "products.json");
    const raw = readFileSync(jsonPath, "utf-8");
    res.json(JSON.parse(raw));
  } catch (err) {
    res.status(500).json({ error: "Failed to load product catalog" });
  }
});

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Bonus API server running at http://localhost:${PORT}`);
});
