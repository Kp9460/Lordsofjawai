import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { loadEnv } from "vite";
import { breadcrumbNames, pageSEO } from "../src/config/seoData.js";
import { DEFAULT_SITE_URL } from "../src/config/siteMetadata.js";

const env = loadEnv("production", process.cwd(), "");
const vercelEnvironment = process.env.VERCEL_ENV || env.VITE_VERCEL_ENV || "";
const vercelProductionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  || env.VITE_VERCEL_PROJECT_PRODUCTION_URL
  || "";
const vercelDeploymentUrl = process.env.VERCEL_URL || "";
const configuredSiteUrl = process.env.VITE_SITE_URL
  || env.VITE_SITE_URL
  || (vercelProductionUrl
    ? `https://${vercelProductionUrl}`
    : (vercelEnvironment === "preview" && vercelDeploymentUrl
      ? `https://${vercelDeploymentUrl}`
      : DEFAULT_SITE_URL));
const isPreviewDeployment = vercelEnvironment === "preview";
const outputDirectory = resolve(process.cwd(), "dist");
const baseHtml = await readFile(resolve(outputDirectory, "index.html"), "utf8");

await mkdir(outputDirectory, { recursive: true });

let siteUrl = "";
try {
  if (configuredSiteUrl) {
    const parsedUrl = new URL(configuredSiteUrl);
    if (parsedUrl.protocol !== "https:" || ["localhost", "127.0.0.1"].includes(parsedUrl.hostname)) {
      throw new Error("Use the public HTTPS website origin, not localhost.");
    }
    siteUrl = parsedUrl.origin;
  }
} catch {
  console.warn("No public HTTPS website URL found. Route metadata will be generated without absolute links or a sitemap.");
}
const hasPublicSiteUrl = Boolean(siteUrl);

const xmlEscape = (value) => value
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&apos;");

const htmlEscape = (value) => xmlEscape(value);

function setMeta(html, attribute, key, value) {
  const existingMeta = new RegExp(`<meta\\s+${attribute}=["']${key}["'][^>]*>`, "i");
  const tag = `<meta ${attribute}="${htmlEscape(key)}" content="${htmlEscape(value)}" />`;
  return existingMeta.test(html)
    ? html.replace(existingMeta, tag)
    : html.replace("</head>", `  ${tag}\n  </head>`);
}

function structuredDataFor(pathname, page) {
  if (!hasPublicSiteUrl) return null;

  const graph = [];

  if (pathname === "/") {
    graph.push({
      "@type": "Organization",
      name: "Lords of Jawai",
      url: `${siteUrl}/`,
      description: page.description,
      image: `${siteUrl}/images/hero-leopard.webp`,
      areaServed: { "@type": "Place", name: "Jawai, Rajasthan, India" },
    });
  }

  if (pathname === "/safaris") {
    graph.push({
      "@type": "TouristTrip",
      name: "Jawai Wildlife Safari",
      description: page.description,
      touristType: "Wildlife safari travellers",
      provider: { "@type": "Organization", name: "Lords of Jawai", url: `${siteUrl}/` },
      itinerary: { "@type": "Place", name: "Jawai, Rajasthan, India" },
    });
  }

  if (breadcrumbNames[pathname]) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
        { "@type": "ListItem", position: 2, name: breadcrumbNames[pathname], item: `${siteUrl}${pathname}` },
      ],
    });
  }

  return graph.length ? { "@context": "https://schema.org", "@graph": graph } : null;
}

function buildRouteHtml(pathname, page) {
  const isAdmin = pathname.startsWith("/admin");
  const canonicalUrl = hasPublicSiteUrl ? `${siteUrl}${pathname === "/" ? "/" : pathname}` : "";
  let html = baseHtml.replace(/<title>[\s\S]*?<\/title>/i, `<title>${htmlEscape(page.title)}</title>`);

  html = setMeta(html, "name", "description", page.description);
  const shouldHideFromSearch = isAdmin || isPreviewDeployment;
  html = setMeta(html, "name", "robots", shouldHideFromSearch ? "noindex, nofollow" : "index, follow");
  html = setMeta(html, "property", "og:type", "website");
  html = setMeta(html, "property", "og:site_name", "Lords of Jawai");
  html = setMeta(html, "property", "og:title", page.title);
  html = setMeta(html, "property", "og:description", page.description);
  if (hasPublicSiteUrl) {
    html = setMeta(html, "property", "og:url", canonicalUrl);
    html = setMeta(html, "property", "og:image", `${siteUrl}/images/hero-leopard.webp`);
    html = setMeta(html, "property", "og:image:alt", "Leopard among the granite hills of Jawai, Rajasthan");
  }
  html = setMeta(html, "name", "twitter:card", "summary_large_image");
  html = setMeta(html, "name", "twitter:title", page.title);
  html = setMeta(html, "name", "twitter:description", page.description);

  if (!isAdmin && hasPublicSiteUrl) {
    html = html.replace("</head>", `  <link rel="canonical" href="${htmlEscape(canonicalUrl)}" />\n  </head>`);
    const schema = structuredDataFor(pathname, page);
    if (schema) {
      const schemaText = JSON.stringify(schema).replace(/</g, "\\u003c");
      html = html.replace("</head>", `  <script id="page-structured-data" type="application/ld+json">${schemaText}</script>\n  </head>`);
    }
  }

  return html;
}

const publicPaths = Object.keys(pageSEO).filter((path) => !path.startsWith("/admin"));
const lastModified = new Date().toISOString().slice(0, 10);
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...publicPaths.map((path) => `  <url><loc>${xmlEscape(`${siteUrl}${path === "/" ? "/" : path}`)}</loc><lastmod>${lastModified}</lastmod></url>`),
  "</urlset>",
].join("\n");

const routeFiles = publicPaths.concat(Object.keys(pageSEO).filter((path) => path.startsWith("/admin")));
await Promise.all(routeFiles.map(async (path) => {
  const filePath = path === "/"
    ? resolve(outputDirectory, "index.html")
    : resolve(outputDirectory, `.${path}`, "index.html");
  await mkdir(dirname(filePath), { recursive: true });
  await writeFile(filePath, buildRouteHtml(path, pageSEO[path]), "utf8");
}));

await Promise.all([
  writeFile(
    resolve(outputDirectory, "robots.txt"),
    !isPreviewDeployment && hasPublicSiteUrl
      ? `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`
      : "User-agent: *\nAllow: /\n",
    "utf8",
  ),
  ...(!isPreviewDeployment && hasPublicSiteUrl
    ? [writeFile(resolve(outputDirectory, "sitemap.xml"), sitemap, "utf8")]
    : []),
]);

console.log(
  isPreviewDeployment
    ? `Generated noindex preview metadata for ${siteUrl}`
    : hasPublicSiteUrl
      ? `Generated route metadata, sitemap.xml, and robots.txt for ${siteUrl}`
      : "Generated route metadata and robots.txt; sitemap waits for a public HTTPS URL.",
);
