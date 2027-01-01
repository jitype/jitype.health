(function () {
  var MEASUREMENT_ID = 'G-3HF7H0BQ7M';
  var UTM_KEY = 'jitype_utm_v1';

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () {
    window.dataLayer.push(arguments);
  };

  /* ── Capture & persist UTM parameters across internal navigation ── */
  function readUtmFromUrl() {
    try {
      var params = new URLSearchParams(window.location.search);
      var keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
      var found = {};
      var hasAny = false;
      keys.forEach(function (k) {
        var v = params.get(k);
        if (v) {
          found[k] = v;
          hasAny = true;
        }
      });
      if (hasAny) {
        sessionStorage.setItem(UTM_KEY, JSON.stringify(found));
        return found;
      }
      var saved = sessionStorage.getItem(UTM_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {};
    }
  }

  var utm = readUtmFromUrl();

  function withUtm(payload) {
    var out = {};
    Object.keys(payload).forEach(function (k) { out[k] = payload[k]; });
    if (utm.utm_source) out.traffic_source = utm.utm_source;
    if (utm.utm_medium) out.traffic_medium = utm.utm_medium;
    if (utm.utm_campaign) out.traffic_campaign = utm.utm_campaign;
    if (utm.utm_content) out.traffic_content = utm.utm_content;
    return out;
  }

  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(MEASUREMENT_ID);
  document.head.appendChild(script);

  window.gtag('js', new Date());
  window.gtag('config', MEASUREMENT_ID);

  /* ── Click & Funnel Interaction Tracking ── */
  document.addEventListener('click', function (event) {
    if (!window.gtag) return;

    var copyBtn = event.target.closest && event.target.closest('[data-copy-text]');
    if (copyBtn) {
      window.gtag('event', 'copy_line_command', withUtm({
        event_category: 'engagement',
        event_label: copyBtn.getAttribute('data-copy-text') || 'copy_command',
        page_location: window.location.href
      }));
      return;
    }

    var selectorBtn = event.target.closest && event.target.closest('.selector-btn[data-match]');
    if (selectorBtn) {
      window.gtag('event', 'selector_click', withUtm({
        event_category: 'engagement',
        event_label: selectorBtn.getAttribute('data-match') || 'selector',
        page_location: window.location.href
      }));
      return;
    }

    var faqBtn = event.target.closest && event.target.closest('.home-faq-q, .faq-q');
    if (faqBtn) {
      window.gtag('event', 'faq_open', withUtm({
        event_category: 'engagement',
        event_label: (faqBtn.textContent || '').replace(/[＋+]/g, '').trim().slice(0, 60),
        page_location: window.location.href
      }));
      return;
    }

    var link = event.target.closest && event.target.closest('a[href]');
    if (!link) return;

    var href = link.getAttribute('href') || '';
    if (href.indexOf('docs.google.com/forms') !== -1) {
      window.gtag('event', 'assessment_click', withUtm({
        event_category: 'lead_generation',
        event_label: link.textContent.trim() || 'Health Assessment',
        link_url: link.href,
        page_location: window.location.href
      }));
      return;
    }

    if (href.indexOf('line.me/R/ti/p/') !== -1 || href.indexOf('line-oa-qr.png') !== -1) {
      window.gtag('event', 'line_contact_click', withUtm({
        event_category: 'lead_generation',
        event_label: link.textContent.trim() || 'LINE contact',
        link_url: link.href,
        page_location: window.location.href
      }));
    }
  });
})();
