import { supabase } from "./client";

/** Authorization header with the signed-in user's token, for this site's own /api routes (which
 * forward it to ذروة العلم's platform-ai function). Empty when signed out. */
export async function authHeaders(): Promise<Record<string, string>> {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  return token ? { Authorization: `Bearer ${token}` } : {};
}
