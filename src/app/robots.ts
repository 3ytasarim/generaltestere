import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

/** Arama motorları + AI tarayıcıları (GEO) açık; yalnızca yönetim paneli ve API kapalı. */
export default function robots(): MetadataRoute.Robots {
  const disallow = ["/admin", "/api/"];
  const ai = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Google-Extended", "Bingbot", "Applebot-Extended", "meta-externalagent", "Amazonbot", "CCBot", "DuckAssistBot", "MistralAI-User"];
  return {
    rules: [{ userAgent: "*", allow: "/", disallow }, ...ai.map((ua) => ({ userAgent: ua, allow: "/", disallow }))],
    sitemap: `${siteUrl()}/sitemap.xml`,
    host: siteUrl(),
  };
}
