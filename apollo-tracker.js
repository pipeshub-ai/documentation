// Apollo website visitor tracking (company-level) for docs.pipeshub.com.
// Mintlify loads every .js file in the repo on every page, so this runs once per page load.
(() => {
  if (window.__apolloTrackerLoaded) return;
  window.__apolloTrackerLoaded = true;

  function initApollo() {
    var n = Math.random().toString(36).substring(7),
      o = document.createElement('script');
    o.src = 'https://assets.apollo.io/micro/website-tracker/tracker.iife.js?nocache=' + n;
    o.async = !0;
    o.defer = !0;
    o.onload = function () {
      window.trackingFunctions.onLoad({ appId: '6afb1f23505555000c258c87' });
    };
    document.head.appendChild(o);
  }
  initApollo();
})();
