'use client';

import { useEffect, useState } from 'react';
import Script from 'next/script';

// The website ID is public (every visitor's browser sees it). Without one, nothing is tracked.
const websiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;

// Only count visits to the real site, not local copies or deploy previews.
const LIVE_DOMAIN = 'ootdt11.netlify.app';

export function Analytics() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Opening the site once with ?notrack opts this browser out for good, so the
    // team's own visits and automated tests are not counted as users.
    if (new URLSearchParams(window.location.search).has('notrack')) {
      try {
        localStorage.setItem('umami.disabled', '1');
      } catch {
        return; // Can't remember the opt-out, so don't load tracking at all.
      }
    }
    setReady(true);
  }, []);

  if (!websiteId || !ready) return null;
  return (
    <Script
      src="https://cloud.umami.is/script.js"
      data-website-id={websiteId}
      data-domains={LIVE_DOMAIN}
      data-do-not-track="true"
    />
  );
}
