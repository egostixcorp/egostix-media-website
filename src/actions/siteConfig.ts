"use server";

import fs from "fs";
import path from "path";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { createClient } from "@/utils/supabase/server";
import { DEFAULT_SITE_CONFIG, getSiteConfig, type SiteConfig } from "@/data/siteConfig";

const configFilePath = path.join(process.cwd(), "contents", "site-config.json");

export async function getSiteConfigAction(): Promise<{
  success: boolean;
  config: SiteConfig;
  error?: string;
}> {
  try {
    const config = getSiteConfig();

    // Optional Supabase sync check if site_settings table exists
    try {
      const cookieStore = await cookies();
      const supabase = createClient(cookieStore);
      const { data, error } = await supabase
        .from("site_settings")
        .select("show_work_kpis, show_work_tech_tags, updated_at")
        .eq("id", "global")
        .maybeSingle();

      if (!error && data) {
        return {
          success: true,
          config: {
            showWorkKpis: Boolean(data.show_work_kpis),
            showWorkTechTags: Boolean(data.show_work_tech_tags),
            updatedAt: data.updated_at || config.updatedAt,
          },
        };
      }
    } catch {
      // Supabase site_settings table is optional; fallback to local JSON config
    }

    return { success: true, config };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to load site configuration.";
    console.error("getSiteConfigAction error:", error);
    return {
      success: false,
      config: { ...DEFAULT_SITE_CONFIG },
      error: message,
    };
  }
}

export async function updateSiteConfigAction(
  patch: Partial<Pick<SiteConfig, "showWorkKpis" | "showWorkTechTags">>
): Promise<{
  success: boolean;
  config: SiteConfig;
  error?: string;
}> {
  try {
    const current = getSiteConfig();
    const nextConfig: SiteConfig = {
      showWorkKpis:
        typeof patch.showWorkKpis === "boolean" ? patch.showWorkKpis : current.showWorkKpis,
      showWorkTechTags:
        typeof patch.showWorkTechTags === "boolean"
          ? patch.showWorkTechTags
          : current.showWorkTechTags,
      updatedAt: new Date().toISOString(),
    };

    const dir = path.dirname(configFilePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(configFilePath, JSON.stringify(nextConfig, null, 2), "utf-8");

    // Optional Supabase sync if site_settings table exists
    try {
      const cookieStore = await cookies();
      const supabase = createClient(cookieStore);
      await supabase.from("site_settings").upsert({
        id: "global",
        show_work_kpis: nextConfig.showWorkKpis,
        show_work_tech_tags: nextConfig.showWorkTechTags,
        updated_at: nextConfig.updatedAt,
      });
    } catch {
      // Fail gracefully if table does not exist in Supabase
    }

    revalidatePath("/");
    revalidatePath("/work");
    revalidatePath("/work/[projectSlug]", "page");
    revalidatePath("/services/[serviceSlug]", "page");
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/publish-case-study");
    revalidatePath("/dashboard/settings");

    return { success: true, config: nextConfig };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to update site configuration.";
    console.error("updateSiteConfigAction error:", error);
    return {
      success: false,
      config: getSiteConfig(),
      error: message,
    };
  }
}
