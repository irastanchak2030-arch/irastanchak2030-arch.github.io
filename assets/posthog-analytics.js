/* PostHog analytics — EU cloud. Public project key only. */
(function () {
  var key = 'phc_raJm4LZPYp262K8eqP2k76MrtQ7NqHnmZpkRoUnRrerd';
  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://eu-assets.i.posthog.com/static/array.js';
  script.onload = function () {
    if (window.posthog) {
      window.posthog.init(key, {
        api_host: 'https://eu.i.posthog.com',
        person_profiles: 'identified_only',
        capture_pageview: true,
        capture_pageleave: true
      });
    }
  };
  document.head.appendChild(script);
})();
