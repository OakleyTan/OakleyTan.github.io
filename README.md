# oakleytan.github.io

Personal homepage of Zihan Tan (谭子函), Ph.D. student at the School of Computer Science, Wuhan University.
Live at <https://oakleytan.github.io/>.

The site is plain static HTML/CSS/JS. There is no build step: GitHub Pages serves the files as they are
(`.nojekyll` turns off Jekyll).

## Layout

```
index.html              the whole page, English and Chinese side by side
404.html                not-found page; also redirects the old Academic Pages URLs (/cv/, /publications/ …)
assets/css/main.css     all styles (colour tokens at the top)
assets/js/main.js       language switch, publication filter, author-list folding, figure lightbox
assets/img/pubs/        one figure per paper (WebP, ≤1600 px wide)
assets/img/             portrait, favicon, social-sharing card (og.jpg)
assets/fonts/           Jost and DM Mono, self-hosted (SIL Open Font License, see OFL-*.txt)
```

## Editing

- **Bilingual text.** Every piece of visible text comes in a pair: `<span lang="en">…</span><span lang="zh-CN">…</span>`
  (or the same with `<p>`). Edit both halves. English is the default; `?lang=zh` opens the Chinese version, and the
  visitor's last choice is remembered.
- **Add a paper.** Copy one `<li class="pub">` block in the Publications section, change the text and links, and set
  `data-topic` to `trust` or `agent` so the filter buttons work. Put its figure in `assets/img/pubs/` and keep the
  `width`/`height` attributes equal to the image's pixel size, which keeps the page from jumping while images load.
  Co-authored papers use the shorter `<li class="cpub">` block.
- **Long author lists.** Add `data-collapse` to the `<p class="authors">`, keep the first three names outside
  `<span class="au-x">` and put everyone else inside it. The page then shows "A, B, C, …"; clicking the ellipsis
  expands the full list.
- **Numbers.** The counts in the stats strip (papers, citations, stars) are typed by hand; update them when they change.

## Preview locally

```sh
python3 -m http.server 8000
# then open http://localhost:8000/ (or http://localhost:8000/?lang=zh)
```
