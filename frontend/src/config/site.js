import { DEFAULT_SITE_URL } from "./siteMetadata";

export const SITE_NAME = "Lords of Jawai";

const vercelProductionUrl = import.meta.env.VITE_VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${import.meta.env.VITE_VERCEL_PROJECT_PRODUCTION_URL}`
  : "";

export const IS_VERCEL_PREVIEW = import.meta.env.VITE_VERCEL_ENV === "preview";
export const SITE_URL = (
  import.meta.env.VITE_SITE_URL
  || vercelProductionUrl
  || DEFAULT_SITE_URL
  || (typeof window !== "undefined" ? window.location.origin : "")
).replace(/\/+$/, "");

export const absoluteSiteUrl = (path = "/") => {
  if (!SITE_URL) return path;
  return new URL(path, `${SITE_URL}/`).toString();
};
