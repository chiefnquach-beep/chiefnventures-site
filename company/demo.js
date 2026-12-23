// The offer demo. Without this file every story is still readable, with both endings shown.
(() => {
  const demo = document.getElementById('demo'), stories = [...demo.querySelectorAll('.story')];
  const button = (text, press) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = text; b.setAttribute('aria-pressed', 'false'); b.onclick = press;
    return b;
  };
  const press = (all, one) => all.forEach(b => b.setAttribute('aria-pressed', b === one));
  const tabs = document.createElement('div');
  tabs.className = 'tabs'; tabs.setAttribute('role', 'group'); tabs.setAttribute('aria-label', 'Pick a job');
  const keys = stories.map((s, i) => {
    const end = s.querySelector('.end'), ends = [...end.children], picks = document.createElement('div');
    picks.className = 'picks'; picks.setAttribute('role', 'group'); picks.setAttribute('aria-label', 'Your answer');
    end.setAttribute('aria-live', 'polite');
    const answers = ends.map(p => {
      p.hidden = true;
      return button(p.dataset.pick, () => { press(answers, answers[ends.indexOf(p)]); ends.forEach(e => { e.hidden = e !== p; }); });
    });
    const wait = document.createElement('p');
    wait.className = 'wait'; wait.textContent = 'Your call. Nothing moves until you pick.';
    end.append(wait); ends.push(wait);
    picks.append(...answers); end.before(picks);
    s.hidden = i > 0;
    return button(s.dataset.tab, () => { press(keys, keys[i]); stories.forEach(o => { o.hidden = o !== s; }); });
  });
  tabs.append(...keys); press(keys, keys[0]); demo.prepend(tabs); demo.classList.add('on');
})();
