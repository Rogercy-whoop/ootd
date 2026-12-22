// Anonymous usage events, sent to Umami (see components/Analytics.tsx).
// Never pass anything a visitor typed or uploaded: only the event name and a fixed label.
type UsageEvent =
  | 'try_first'
  | 'photo_added'
  | 'setup_completed'
  | 'outfit_generated'
  | 'outfit_failed'
  | 'outfit_saved';

type Umami = { track: (event: string, data?: Record<string, string>) => void };

export function track(event: UsageEvent, data?: { source: 'closet' | 'general' }) {
  try {
    (window as Window & { umami?: Umami }).umami?.track(event, data);
  } catch {
    // Tracking must never break the app.
  }
}
