document.querySelectorAll('a[aria-disabled="true"]').forEach(shop => {
  const reset = () => { shop.textContent = 'SHOP'; };
  const toggle = () => {
    shop.textContent = shop.textContent === 'SHOP' ? 'COMING SOON' : 'SHOP';
  };

  shop.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') shop.textContent = 'COMING SOON';
  });
  shop.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse') reset();
  });
  shop.addEventListener('click', event => {
    if (event.pointerType !== 'mouse') toggle();
  });
  shop.addEventListener('blur', reset);
  shop.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggle();
    }
  });
});
