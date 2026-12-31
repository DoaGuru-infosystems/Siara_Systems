import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SITE_URL } from "../src/config/site.js";
import { serviceCategories } from "../src/data/services.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const clientRoot = path.resolve(__dirname, "..");

const serviceContentDir = path.join(clientRoot, "src", "data", "serviceContent");
const readySlugs = fs
  .readdirSync(serviceContentDir, { recursive: true })
  .map((entry) => String(entry).replace(/\\/g, "/"))
  .filter((entry) => entry.endsWith(".js") && path.basename(entry) !== "index.js")
  .map((entry) => path.basename(entry, ".js"))
  .sort();

const staticRoutes = [
  "/",
  "/about",
  "/services",
  "/portfolio",
  "/careers",
  "/blog",
  "/contact",
];

const divisionRoutes = serviceCategories.map((cat) => `/services/${cat.slug}`);

const readyServiceRoutes = [];
for (const slug of readySlugs) {
  for (const cat of serviceCategories) {
    if (cat.services.some((s) => s.slug === slug)) {
      readyServiceRoutes.push(`/services/${cat.slug}/${slug}`);
      break;
    }
  }
}

const allRoutes = [...staticRoutes, ...divisionRoutes, ...readyServiceRoutes];

const xmlLines = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...allRoutes.map(
    (route) => `  <url>\n    <loc>${SITE_URL}${route}</loc>\n  </url>`
  ),
  "</urlset>",
  "",
];

const outputPath = path.join(clientRoot, "public", "sitemap.xml");
fs.writeFileSync(outputPath, xmlLines.join("\n"), "utf8");
console.log(`Generated ${outputPath} with ${allRoutes.length} URLs.`);
