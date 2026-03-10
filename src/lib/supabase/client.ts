import { createBrowserClient } from "@supabase/ssr";

const COOKIE_DOMAIN = ".mychingu.app";

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookieOptions:
        process.env.NODE_ENV === "production"
          ? { domain: COOKIE_DOMAIN }
          : undefined,
    }
  );
}
