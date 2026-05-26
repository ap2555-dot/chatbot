(function () {
  // Derive the chatbot base URL from this script's own src
  var scriptEl = document.currentScript;
  var BASE_URL = scriptEl
    ? scriptEl.src.replace('/widget.js', '')
    : 'https://productive-north-chatbot.vercel.app';

  // Inject styles
  var style = document.createElement('style');
  style.textContent = [
    '#pn-btn{',
      'position:fixed;bottom:24px;right:24px;',
      'width:60px;height:60px;border-radius:50%;',
      'background:linear-gradient(135deg,#2563EB,#1d4ed8);',
      'border:none;cursor:pointer;',
      'box-shadow:0 4px 20px rgba(37,99,235,0.45);',
      'display:flex;align-items:center;justify-content:center;',
      'z-index:2147483646;transition:transform 0.2s,box-shadow 0.2s;',
      'padding:0;',
    '}',
    '#pn-btn:hover{transform:scale(1.08);box-shadow:0 6px 28px rgba(37,99,235,0.55);}',
    '#pn-badge{',
      'position:absolute;top:-3px;right:-3px;',
      'width:18px;height:18px;border-radius:50%;',
      'background:#ef4444;border:2px solid #fff;',
      'font-size:10px;font-weight:700;color:#fff;',
      'display:flex;align-items:center;justify-content:center;',
      'font-family:system-ui,sans-serif;',
    '}',
    '#pn-panel{',
      'position:fixed;bottom:100px;right:24px;',
      'width:380px;height:580px;',
      'border-radius:16px;overflow:hidden;',
      'box-shadow:0 8px 40px rgba(0,0,0,0.18);',
      'z-index:2147483647;display:none;',
      'border:1px solid rgba(37,99,235,0.2);',
      'background:#fff;',
      'transform:translateY(10px);opacity:0;',
      'transition:transform 0.25s ease,opacity 0.25s ease;',
    '}',
    '#pn-panel.pn-open{',
      'display:block;transform:translateY(0);opacity:1;',
    '}',
    '#pn-panel iframe{width:100%;height:100%;border:none;display:block;}',
    '@media(max-width:500px){',
      '#pn-panel{width:calc(100vw - 20px);right:10px;bottom:90px;height:520px;}',
    '}'
  ].join('');
  document.head.appendChild(style);

  // Build button
  var btn = document.createElement('button');
  btn.id = 'pn-btn';
  btn.title = 'Chat with Productive North';
  btn.setAttribute('aria-label', 'Open chat');

  var badge = document.createElement('div');
  badge.id = 'pn-badge';
  badge.textContent = '1';

  var iconChat = '<svg width="26" height="26" viewBox="0 0 24 24" fill="white"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/></svg>';
  var iconClose = '<svg width="24" height="24" viewBox="0 0 24 24" fill="white"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>';

  btn.innerHTML = iconChat;
  btn.appendChild(badge);
  document.body.appendChild(btn);

  // Build panel
  var panel = document.createElement('div');
  panel.id = 'pn-panel';

  var iframe = document.createElement('iframe');
  iframe.src = BASE_URL + '/';
  iframe.title = 'Productive North Chat';
  panel.appendChild(iframe);
  document.body.appendChild(panel);

  var isOpen = false;

  btn.addEventListener('click', function () {
    isOpen = !isOpen;

    if (isOpen) {
      panel.style.display = 'block';
      // Trigger transition on next frame
      requestAnimationFrame(function () {
        panel.classList.add('pn-open');
      });
      badge.style.display = 'none';
      btn.innerHTML = iconClose;
    } else {
      panel.classList.remove('pn-open');
      setTimeout(function () { panel.style.display = 'none'; }, 260);
      btn.innerHTML = iconChat;
    }
  });
})();
