// Puts the four examples behind buttons. Without this file they all show.
(() => {
  const all = [...document.querySelectorAll('.leak')], tabs = document.createElement('div');
  tabs.className = 'tabs'; tabs.setAttribute('role', 'group'); tabs.setAttribute('aria-label', 'Pick an example');
  const keys = all.map((l, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = l.dataset.tab;
    b.onclick = () => all.forEach((o, j) => { o.hidden = j !== i; keys[j].setAttribute('aria-pressed', j === i); });
    return b;
  });
  tabs.append(...keys); all[0].before(tabs); all[0].parentNode.classList.add('tabbed'); keys[0].click();
})();
