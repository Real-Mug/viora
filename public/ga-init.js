/*
 * GA4 bootstrap, loaded by src/components/analytics/analytics.tsx only after
 * the visitor accepts analytics cookies.
 *
 * It is a file rather than an inline <script> because the pages' CSP pins
 * inline scripts to build-time hashes (scripts/csp-hashes.mjs); a same-origin
 * file is allowed by 'self'. The measurement ID arrives as data-measurement-id.
 */
(function () {
  var script = document.currentScript;
  var id = script && script.getAttribute("data-measurement-id");
  if (!id) return;

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;
  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "granted",
  });
  gtag("js", new Date());
  gtag("config", id, { anonymize_ip: true, send_page_view: true });
})();
