export const CONSENT_STORAGE_KEY = 'aniketdubey_cookie_consent_v1';
export const GTM_CONTAINER_ID = 'GTM-5JDLXWXJ';

export interface CookieConsentPreferences {
  version: 1;
  status: 'accepted' | 'rejected' | 'custom';
  analytics: boolean;
  updatedAt: string;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    [key: string]: unknown;
  }
}

let gtmInjected = false;

function ensureGtag(): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  }
}

/**
 * Removes first-party Google Analytics cookies across host and apex domains
 * when a visitor rejects or withdraws Analytics consent.
 */
export function clearAnalyticsCookies(): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  const rawCookies = document.cookie ? document.cookie.split(';') : [];
  const analyticsCookieNames = new Set<string>(['_ga', '_gid', '_gat']);

  for (const cookie of rawCookies) {
    const eqIndex = cookie.indexOf('=');
    const name = (eqIndex > -1 ? cookie.slice(0, eqIndex) : cookie).trim();
    if (
      name === '_ga' ||
      name === '_gid' ||
      name.startsWith('_ga_') ||
      name.startsWith('_gat') ||
      name.startsWith('_gac_')
    ) {
      analyticsCookieNames.add(name);
    }
  }

  const host = window.location.hostname;
  const domainCandidates = new Set<string>(['', host, `.${host}`]);
  const parts = host.split('.');
  if (parts.length >= 2) {
    const apex = parts.slice(-2).join('.');
    domainCandidates.add(apex);
    domainCandidates.add(`.${apex}`);
  }

  for (const name of analyticsCookieNames) {
    for (const domain of domainCandidates) {
      const domainAttr = domain ? `; domain=${domain}` : '';
      document.cookie = `${encodeURIComponent(name)}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domainAttr}; SameSite=Lax`;
    }
  }
}

/**
 * Loads Google Tag Manager ONLY after explicit opt-in analytics consent (Basic Consent Mode).
 */
function loadGtmScriptOnce(): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  if (gtmInjected || document.querySelector(`script[data-gtm-id="${GTM_CONTAINER_ID}"]`)) {
    gtmInjected = true;
    return;
  }

  gtmInjected = true;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    'gtm.start': new Date().getTime(),
    event: 'gtm.js',
  });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_CONTAINER_ID)}`;
  script.setAttribute('data-gtm-id', GTM_CONTAINER_ID);
  document.head.appendChild(script);
}

export function getStoredConsent(): CookieConsentPreferences | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookieConsentPreferences>;
    if (
      parsed &&
      parsed.version === 1 &&
      typeof parsed.analytics === 'boolean' &&
      (parsed.status === 'accepted' || parsed.status === 'rejected' || parsed.status === 'custom')
    ) {
      return {
        version: 1,
        status: parsed.status,
        analytics: parsed.analytics,
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
      };
    }
  } catch {
    // Graceful fallback if browser storage is blocked or corrupted
  }
  return null;
}

export function applyConsentState(prefs: CookieConsentPreferences | null): void {
  if (typeof window === 'undefined') return;
  ensureGtag();

  const analyticsGranted = Boolean(prefs?.analytics);

  if (analyticsGranted) {
    window[`ga-disable-${GTM_CONTAINER_ID}`] = false;
    window.gtag?.('consent', 'update', {
      analytics_storage: 'granted',
      functionality_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      personalization_storage: 'denied',
      security_storage: 'granted',
    });
    loadGtmScriptOnce();
  } else {
    window[`ga-disable-${GTM_CONTAINER_ID}`] = true;
    window.gtag?.('consent', 'update', {
      analytics_storage: 'denied',
      functionality_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      personalization_storage: 'denied',
      security_storage: 'granted',
    });
    clearAnalyticsCookies();
  }
}

export function saveConsentPreferences(
  analytics: boolean,
  status: 'accepted' | 'rejected' | 'custom'
): CookieConsentPreferences {
  const next: CookieConsentPreferences = {
    version: 1,
    status,
    analytics,
    updatedAt: new Date().toISOString(),
  };

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage write errors in restricted browsing modes
    }
  }

  applyConsentState(next);
  return next;
}

export function initConsentManagement(): CookieConsentPreferences | null {
  if (typeof window === 'undefined') return null;
  ensureGtag();

  const stored = getStoredConsent();
  if (stored) {
    applyConsentState(stored);
  } else {
    window.gtag?.('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      functionality_storage: 'denied',
      personalization_storage: 'denied',
      security_storage: 'granted',
      wait_for_update: 500,
    });
  }
  return stored;
}
