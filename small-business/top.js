// The call button at the top waits while another call button is on screen. Without this file it always shows.
(() => {
  const top = document.querySelector('.top'), nav = top.querySelector('nav'), btn = top.querySelector('.btn'), seen = new Set();
  if (!window.IntersectionObserver) return;
  const watch = new IntersectionObserver(list => {
    for (const e of list) seen[e.isIntersecting ? 'add' : 'delete'](e.target);
    nav.style.setProperty('--gap', btn.offsetWidth + 32 + 'px');
    top.classList.toggle('wait', seen.size > 0);
  }, { rootMargin: '-68px 0px 0px' });
  setTimeout(() => top.classList.add('ready'), 300); // no movement while the page opens
  for (const b of document.querySelectorAll('.hero .btn, #c-book')) watch.observe(b);
})();
