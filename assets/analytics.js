(function () {
  var MEASUREMENT_ID = 'G-3HF7H0BQ7M';

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () {
    window.dataLayer.push(arguments);
  };

  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(MEASUREMENT_ID);
  document.head.appendChild(script);

  window.gtag('js', new Date());
  window.gtag('config', MEASUREMENT_ID);

  document.addEventListener('click', function (event) {
    if (!window.gtag) return;

    var copyBtn = event.target.closest && event.target.closest('[data-copy-text]');
    if (copyBtn) {
      window.gtag('event', 'copy_line_command', {
        event_category: 'engagement',
        event_label: copyBtn.getAttribute('data-copy-text') || 'copy_command',
        page_location: window.location.href
      });
      return;
    }

    var link = event.target.closest && event.target.closest('a[href]');
    if (!link) return;

    var href = link.getAttribute('href') || '';
    if (href.indexOf('docs.google.com/forms') !== -1) {
      window.gtag('event', 'assessment_click', {
        event_category: 'lead_generation',
        event_label: link.textContent.trim() || 'Health Assessment',
        link_url: link.href,
        page_location: window.location.href
      });
      return;
    }

    if (href.indexOf('line.me/R/ti/p/') !== -1 || href.indexOf('line-oa-qr.png') !== -1) {
      window.gtag('event', 'line_contact_click', {
        event_category: 'lead_generation',
        event_label: link.textContent.trim() || 'LINE contact',
        link_url: link.href,
        page_location: window.location.href
      });
    }
  });
})();
