# Practice: small HTML, CSS and JavaScript pieces

Four small exercises I built in my first-semester full-stack course, in plain
HTML, CSS and JavaScript. No frameworks, no build step. Open any `index.html`
in a browser and the page renders itself.

| Folder | What it does |
| --- | --- |
| `id-card/` | Builds a student ID card with JavaScript: fills the name, roll number and batch, and sets the photo. |
| `linkedin-post/` | Builds a social post card with JavaScript: user header, post text, and like and comment counts. |
| `player-card/` | Builds a cricket player card with JavaScript: badge text, header colour, name, role, a stats row injected with `innerHTML`, team and jersey number. |
| `recipe-book/` | A recipe book page. Fetches recipes from a public test API with `fetch`, builds a card for each one, and adds Like/Unlike and View More/View Less buttons plus numbered pages. |

Each of the three card folders holds its own `index.html`, `styles.css` and
`script.js`, plus the placeholder photo the page uses.

`recipe-book/` needs an internet connection: it loads recipes from
`dummydata.shop`, a public test API. Offline, the page still lays out but the
cards stay empty and the status line says the recipes could not be loaded.

The markup and the styling came with the exercises. The JavaScript in each
`script.js` is my solution.
