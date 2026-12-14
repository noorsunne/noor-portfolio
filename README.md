# Noor Fatima portfolio

Plain HTML, CSS and JavaScript. No installation and no build tools.
Open `index.html` in a browser to see it.

## Add your details (only `js/content.js`)
1. `links`: GitHub, LinkedIn, email, CV, contact form address.
2. `projects`: paste each repository URL into `github`, a demo into `demo`,
   and put screenshots in `assets/`, e.g. `image: "assets/cardiolens.png"`.
3. `certificates`: date, image and verification link.
4. `experience`: internship dates. Check every sentence is accurate.
5. Set `draft: false` to hide the "to be added" labels.

## Contact form
Create a free form at https://formspree.io, copy its URL into
`links.formEndpoint`, then send yourself a test message.

## Publish with GitHub Pages
1. Create a repository named `your-username.github.io`.
2. Upload the contents of this folder (index.html at the top level).
3. In Settings > Pages, deploy from the `main` branch.
4. The site appears at `https://your-username.github.io` after a few minutes.

## Change the character
`js/character.js` draws her; the poses are in `css/styles.css` under
"character rig". To use commissioned artwork instead, return your own SVG from
`NoorCharacter(pose)`.

`build.py` is only needed if you change the page layout or scenes
(`python3 build.py` rewrites index.html).
