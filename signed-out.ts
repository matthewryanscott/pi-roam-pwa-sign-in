// The head script runs before React mounts the signed-out page.
export const source = String.raw`(() => {
  if (window.top !== window || !window.isSecureContext) return;
  const observer = new MutationObserver(() => {
    const heading = document.querySelector('.pi-roam-signed-out h1');
    if (!heading) return;
    observer.disconnect();
    const panel = document.createElement('div');
    panel.style.display = 'grid';
    panel.style.gap = '10px';
    panel.style.marginTop = '16px';
    panel.style.maxWidth = '24rem';
    const hint = document.createElement('p');
    hint.textContent = 'In Safari, choose Sign in another device. Copy your own link and paste it here.';
    const input = document.createElement('input');
    input.type = 'password';
    input.autocomplete = 'off';
    input.placeholder = 'Paste sign-in link';
    input.setAttribute('aria-label', input.placeholder);
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'Sign in';
    for (const control of [input, button]) {
      Object.assign(control.style, { minHeight: '46px', minWidth: '0', padding: '8px 12px',
        borderRadius: '10px', fontSize: '16px', border: '1px solid currentColor', color: 'inherit', background: 'transparent' });
    }
    button.style.background = '#2555bb';
    button.style.color = 'white';
    button.style.border = 'none';
    const error = document.createElement('p');
    error.setAttribute('role', 'alert');
    const clear = () => { input.value = ''; };
    window.addEventListener('pagehide', clear);
    input.addEventListener('input', () => { error.textContent = ''; });
    input.addEventListener('keydown', event => { if (event.key === 'Enter') button.click(); });
    button.addEventListener('click', () => {
      const prefix = location.origin + '/_pi-roam/sign-in/link/#';
      const link = input.value.trim();
      clear();
      const token = link.slice(prefix.length);
      if (!link.startsWith(prefix) || !/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}\.[A-Za-z0-9_-]{22}$/i.test(token)) {
        error.textContent = 'Use a fresh device link for ' + location.host + '.';
        input.focus();
        return;
      }
      location.replace(prefix + token);
    });
    panel.append(hint, input, button, error);
    heading.parentElement.append(panel);
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();`;
