const projectToken = "phc_raJm4LZPYp262K8eqP2k76MrtQ7NqHnmZpkRoUnRrerd";
const apiHost = "https://eu.i.posthog.com";

const measurements = new Set(["$pageview", "cv_download_clicked"]);
const trafficSources = new Set(["cv", "linkedin", "behance", "instagram", "email"]);

function analyticsDisabled() {
  if (navigator.globalPrivacyControl || navigator.doNotTrack === "1") return true;
  try {
    if (location.hash === "#analytics-off") localStorage.setItem("portfolio-analytics-disabled", "1");
    if (location.hash === "#analytics-on") localStorage.removeItem("portfolio-analytics-disabled");
    return localStorage.getItem("portfolio-analytics-disabled") === "1" || location.hash === "#analytics-off";
  } catch {
    return location.hash === "#analytics-off";
  }
}

if (projectToken.startsWith("phc_") && location.hostname === "irastanchak2030-arch.github.io" && !analyticsDisabled()) {
  import("./assets/posthog.js").then(({ default: posthog }) => {
    const source = new URLSearchParams(location.search).get("utm_source")?.toLowerCase();
    const page = {
      $current_url: location.origin + location.pathname,
      $host: location.hostname,
      $pathname: location.pathname,
      language: document.documentElement.lang,
      ...(trafficSources.has(source) ? { utm_source: source } : {}),
    };
    if (document.referrer) {
      const referrer = new URL(document.referrer);
      if (referrer.origin !== location.origin && /^https?:$/.test(referrer.protocol)) {
        page.$referrer = referrer.origin;
        page.$referring_domain = referrer.hostname;
      }
    }

    posthog.init(projectToken, {
      api_host: apiHost,
      cookieless_mode: "always",
      persistence: "memory",
      person_profiles: "never",
      autocapture: false,
      capture_pageview: true,
      capture_pageleave: false,
      capture_dead_clicks: false,
      capture_performance: false,
      disable_session_recording: true,
      disable_surveys: true,
      advanced_disable_flags: true,
      save_campaign_params: false,
      save_referrer: false,
      before_send(event) {
        if (!event || !measurements.has(event.event)) return null;
        const { token, distinct_id, $cookieless_mode } = event.properties;
        return {
          event: event.event,
          uuid: event.uuid,
          timestamp: event.timestamp,
          properties: {
            token,
            distinct_id,
            $cookieless_mode,
            $process_person_profile: false,
            $geoip_disable: true,
            ...page,
          },
        };
      },
    });

    document.addEventListener("click", (event) => {
      if (event.target.closest('a[download][href="assets/Iryna_Stanchak_CV_Grafikdesignerin.pdf"]')) {
        posthog.capture("cv_download_clicked", {}, { send_instantly: true });
      }
    });
  }).catch(() => {
    // Portfolio navigation and PDF downloads remain available when analytics is blocked.
  });
}
