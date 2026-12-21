import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  heroWebpSrcSet,
  prerenderRoutes,
  render,
  renderSeoHead,
  seoForPath,
} from "../dist-ssr/entry-server.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const template = await readFile(path.join(dist, "index.html"), "utf8");

if (!template.includes('<div id="root"></div>')) {
  throw new Error("Client build template is missing an empty #root node.");
}

for (const routePath of prerenderRoutes) {
  const seo = seoForPath(routePath);
  const appHtml = render(routePath);
  if (!appHtml.includes("Kachemak") && !appHtml.includes("Request")) {
    throw new Error(`Prerendered HTML for ${routePath} looks empty.`);
  }

  const html = injectHtml(template, seo, appHtml);
  const outFile =
    routePath === "/"
      ? path.join(dist, "index.html")
      : path.join(dist, routePath.slice(1), "index.html");

  await mkdir(path.dirname(outFile), { recursive: true });
  await writeFile(outFile, html);
  console.log(`prerendered ${routePath} -> ${path.relative(root, outFile)}`);
}

function injectHtml(templateHtml, seo, appHtml) {
  const markup = appHtml.replace(/<link rel="preload" as="image"[^>]*>/g, "");
  const heroPreload =
    seo.path === "/"
      ? `\n    <link rel="preload" as="image" type="image/webp" imagesrcset="${heroWebpSrcSet}" imagesizes="100vw" fetchpriority="high" />`
      : "";

  let html = templateHtml.replace(/<title>[\s\S]*?<\/title>\s*/i, "");
  html = html.replace(/<meta\s+name="description"[\s\S]*?\/>\s*/i, "");
  html = html.replace("<!--seo-head-->", `${renderSeoHead(seo)}${heroPreload}`);
  html = html.replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
  return html;
}
