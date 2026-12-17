/** Site-wide configuration derived from environment variables (see .env.example). */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

/** Only `SITE_ENV=production` allows indexing. Staging/preview/dev are always noindex. */
export const isProduction = process.env.SITE_ENV === "production";

export const businessId = `${siteUrl}/#business`;
export const websiteId = `${siteUrl}/#website`;
