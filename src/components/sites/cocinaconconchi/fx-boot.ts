/**
 * Pre-paint flag for the scroll animations, inlined in <head>. It turns them on only when the browser can run them
 * and the reader has not asked for reduced motion, and turns them off again if the page script never starts,
 * so content is never left hidden.
 */
export const FX_BOOT_SCRIPT =
  "(function(d){if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;" +
  "d.classList.add('fx');setTimeout(function(){if(!d.hasAttribute('data-fx-ready'))d.classList.remove('fx')},4000)})(document.documentElement)";
