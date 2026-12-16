const shopLaunch = Date.parse('2026-12-16T20:00:00-03:00');

document.querySelectorAll('a[aria-disabled="true"]').forEach(shop => {
  const controller = new AbortController();
  const on = (event, handler) => shop.addEventListener(event, handler, { signal: controller.signal });
  const open = () => {
    if (Date.now() < shopLaunch) return;
    clearInterval(timer);
    controller.abort();
    shop.textContent = 'SHOP';
    shop.href = 'https://yorkastudio.lojavirtualnuvem.com.br/';
    shop.target = '_blank';
    shop.rel = 'noopener noreferrer';
    shop.removeAttribute('aria-disabled');
    shop.removeAttribute('role');
    shop.removeAttribute('tabindex');
  };
  const timer = setInterval(open, 1000);
  const reset = () => { shop.textContent = 'SHOP'; };
  const toggle = () => {
    shop.textContent = shop.textContent === 'SHOP' ? 'COMING SOON' : 'SHOP';
  };

  on('pointerenter', event => {
    if (event.pointerType === 'mouse') shop.textContent = 'COMING SOON';
  });
  on('pointerleave', event => {
    if (event.pointerType === 'mouse') reset();
  });
  on('click', event => {
    if (event.pointerType !== 'mouse') toggle();
  });
  on('blur', reset);
  on('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggle();
    }
  });
  open();
});
