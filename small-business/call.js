// Writes the email for someone who wants a call. Nothing leaves the page until they send it themselves.
(() => {
  const $ = id => document.getElementById(id), to = 'hello@chiefnventures.com', subject = 'Can we talk?';
  const picked = id => [...$(id).children].filter(b => b.getAttribute('aria-pressed') === 'true').map(b => b.textContent.toLowerCase());
  const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
  const zone = () => {
    try { return new Intl.DateTimeFormat('en-US', { timeZoneName: 'longGeneric' }).formatToParts(new Date()).find(p => p.type === 'timeZoneName').value; } catch { return ''; }
  };
  const lines = () => {
    const biz = $('c-biz').value.trim(), tel = $('c-tel').value.trim(), z = zone();
    const unsure = picked('c-job').includes('not sure yet'), jobs = picked('c-job').filter(j => j !== 'not sure yet'), when = picked('c-when');
    const out = ['Hi Chief,', biz ? `I'd like to set up a call about my business, ${biz}.` : "I'd like to set up a call about my business."];
    if (jobs.length) out.push(`I want ${list(jobs)} handled${unsure ? ", and I'm not sure what else yet" : ''}.`);
    else if (unsure) out.push("I'm not sure yet what should get handled first.");
    if (when.length) out.push(`I'm usually free ${list(when.map(w => w === 'weekends' ? 'on weekends' : 'in the ' + w))}${z ? ` (${z})` : ''}.`);
    if (tel) out.push(`You can call me at ${tel}.`);
    return out;
  };
  const write = () => {
    const all = lines(), body = all.join('\n\n');
    $('c-note').replaceChildren(...all.map(t => { const p = document.createElement('p'); p.textContent = t; return p; }));
    $('c-mail').href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`;
    $('c-gmail').href = `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };
  for (const b of document.querySelectorAll('#caller .chips button')) {
    b.setAttribute('aria-pressed', 'false');
    b.onclick = () => { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); write(); };
  }
  $('c-biz').oninput = $('c-tel').oninput = write;
  $('c-copy').onclick = async () => {
    try { await navigator.clipboard.writeText(lines().join('\n\n')); $('c-said').textContent = `Copied. Paste it into an email to ${to}.`; }
    catch { $('c-said').textContent = `Could not copy. Select the note and email it to ${to}.`; }
  };
  write(); $('caller').hidden = false;
})();
