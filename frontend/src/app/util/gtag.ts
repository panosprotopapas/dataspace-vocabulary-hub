declare global {
  interface Window {
    dataLayer: any[];
  }
}

window.dataLayer = window.dataLayer || [];

// Not sure why, but this whole custom gtag dataLayer.push for page_events is not needed
// The Google Tag Manager already picks up History Change events
export function gtag(_obj: object) {
  // if (!environment.gtmEnableTracking) return;
  // window.dataLayer.push(obj);
}
