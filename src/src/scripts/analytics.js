// First-party consent gate. No Google request or event backlog before opt-in.
(() => {
  const id = 'G-RRPCYMWP2W';
  if (location.origin !== 'https://www.managementgourmet.com' || window.mgAnalyticsReady) return;
  window.mgAnalyticsReady = true;
  const key = 'mg_consent_v2';
  let active = false;
  let loaded = false;
  const seen = new Set();
  const article = /^\/blog\/[^/]+\/$/.test(location.pathname);
  const pageType = article ? 'article' : location.pathname === '/' ? 'home' :
    location.pathname.split('/')[1];
  const layer = window.dataLayer = window.dataLayer || [];
  const tag = window.gtag = function () { layer.push(arguments); };
  const denied = {ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied'};
  tag('consent','default',{...denied,analytics_storage:'denied',
    functionality_storage:'granted',security_storage:'granted'});
  window['ga-disable-' + id] = true;

  function measure(name, params = {}, once = false) {
    if (!active || (once && seen.has(name))) return;
    if (once) seen.add(name);
    tag('event', name, {send_to:id,content_group:pageType,...params});
  }

  function configure() {
    if (loaded) return;
    loaded = true;
    const url = new URL(location.origin + location.pathname);
    const input = new URLSearchParams(location.search);
    for (const key of ['utm_source','utm_medium','utm_campaign','utm_id','utm_content','utm_term']) {
      const value = input.get(key);
      if (value && /^[a-z0-9_-]{1,80}$/i.test(value) && !/\d{8,}/.test(value)) url.searchParams.set(key,value);
    }
    let referrer = '';
    try { referrer = new URL(document.referrer).origin + '/'; } catch {}
    tag('js',new Date());
    tag('config',id,{
      send_page_view:false, page_location:url.href, page_referrer:referrer,
      allow_google_signals:false, allow_ad_personalization_signals:false,
      cookie_flags:'SameSite=Lax;Secure'
    });
    measure('page_view',{},true);
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(script);
  }

  function apply(prefs) {
    const allowed = prefs?.analytics === true;
    const marketing = prefs?.marketing === true ? 'granted' : 'denied';
    const revoked = active && !allowed;
    active = allowed;
    window['ga-disable-' + id] = !allowed;
    tag('consent','update',{analytics_storage:allowed ? 'granted' : 'denied',
      ad_storage:marketing,ad_user_data:marketing,ad_personalization:marketing});
    if (active) configure();
    if (revoked || prefs?.analytics === false) {
      for (const name of ['_ga','_ga_RRPCYMWP2W']) {
        for (const domain of ['', ';Domain=managementgourmet.com',';Domain=www.managementgourmet.com']) {
          document.cookie = name + '=;Path=/;Max-Age=0;Secure' + domain;
        }
      }
    }
  }
  function restore() {
    try { apply(JSON.parse(localStorage.getItem(key))); } catch { apply(null); }
  }
  window.addEventListener('mg:consent', e => apply(e.detail));
  window.addEventListener('storage', e => { if (e.key === key || e.key === null) restore(); });
  window.addEventListener('pageshow', e => { if (e.persisted) restore(); });
  window.addEventListener('mg:diagnostic-result', e => {
    if (e.detail === 'sent') measure('generate_lead',{form_id:'diagnostic-form',method:'email'});
    if (e.detail === 'failed') measure('diagnostic_error',{form_id:'diagnostic-form'});
  });
  document.addEventListener('input', e => {
    if (e.target.closest('#diagnostic-form') && e.target.id !== 'dg-website') measure('diagnostic_start',{},true);
    if (e.target.closest('#calculadora')) measure('calculator_use',{},true);
    if (e.target.id === 'blog-search') measure('blog_search',{},true);
  });
  document.addEventListener('click', e => {
    const el = e.target.closest('a,button');
    if (!el) return;
    const href = el.getAttribute('href') || '';
    if (el.id === 'dg-wa-direct' || href.startsWith('https://wa.me/')) {
      const placement = el.id === 'dg-wa-direct' ? 'form' : el.id === 'dg-whatsapp-confirm' ?
        'after_form' : el.id === 'direct-whatsapp-cta' ? 'diagnostic' : el.closest('footer') ? 'footer' :
        el.closest('main') ? 'service' : 'floating';
      measure('whatsapp_click',{placement});
    } else if (href.startsWith('mailto:')) measure('email_click');
    else if (href.startsWith('tel:')) measure('phone_click');
    else if (el.id === 'send-roi-btn') measure('calculator_contact');
    else if (el.hasAttribute('data-prefill-prompt')) measure('service_contact');
    else if (href.endsWith('#diagnostico')) measure('diagnostic_click');
    else if (el.hasAttribute('data-filter-cat')) measure('service_filter');
  });
  if (article) document.addEventListener('scroll', () => {
    if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight * 0.9)
      measure('article_scroll_90',{},true);
  }, {passive:true});
  restore();
})();
