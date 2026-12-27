import type { MetadataRoute } from "next";
import { projects } from "@/lib/content";
import { siteUrl } from "@/lib/url";
export default function sitemap(): MetadataRoute.Sitemap { return [{ url: siteUrl }, ...projects.map(p => ({ url: `${siteUrl}/work/${p.slug}` }))]; }
