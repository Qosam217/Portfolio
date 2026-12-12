import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();
const analyticsEnabled = import.meta.env.VITE_ENABLE_ANALYTICS === 'true';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    })
  : null;

export type PortfolioEventType = 'cv_download' | 'project_view';

/**
 * Optional, non-blocking event logger backed by Supabase Postgres (`portfolio_events`).
 * Requires VITE_ENABLE_ANALYTICS=true and valid Supabase env vars; otherwise no-ops silently.
 */
export async function trackPortfolioEvent(
  eventType: PortfolioEventType,
  targetId?: string,
): Promise<void> {
  if (!analyticsEnabled || !supabase) return;

  try {
    await supabase.from('portfolio_events').insert({
      event_type: eventType,
      target_id: targetId ?? null,
    });
  } catch {
    // Non-critical telemetry must never interrupt user interactions.
  }
}
