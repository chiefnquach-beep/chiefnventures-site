# chiefnventures-site

The website of ChiefnVentures LLC, for chiefnventures.com. Hosted on GitHub Pages from `main`: a push is live in about a minute.

- `index.html`, `walk/`: the walkthrough, a side scrolling game in twelve stages. `walk/walk.js` holds the stages (`Z`), their drawings (`D`), the shelf items (`IT`), the clickable bits of lore (`LO`), the pop ups, the final boss (`boss`, `fight`), the TV game (`pong`), the DJ booth and the guestbook
- `company/index.html`: company, bytie, contact in plain HTML. It works without JavaScript. Keep it linked from the home page
- `privacy/index.html`: the privacy notice for this site
- `cv.pdf`: the public CV, linked small from the welcome pop up, the ending and the footer
- `404.html`: the page shown for an address that does not exist
- `style.css`, `favicon.svg`, `img/`: used by the plain pages
- `guestbook.sql`: the guestbook table and its rules. The key in `walk/walk.js` is Supabase's public key, made to be seen in a browser. The table's rules are what protect it

## Guestbook

A new tag is hidden. In Supabase, open Table Editor, `guestbook`, and set `approved` to true to show it.

## Preview

    python3 -m http.server 8000

Run it in this folder, then open http://localhost:8000/ in a browser. The guestbook uses the shared wall only on chiefnventures.com. Anywhere else, tags stay in your own browser.
