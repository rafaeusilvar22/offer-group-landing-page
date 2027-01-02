# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A single-page landing site (pt-BR) for "Ofertaman", a WhatsApp group that posts deals from Shopee, Amazon and Mercado Livre. Plain static HTML/CSS/JS: no build step, no package manager, no tests. The only dependency is GSAP 3.13, loaded from jsDelivr in `index.html`. All user-facing copy is Brazilian Portuguese; `LEIA-ME.txt` is the owner-facing readme.

## Preview

```sh
python3 -m http.server 8765 --bind 127.0.0.1   # then open http://127.0.0.1:8765/
node -e "new Function(require('fs').readFileSync('js/script.js','utf8'))"   # quick syntax check
```

## Architecture and invariants

**Content lives in `index.html`, behavior lives in `js/script.js`.** Every section's text (pain cards, features, product showcase, price comparison, categories, FAQ) is static HTML so Google and Bing can index it. Do not move content back into JS-generated `innerHTML`. `script.js` only does the following:
- sets the group link on `.go` elements
- reports clicks on `.go` links as conversions: Google Ads `conversion` and Meta Pixel `Lead` (base tags are in the `<head>` of `index.html`)
- opens and closes the privacy policy modal (`#privacidade`)
- runs the showcase carousel (`#track`, `#prev`/`#next`, auto-advance)
- swaps the showcase cards for the live ones in `/ofertas.json` (see "Live showcase" below)
- shows the "Vitrine do Ofertaman" categories from `/produtos/categorias.json` (see "Catalog pages" below)
- runs the scroll reveal (`.rv`/`.on` classes, plus `.rows.on` for the comparison bars)
- highlights the pill nav item for the visible section
- runs the GSAP hero intro and the animated WhatsApp chat in the phone

**Values duplicated across files (keep them in sync):**
- WhatsApp invite link: in the `href` of every `a.go` in `index.html`, in `LINK_DO_GRUPO` in `script.js` *and* in the header of `produtos-modelo.html`.
- FAQ: the `<details>` in `#faqs` *and* the `FAQPage` block of the JSON-LD in `<head>`.
- Site URL: `https://ofertaman.com.br/` (no www, trailing slash) appears in `index.html` (canonical, og/twitter, JSON-LD), `robots.txt` and `sitemap.xml`.
- Last-modified date: `<lastmod>` in `sitemap.xml` and `dateModified` in the WebPage JSON-LD. Bump both when content changes.
- `a33ce24e159a8ba5101689d851e537ad.txt` at the root is the IndexNow key file (its content is the key). Keep it.
- Privacy policy: the `<dialog id="privacidade">` in `index.html` (opened from the footer or by the URL `/#privacidade`; kept short on purpose) names the trackers, cookies and third-party hosts the site uses. Update it and its visible date when any of those change.
- `404.html` uses root-absolute paths (`/css/...`, `/img/...`) because hosts serve it from any URL depth.
- Products appear in the showcase HTML and, separately, in `chatMsgs` in `script.js` (the phone chat messages).
- Cache-busting: `css/style.css?v=…` and `js/script.js?v=…` in `index.html` (CSS also in `404.html` and `produtos-modelo.html`, which also has `js/produtos.js?v=…`). Bump the date whenever CSS or JS changes, or phones mix new HTML with cached old CSS (e.g. `.sr-only` text showing).
- Prices are illustrative. Never add `Product`/`Offer` structured data for them.

**Live showcase (`/ofertas.json`).** The pega-oferta panel (a separate project) publishes `/ofertas.json` and the photos in `/ofertas/*.jpg` straight to Netlify with a file-digest deploy: it keeps every other file that is live and only replaces those. They are not in this repo, and a deploy from this repo removes them until the panel's next check (it republishes within ~20 minutes). The JSON is `{atualizado_em, ofertas:[{id, titulo, loja, preco, preco_antigo, desconto, cupom, link, foto, enviada_em}]}`, at most 12 items. `script.js` validates each item (https link, `/ofertas/<name>.jpg` photo, numeric price), builds `.prod.live` cards with `createElement`/`textContent` only (never `innerHTML`: the titles come from third-party groups), and needs at least 3 valid items; otherwise the static illustrative cards stay. With live cards, JS also swaps the `#vitrine` heading to "Acabou de sair no grupo", the `.sub` text (with "Atualizado há N min" from `atualizado_em`) and the track `aria-label`; the HTML keeps the "já passou pelo grupo" copy because it describes the illustrative fallback cards. The live cards link to the store with `rel="sponsored noopener"` and the note under the carousel switches to the affiliate disclosure (plus the Amazon Associates line when an Amazon offer is shown). The static cards in `index.html` remain the no-JS/SEO fallback: keep them.

**Catalog pages ("Produtos vitrine", `/produtos/...`).** The panel's "Produtos vitrine" section keeps categories and products (no prices: prices change all the time, so the pages send people to the WhatsApp group for today's price; the store link is secondary). The panel generates static pages from `produtos-modelo.html` and publishes them with the same file-digest deploy as the live showcase:
- Generated files: `/produtos/index.html` (all categories), `/produtos/<categoria>/index.html`, `/produtos/<categoria>/<produto>/index.html` and `/sitemap-produtos.xml`. They are not in this repo. **Never create files under `/produtos/` or a `sitemap-produtos.xml` here**: the panel owns those paths and replaces them. A deploy from this repo removes them until the panel notices (it checks every 2 minutes while the catalog has pages).
- URLs (slugs) never change after creation because ads point to them.
- `produtos-modelo.html` is the layout: head (tags, pixel, fonts, CSS), header and footer. It has no `.dock`: the floating mobile group button is only on the home page (owner's request). The panel downloads it from the live site (cached by sha, so a change here regenerates every page on the next publish) and replaces `{{titulo}}`, `{{descricao}}`, `{{url}}`, `{{imagem}}` (already HTML-escaped) and `{{conteudo}}` (the page body, built by the panel). `{{conteudo}}` is required. Do not write those markers anywhere else in the file (not even in comments): they would be replaced there too. The block between `<!--so-no-modelo-->` and `<!--/so-no-modelo-->` is removed from generated pages (it holds the template's own `noindex`). `robots.txt` also disallows the template.
- The body uses these classes, styled in the "Produtos vitrine" block at the end of `css/style.css`: `.pv` (wrapper, with `data-pagina="indice|categoria|produto"`, `data-categoria`, `data-produto`), `.pv-indice`/`.pv-categoria`/`.pv-produto`, `.pv-migalhas`, `.pv-topo`, `.pv-aviso`, `.pv-categorias` > `.pv-cat` (`.pv-cat-nome`, `.pv-cat-qtd`), `.pv-grade` > `.pv-card` (`.pv-card-foto`, `.pv-card-corpo`, `.pv-card-titulo`), `.pv-loja`, `.pv-acoes`, `.pv-loja-link` (`.sm`; `data-loja`, `data-produto`, `data-categoria`), `.pv-destaque`, `.pv-foto`, `.pv-info`, `.pv-aviso-texto`, `.pv-relacionados`, `.pv-nota`. Group buttons are `a.go.cta` with `href="/"` as a fallback: `js/produtos.js` copies the real invite link from the header `.go` of the template.
- `js/produtos.js` (template only, not `script.js`): sets the group link, reports `.go` clicks like the home page (Google Ads conversion + Meta `Lead`), sends Meta `ViewContent` on product pages and a custom `CliqueLoja` event (plus gtag `clique_loja`) on store clicks.
- The panel also publishes `/produtos/categorias.json` (`{atualizado_em, categorias:[{nome, descricao, url, qtd, foto}]}`, categories with products, in panel order). On the home page, the "Vitrine do Ofertaman" section (`#achados`) and its pill-nav item start `hidden`; `script.js` fetches that JSON, validates each item (`url` is `/produtos/<slug>/`, `foto` starts with `https://res.cloudinary.com/`, integer `qtd` > 0), builds `.pv-cat` cards with `createElement`/`textContent` and un-hides both. Without the file (empty catalog, or right after a Git deploy) they stay hidden. The footer has a static link to `/produtos/`.
- Photos come from Cloudinary (`res.cloudinary.com`, listed in the privacy policy). Store links carry the panel's affiliate tag and its own sub-ID.
- The template is a fourth place with the WhatsApp invite link (header) and has its own `?v=` cache-busting for CSS and `js/produtos.js`.

**Phone mock (hero).**
- The phone frame image is `img/iphone-mock.png`, a 720px copy of `img/apple-iphone13promax-gold-portrait.png`. Its screen area is transparent.
- `.dev .frame` sits *above* `.scr`, and `.scr` is absolutely positioned with percentages measured from the PNG (`left:11.7%; top:6.2%; width:76.7%; height:87.7%`). If the mock image changes, re-measure those numbers.
- Inside `.scr`, sizes use `cqw` units (`container-type:inline-size`), so the chat scales with the phone width.
- The chat messages in the HTML are the fallback for no-JS, reduced motion and a failed GSAP load. When GSAP runs, it clears them and streams `chatMsgs` in a loop. Each message animates in with FLIP so older messages slide up, and old messages are trimmed.

**Animation guards.**
- All GSAP code runs only when `window.gsap` exists and `prefers-reduced-motion` is not set. CSS also disables animations under reduced motion.
- Scroll reveal: each block type sets its own entrance in CSS through `--from` (and `--ease`). Never move the observed element fully outside a clipping parent, or the IntersectionObserver won't fire (the mascot flies in through its `img`, not the observed `.mascot`). Do not add a timeout that reveals everything: it kills the effect for anyone who scrolls late.
- Continuous CSS floats use the `translate` property, leaving `transform` to entrances. On hero `.tags`, GSAP animates the `span` and CSS animates the `b`: do not put both on one element.
- The comparison bars grow by `width`, and `count()` in `script.js` counts the badge percentage up at the same time.
- The scroll-reveal selector excludes `.hero` on purpose: GSAP `from()` tweens on hero elements would conflict with the `.rv` opacity/transform.

**Accessibility (target WCAG 2.2 AA).**
- Visual-only text has a screen-reader twin: `.sr-only` spans give "(abre o WhatsApp em nova aba)" on every text `.go` link, "desconto de N%" for `.off` badges, "de/por" for prices and "N% mais barato" for comparison bars. Copy those patterns when adding items. `.sr-only` is `position:absolute`, so its parent block must be positioned (`.prod`, `.row`, `.b`, `.stores` are): otherwise, once the `.rv` reveal transform is removed, it escapes the carousel, widens the page on phones and stretches the fixed `.dock` button.
- The phone mock `.dev` is `role="img"` with one `aria-label`, so the looping chat is not read aloud. Update the label if the chat products change.
- The "Pausar animações" button (`.motion`, created in JS inside `.note`) toggles `html.still`: CSS stops every animation, GSAP's global timeline pauses and the carousel stops auto-advancing. The choice is saved in `localStorage` (`ofertaman-still`). If it is on at load, the GSAP phone/intro never starts and the HTML fallback chat stays. Any new animation must stop under both `html.still` and `prefers-reduced-motion`.
- The pill nav sets `aria-current="location"` on the visible section's link. The skip link `.skip` targets `<main id="conteudo">`.

**Brand guide (given by the owner).**
- Slogan: "O herói dos bons preços!". It appears next to the mascot in the `#como` panel, in the footer, in the JSON-LD `slogan` and in `og-image.jpg`.
- Primary color: `#C8F25A` (`--lime`). Secondary color: `#111B36` (`--navy`).
- Character: a superhero who finds the best deals. Copy can speak of him as "o herói" / "ele".

**Design tokens (`css/style.css` `:root`).**
- `--night` (`#080d1c`, page background) and `--navy2` are darker/lighter steps of the secondary color. The translucent `rgb(200 242 90/…)` and `rgb(17 27 54/…)` values in the CSS are these same brand colors.
- Lime means "action" (CTAs, active states). Discount badges are navy with lime text. WhatsApp green is used only inside the phone mock.
- Fonts: Bricolage Grotesque for display, Inter for body, Caveat Brush for the handwritten `.hand` accent words.
- Recurring decorative pieces: `.halo` (the glowing ring) and `.panel`/`.punch` (glass panels).
- The design is dark-only.

**Images.**
- The logo is `img/ofertaman-logomarca.webp` (transparent background, used directly). Favicons, `icon-192/512.png`, `apple-touch-icon.png` and the chat avatar `avatar.png` are crops of the mascot's face; `og-image.jpg` (1200×630) shows the full logo. All are generated from the logo, so regenerate them if it changes.
- WebP cannot be written on this machine (`sips` reads it only), so new assets are PNG or JPEG.
- `img/logo.webp` and `img/clube-da-promo-logomarca.png` are old logos (the site used to be called Clube da Promo) and are no longer referenced.
