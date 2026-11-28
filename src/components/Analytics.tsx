import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const DEFAULT_GA_ID = 'G-P4RVFEWDD1';

export const Analytics = () => {
  const location = useLocation();
  const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID || DEFAULT_GA_ID;
  const adsId = import.meta.env.VITE_GOOGLE_ADS_ID;
  const lastTrackedPath = useRef<string | null>(null);

  // Carregamento adiado (equivalente a strategy="lazyOnload") para não penalizar LCP/TBT
  useEffect(() => {
    const primaryId = gaId || adsId;
    if (!primaryId || typeof window === 'undefined') return;

    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== 'function') {
      window.gtag = function gtag(...args: unknown[]) {
        window.dataLayer?.push(args);
      };
    }

    const loadGtagScript = () => {
      if (document.getElementById('google-gtag')) return;

      window.gtag?.('js', new Date());
      if (gaId) {
        window.gtag?.('config', gaId, { send_page_view: false });
      }
      if (adsId) {
        window.gtag?.('config', adsId);
      }

      const script = document.createElement('script');
      script.id = 'google-gtag';
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${primaryId}`;
      document.head.appendChild(script);
    };

    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    let idleId: number | undefined;

    const scheduleLoad = () => {
      if (typeof window.requestIdleCallback === 'function') {
        idleId = window.requestIdleCallback(loadGtagScript, { timeout: 2500 });
      } else {
        timeoutId = globalThis.setTimeout(loadGtagScript, 1200);
      }
    };

    if (document.readyState === 'complete') {
      scheduleLoad();
    } else {
      window.addEventListener('load', scheduleLoad, { once: true });
    }

    return () => {
      window.removeEventListener('load', scheduleLoad);
      if (timeoutId !== undefined) globalThis.clearTimeout(timeoutId);
      if (idleId !== undefined && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
      }
    };
  }, [gaId, adsId]);

  // Dispara page_view único por rota (sem duplicar no carregamento inicial nem no StrictMode)
  useEffect(() => {
    if (!gaId || typeof window === 'undefined') return;
    const currentPath = location.pathname + location.search;
    if (lastTrackedPath.current === currentPath) return;
    lastTrackedPath.current = currentPath;

    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== 'function') {
      window.gtag = function gtag(...args: unknown[]) {
        window.dataLayer?.push(args);
      };
    }

    window.gtag('event', 'page_view', {
      page_path: currentPath,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [location.pathname, location.search, gaId]);

  return null;
};
