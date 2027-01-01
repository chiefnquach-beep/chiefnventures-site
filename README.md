# chiefnventures-site

The website of ChiefnVentures LLC, for chiefnventures.com. Hosted on GitHub Pages from `main`: a push is live in about a minute.

- `index.html`, `walk/`: the walkthrough, a side scrolling game in twelve stages. `walk/walk.js` holds the stages (`Z`), their drawings (`D`), the shelf items (`IT`), the clickable bits of lore (`LO`), the pop ups, the final boss (`boss`, `fight`), the TV game (`pong`), the terminal (`exec`), the DJ booth and the guestbook
- `company/index.html`: the short version. Every venture, bytie and contact in plain HTML. It uses the small business page's `style.css`, plus its own small one. The venture texts cover the same ventures as `Z` and `llms.txt`, so keep the facts the same in all three. REFS is worded differently here. The two quotes repeat the small business page. It works without JavaScript. Keep it linked from the home page
- `small-business/index.html`: what small businesses can hire me for. It has its own `style.css`. `examples.js` puts the four examples behind buttons, and the page reads fine without it. `top.js` hides the top call button while another one is on screen. Calls are booked on Cal.com, linked and never embedded. `sbo/` is a short link to it
- `privacy/index.html`: the privacy notice for this site
- `404.html`: the page shown for an address that does not exist
- `style.css`: used by `privacy/`. `plain.css`: used by `404.html`
- `favicon.svg`, `img/`: used by the plain pages. `img/stage-*.webp` are pictures of the stages, `img/share.png` is the link preview, `img/brand.svg` is the logo and name in the top bar
- `fonts/`: Newsreader and Instrument Sans, both under the SIL Open Font License, used by the plain pages except `privacy/`
- `robots.txt`, `sitemap.xml`, `llms.txt`: for search engines and AI tools
- A link such as `/#refs` or `/#the-card-chief` opens that stage
- `guestbook.sql`: the guestbook table and its rules. The key in `walk/walk.js` is Supabase's public key, made to be seen in a browser. The table's rules are what protect it

## Guestbook

A new tag is hidden. In Supabase, open Table Editor, `guestbook`, and set `approved` to true to show it.

## Preview

    python3 -m http.server 8000

Run it in this folder, then open http://localhost:8000/ in a browser. The guestbook uses the shared wall only on chiefnventures.com. Anywhere else, tags stay in your own browser.
