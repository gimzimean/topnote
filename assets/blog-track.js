// 블로그 방문·버튼·가입 출처 기록(대표 2026-12-23). 이름·연락처 등은 남기지 않는다: 글 이름, 어디서 왔는지, 임의의 기기 번호만.
(function () {
  try {
    var ua = navigator.userAgent || '';
    if (navigator.webdriver || /bot|crawl|spider|slurp|Yeti|Headless|Lighthouse|preview|facebookexternalhit/i.test(ua) || location.hostname !== 'beet.my') return;
    var page = location.pathname.replace(/index\.html$/, '');
    var slug = (page.split('/').pop() || 'home').replace(/\.html$/, '').slice(0, 60);
    var q = new URLSearchParams(location.search), host = '';
    try { host = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, '') : ''; } catch (e) {}
    var from = q.get('utm_source') || (!host ? 'direct' : host === 'beet.my' ? 'beet'
      : /(^|\.)google\./.test(host) ? 'google' : /(^|\.)naver\.com$/.test(host) ? 'naver' : /(^|\.)daum\.net$/.test(host) ? 'daum' : /(^|\.)bing\.com$/.test(host) ? 'bing'
      : /chatgpt|openai/.test(host) ? 'chatgpt' : /perplexity/.test(host) ? 'perplexity' : /gemini/.test(host) ? 'gemini' : /claude\.ai/.test(host) ? 'claude' : host);
    from = String(from).replace(/[^\w.-]/g, '').slice(0, 40) || 'direct';
    // 웹앱과 같은 기기 번호를 써서 '블로그 → 웹 가입'이 한 사람으로 이어진다.
    var KEY = 'topnote.funnel-device', id;
    var fresh = function () { return (window.crypto && crypto.randomUUID && crypto.randomUUID()) || '00000000-0000-4000-8000-' + String(Date.now()).slice(-12); };
    try { id = localStorage.getItem(KEY); if (!id) { id = fresh(); localStorage.setItem(KEY, id); } } catch (e) { id = fresh(); }
    // 처음 본 채널만 기억한다(광고 등으로 먼저 온 사람은 그대로 둔다).
    try { if (!localStorage.getItem('topnote.attribution')) localStorage.setItem('topnote.attribution', JSON.stringify({ source: 'blog', campaign: slug, content: from, at: new Date().toISOString() })); } catch (e) {}
    var send = function (path, content) {
      var k = 'sb_publishable_bh8B8BvCaWUo_ikNX4eQIQ_R-1AgXQc';
      fetch('https://rtedhhpfynmrldnaddxl.supabase.co/rest/v1/marketing_events', { method: 'POST', keepalive: true,
        headers: { apikey: k, Authorization: 'Bearer ' + k, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({ event_name: 'page_view', session_id: id, utm_source: 'blog', utm_campaign: slug, utm_content: content, path: path }) }).catch(function () {});
    };
    send(page.slice(0, 200), 'from_' + from);
    document.querySelectorAll('a[href]').forEach(function (a) {
      var h = a.getAttribute('href'), kind = '';
      if (/^https:\/\/apps\.apple\.com\/kr\/app\/id6813747102/.test(h)) { kind = 'go_ios'; a.href = 'https://apps.apple.com/kr/app/id6813747102?pt=129480827&ct=' + encodeURIComponent(('blog.' + slug).slice(0, 40)) + '&mt=8'; }
      else if (/^https:\/\/play\.google\.com\/store\/apps\/details\?id=com\.topnote\.app/.test(h)) { kind = 'go_android'; a.href = 'https://play.google.com/store/apps/details?id=com.topnote.app&referrer=' + encodeURIComponent('utm_source=blog&utm_medium=organic&utm_campaign=' + slug + '&utm_content=' + from); }
      else if (/^(https:\/\/beet\.my)?\/saju\/?$/.test(h)) { kind = 'go_saju'; a.href = '/saju/?utm_source=blog&utm_campaign=' + encodeURIComponent(slug) + '&utm_content=' + encodeURIComponent(from); }
      if (kind) a.addEventListener('click', function () { send('/go/', kind); });
    });
  } catch (e) { /* 기록용이라 실패해도 글은 그대로 보인다 */ }
})();
