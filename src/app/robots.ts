import { type MetadataRoute } from "next";
import { SITE } from "@/lib/schema";

const PRIVATE = ["/admin", "/api/", "/imagine-preview"];

// Crawler dei motori AI (ChatGPT, Claude, Perplexity, Gemini, Copilot…):
// li accogliamo esplicitamente così Euphoria compare anche nelle risposte AI.
const AI_BOTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot",
  "Applebot-Extended",
  "Bingbot",
  "DuckAssistBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE },
      { userAgent: AI_BOTS, allow: "/", disallow: PRIVATE },
    ],
    sitemap: `${SITE}/sitemap.xml`,
    host: SITE,
  };
}
