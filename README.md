# chiefnventures-site

The website of ChiefnVentures LLC, for chiefnventures.com. Hosted on GitHub Pages from `main`: a push is live in about a minute.

- `index.html`, `walk/`: the walkthrough, a side scrolling game in twelve stages. `walk/walk.js` holds the stages (`Z`), their drawings (`D`), the shelf items (`IT`), the clickable bits of lore (`LO`), the pop ups, the final boss (`boss`, `fight`), the TV game (`pong`), the terminal (`exec`), the DJ booth and the guestbook
- `company/index.html`: the short version. Every venture, bytie and contact in plain HTML. The venture texts repeat the ones in `Z`: change both, and `llms.txt`. It works without JavaScript. Keep it linked from the home page
- `small-business/index.html`: what small businesses can hire me for. `demo.js` only turns the three sample jobs into buttons, so the page reads fine without it. `call.js` writes the email for a call; it sends and saves nothing. `sbo/` is a short link to it
- `privacy/index.html`: the privacy notice for this site
- `404.html`: the page shown for an address that does not exist
- `style.css`, `favicon.svg`, `img/`: used by the plain pages. `img/stage-*.webp` are pictures of the stages, `img/share.png` is the link preview
- `robots.txt`, `sitemap.xml`, `llms.txt`: for search engines and AI tools
- A link such as `/#refs` or `/#the-card-chief` opens that stage
- `guestbook.sql`: the guestbook table and its rules. The key in `walk/walk.js` is Supabase's public key, made to be seen in a browser. The table's rules are what protect it

## Guestbook

A new tag is hidden. In Supabase, open Table Editor, `guestbook`, and set `approved` to true to show it.

## Preview

    python3 -m http.server 8000

Run it in this folder, then open http://localhost:8000/ in a browser. The guestbook uses the shared wall only on chiefnventures.com. Anywhere else, tags stay in your own browser.
