const CART = 'cart-button';
export { CART as CART_BUTTON_ID };

/** A small copy of the picture, thrown into the cart. */
export const flyToCart = (from: HTMLImageElement | null) => {
  const cart = document.getElementById(CART);
  if (!from || !cart || typeof from.animate !== 'function' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const start = from.getBoundingClientRect();
  const end = cart.getBoundingClientRect();
  const copy = from.cloneNode() as HTMLImageElement;
  copy.removeAttribute('class');
  Object.assign(copy.style, {
    position: 'fixed',
    zIndex: '60',
    left: `${start.left}px`,
    top: `${start.top}px`,
    width: `${start.width}px`,
    height: `${start.height}px`,
    objectFit: 'cover',
    borderRadius: '1rem',
    pointerEvents: 'none',
  });
  document.body.append(copy);

  const x = end.left + end.width / 2 - (start.left + start.width / 2);
  const y = end.top + end.height / 2 - (start.top + start.height / 2);
  copy
    .animate(
      [
        { transform: 'none', opacity: 0.9 },
        { transform: `translate(${x * 0.55}px, ${y * 0.85}px) scale(0.3) rotate(-10deg)`, opacity: 0.9, offset: 0.6 },
        { transform: `translate(${x}px, ${y}px) scale(0.04)`, opacity: 0.4 },
      ],
      { duration: 750, easing: 'cubic-bezier(0.5, 0, 0.3, 1)' },
    )
    .finished.finally(() => copy.remove());
};
