declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function sendGtagEvent(eventName: string, params: Record<string, unknown>) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  } else {
    window.dataLayer.push(['event', eventName, params]);
  }
}

function sendAdsConversion() {
  const conversionId = import.meta.env.VITE_GOOGLE_ADS_CONVERSION_ID;
  if (conversionId) {
    sendGtagEvent('conversion', { send_to: conversionId });
  }
}

export function trackWhatsAppClick(location: string) {
  sendGtagEvent('generate_lead', {
    event_category: 'engagement',
    event_label: `whatsapp_click_${location}`,
    cta_location: location,
    method: 'whatsapp',
    value: 1,
  });
  sendAdsConversion();
}

export function trackFormSubmit(location = 'contact_form') {
  sendGtagEvent('generate_lead', {
    event_category: 'engagement',
    event_label: `form_submit_${location}`,
    cta_location: location,
    method: 'whatsapp_form',
    value: 1,
  });
  sendAdsConversion();
}

export function trackSocialClick(network: string, location: string) {
  sendGtagEvent('social_click', {
    event_category: 'engagement',
    event_label: `${network}_${location}`,
    social_network: network,
    cta_location: location,
  });
}
