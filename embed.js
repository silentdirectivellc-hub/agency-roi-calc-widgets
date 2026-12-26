/* CalcEmbed v1.0 — Zero-dependency one-line ROI calculator loader */
(function() {
  var ALLOWED = {
    'roas-leak': true,
    'missed-call-roi': true,
    'cfo-cost-recovery': true,
    'b2b-pipeline-roi': true
  };
  var script = document.currentScript;
  if (!script) return;
  var widget = (script.getAttribute('data-widget') || 'roas-leak').trim();
  if (!ALLOWED[widget]) widget = 'roas-leak';

  var origin = (script.getAttribute('data-origin') || "https://bm16-calcembed.pages.dev").replace(/\/+$/, '');
  var accent = (script.getAttribute('data-accent') || '').trim();
  var ctaUrl = (script.getAttribute('data-cta-url') || '').trim();
  var ctaLabel = (script.getAttribute('data-cta-label') || '').trim();
  var hidePartners = (script.getAttribute('data-hide-partners') || '').trim();
  var targetSel = (script.getAttribute('data-target') || '').trim();

  var qs = new URLSearchParams();
  qs.set('embed', '1');
  if (/^#[0-9a-fA-F]{6}$/.test(accent)) qs.set('accent', accent);
  if (/^https:\/\//i.test(ctaUrl) || /^mailto:/i.test(ctaUrl)) qs.set('cta', ctaUrl);
  if (ctaLabel) qs.set('cta_label', ctaLabel.slice(0, 48));
  if (hidePartners === '1') qs.set('hide_partners', '1');

  var wrap = document.createElement('div');
  wrap.className = 'calcembed-wrap';
  wrap.style.cssText = 'width:100%;max-width:920px;margin:0 auto;';

  var frame = document.createElement('iframe');
  frame.src = origin + '/widgets/' + widget + '.html?' + qs.toString();
  frame.title = 'CalcEmbed ' + widget + ' calculator';
  frame.loading = 'lazy';
  frame.style.cssText = 'width:100%;min-height:560px;height:620px;border:0;border-radius:14px;display:block;background:transparent;';
  frame.setAttribute('scrolling', 'no');
  wrap.appendChild(frame);

  var badge = document.createElement('div');
  badge.style.cssText = 'display:flex;justify-content:space-between;align-items:center;padding:8px 4px 0;font-family:system-ui,-apple-system,sans-serif;font-size:12px;color:#6f665a;';
  var link = document.createElement('a');
  link.href = origin + '/?ref=embed_' + encodeURIComponent(widget);
  link.target = '_blank';
  link.rel = 'noopener';
  link.textContent = 'Powered by CalcEmbed';
  link.style.cssText = 'color:#554d42;text-decoration:none;font-weight:500;';
  badge.appendChild(document.createTextNode('Interactive ROI estimate'));
  badge.appendChild(link);
  wrap.appendChild(badge);

  var mount = targetSel ? document.querySelector(targetSel) : null;
  if (mount) {
    mount.appendChild(wrap);
  } else if (script.parentNode) {
    script.parentNode.insertBefore(wrap, script.nextSibling);
  }

  window.addEventListener('message', function(ev) {
    if (!ev || !ev.data || ev.data.type !== 'calcembed:resize') return;
    if (ev.source !== frame.contentWindow) return;
    var h = Number(ev.data.height);
    if (h >= 320 && h <= 2400) {
      frame.style.height = h + 'px';
    }
  });
})();
