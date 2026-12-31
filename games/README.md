# Games

`games/index.html` is a standalone catalog. Each game lives in its own folder and
owns all of its code and assets.

```text
games/
|-- index.html
|-- games.css
|-- favicon.svg
|-- signal-run/
    |-- index.html
    |-- game.css
    |-- game.js
    |-- cover.png
    `-- favicon.svg
|-- rank-night/
    |-- index.html
    |-- game.css
    |-- game.js
    |-- cover.png
    `-- favicon.svg
|-- most-likely/
    |-- index.html
    |-- game.css
    |-- game.js
    |-- cover.png
    `-- favicon.svg
|-- hot-take-duel/
    |-- index.html
    |-- game.css
    |-- game.js
    |-- cover.png
    `-- favicon.svg
|-- mime-express/
    |-- index.html
    |-- game.css
    |-- phases.css
    |-- game.js
    |-- cover.png
    `-- favicon.svg
|-- blind-rank/
    |-- index.html
    |-- game.css
    |-- game.js
    |-- cover.png
    `-- favicon.svg
|-- triple-vite/
    |-- index.html
    |-- game.css
    |-- game.js
    |-- cover.png
    `-- favicon.svg
`-- price-is-wrong/
    |-- index.html
    |-- game.css
    |-- game.js
    |-- cover.png
    `-- favicon.svg
`-- le-panel/
    |-- index.html
    |-- game.css
    |-- game.js
    |-- cover.png
    `-- favicon.svg
`-- would-you-rather/
    |-- index.html
    |-- game.css
    |-- game.js
    |-- cover.png
    `-- favicon.svg
`-- opinion-impopulaire/
    |-- index.html
    |-- game.css
    |-- game.js
    |-- cover.png
    `-- favicon.svg
`-- caption-battle/
    |-- index.html
    |-- game.css
    |-- game.js
    |-- sheet-1.png
    |-- sheet-2.png
    |-- cover.png
    `-- favicon.svg
`-- secret-rule/
    |-- index.html
    |-- game.css
    |-- game.js
    |-- cover.png
    `-- favicon.svg
`-- smash-or-pass/
    |-- index.html
    |-- game.css
    |-- game.js
    |-- cover.png
    `-- favicon.svg
`-- guess-the-percentage/
    |-- index.html
    |-- game.css
    |-- game.js
    |-- cover.png
    `-- favicon.svg
`-- category-bomb/
    |-- index.html
    |-- game.css
    |-- game.js
    |-- cover.png
    `-- favicon.svg
|-- scene-hijack/
    |-- index.html
    |-- game.css
    |-- game.js
    |-- cover.png
    `-- favicon.svg
|-- telepathie/
    |-- index.html
    |-- game.css
    |-- game.js
    |-- prompts.js
    |-- cover.svg
    `-- favicon.svg
`-- longueur-onde/
    |-- index.html
    |-- game.css
    |-- game.js
    |-- scales.js
    |-- cover.svg
    `-- favicon.svg
```

## Add Another Game

1. Create a folder such as `games/my-game/`.
2. Keep the game's HTML, CSS, JavaScript, images, and other assets in that folder.
3. Add one card to the `game-grid` in `games/index.html`.

Use relative links in the card:

```html
<a href="my-game/">
  <img src="my-game/cover.png" alt="Describe the game">
</a>
```

There is no build step. The catalog and games are copied directly by GitHub Pages.

## Remove A Game

Delete that game's folder and remove its card from `games/index.html`. Nothing in
the blog layouts or styles needs to change.
