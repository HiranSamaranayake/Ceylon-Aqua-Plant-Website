import { createClient, SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

export const isSupabaseAdminConfigured = Boolean(
  typeof window === "undefined" &&
    supabaseUrl &&
    serviceRoleKey &&
    supabaseUrl !== "https://your-project.supabase.co" &&
    serviceRoleKey !== "your-supabase-service-role-key-here"
);

/**
 * Server-only Supabase client using SUPABASE_SERVICE_ROLE_KEY.
 * Never import this module into Client Components.
 */
export const supabaseAdmin: SupabaseClient | null = isSupabaseAdminConfigured
  ? createClient(supabaseUrl, serviceRoleKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    })
  : null;
