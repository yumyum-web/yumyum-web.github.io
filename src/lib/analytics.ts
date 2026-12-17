const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim();

export const hasAnalytics = import.meta.env.PROD && /^G-[A-Z0-9]+$/.test(measurementId ?? '');

const preferenceKey = 'portfolio-analytics';
let gtag: ((...args: unknown[]) => void) | undefined;

export function getAnalyticsPreference(): boolean | null {
  try {
    const choice = window.localStorage.getItem(preferenceKey);
    if (choice === 'allowed') return true;
    if (choice === 'declined') return false;
  } catch {
    // Storage can be unavailable in the browser.
  }
  return null;
}

export function saveAnalyticsPreference(allowed: boolean) {
  try {
    window.localStorage.setItem(preferenceKey, allowed ? 'allowed' : 'declined');
  } catch {
    // The visitor's choice still applies to this page.
  }
}

export function applyAnalyticsPreference(allowed: boolean) {
  if (!hasAnalytics || !measurementId) return;

  Reflect.set(window, `ga-disable-${measurementId}`, !allowed);

  if (gtag) {
    gtag('consent', 'update', { analytics_storage: allowed ? 'granted' : 'denied' });
    return;
  }
  if (!allowed) return;

  const tagWindow = window as Window & { dataLayer?: unknown[] };
  const dataLayer = (tagWindow.dataLayer ??= []);
  gtag = function () {
    // gtag.js uses arguments objects for commands queued before the script loads.
    // eslint-disable-next-line prefer-rest-params
    dataLayer.push(arguments);
  };
  Object.assign(window, { gtag });

  gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  gtag('consent', 'update', { analytics_storage: 'granted' });
  gtag('js', new Date());
  gtag('config', measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.append(script);
}
