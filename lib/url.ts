/** The live address, used for share previews and search engines. Vercel fills it in, and it follows a custom domain once one is added. */
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = host ? `https://${host}` : "http://localhost:3000";
