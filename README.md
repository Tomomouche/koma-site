# KOMA – demo website

Student project – M2 Digital Marketing Strategy, Inalco (2026)
Justine Descauchereux, Benjamin Chauzet, Daniela Zingaliuc, Tomomi Launois, Ondine Lovichi

KOMA is a fictional brand of wooden board-game inserts, laser-cut in France. This static site shows the **Conversion** and **Retention** parts of our strategy.

## Languages

English is the default (site root). The French version is in `/fr/` with the same pages. Every page has an **FR | EN** switch that opens the same page in the other language, and `hreflang` tags tell search engines which version is which (one site per language, never mixed).

## Pages

- `index.html` – homepage: value proposition, “Find my insert” search with live results, trust bar, best sellers, animated before / after (#AvantAprèsKOMA), how it works, reviews, gift ideas, referral (“Give €5, get €5”), newsletter with explicit consent.
- `shop.html` – all 12 inserts, filter by name and price range.
- `inserts/<game>.html` – one landing page per game (SEO silo `/inserts/`): message match, price, fit and trust above the fold, no main menu, sticky “Add to cart” on mobile, tabs Description / Reviews / FAQ, cross-sell.
- `reviews.html` – all reviews, filter by game.
- `wingspan.html` – redirects to `inserts/wingspan.html`.

## Honesty notes

- KOMA is fictional: nothing is sold and no data is collected. Cart, search, newsletter, review form and cookie banner are front-end demos.
- Product images are generated illustrations (`assets/img/*.svg`), not photos.
- Reviews are **sample reviews written by the project team** and are labelled as such on every page.
- Game names are trademarks of their owners; inserts are presented as compatible accessories.

## Publish with GitHub Pages

1. Upload all files to the repository, keeping the `assets` and `inserts` folders.
2. Settings › Pages › Source: “Deploy from a branch”, branch `main`, folder `/ (root)` › Save.
3. The site is live at `https://<username>.github.io/<repository>/`.
