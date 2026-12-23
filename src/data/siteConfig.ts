import fs from "fs";
import path from "path";

export interface SiteConfig {
  showWorkKpis: boolean;
  showWorkTechTags: boolean;
  updatedAt?: string;
}

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  showWorkKpis: false,
  showWorkTechTags: false,
};

const configFilePath = path.join(process.cwd(), "contents", "site-config.json");

/**
 * Reads global agency display settings from contents/site-config.json
 * with safe fallback defaults (both toggles OFF by default).
 */
export function getSiteConfig(): SiteConfig {
  try {
    if (fs.existsSync(configFilePath)) {
      const raw = fs.readFileSync(configFilePath, "utf-8");
      const parsed = JSON.parse(raw) as Partial<SiteConfig>;
      return {
        showWorkKpis: Boolean(parsed.showWorkKpis),
        showWorkTechTags: Boolean(parsed.showWorkTechTags),
        updatedAt: parsed.updatedAt,
      };
    }
  } catch (error) {
    console.error("Error reading site-config.json, using defaults:", error);
  }

  return { ...DEFAULT_SITE_CONFIG };
}
