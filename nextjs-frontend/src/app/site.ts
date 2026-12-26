const defaultUrl = process.env.NODE_ENV === "production" ? "https://tidewaypt.co.uk" : "http://localhost:3000";

export const siteUrl = new URL(process.env.SITE_URL || defaultUrl).origin;
