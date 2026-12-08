# queenragmar.com

The source for [www.queenragmar.com](https://www.queenragmar.com/), the Queen Ragmar website: science, books, and curiosity. Built by Mar Kerny.

The code was written with AI help. All of the content (the books read, the field guides, and the rabbit holes) comes from my own Obsidian vault and five years of reading.

## Layout

- `site/`: the static site exactly as deployed on Cloudflare Pages (version v15.48, December 8, 2026).
  - `site/index.html`: the homepage.
  - `site/constellation/`: The Constellation, an interactive map of topics and the videos, essays, and books behind them.
  - `site/rabbithole/`: Down the Rabbit Hole, an interactive descent through connected topics.
  - `site/_headers` and `site/_redirects`: Cloudflare Pages configuration.
- `tools/constellation/`: the scripts that generate The Constellation's data and page.
  - `build_data.py` (with `expansion_live.py`, `staged_expansion.py`, and `hub_pins_v15.8.json`) writes `data/constellation.json`.
  - `build_page.py` embeds that data into `template.html` and writes `site/constellation/index.html`.

The homepage and Rabbit Hole were edited directly over time, so `site/` is their source of truth.

## Rebuilding The Constellation

```
cd tools/constellation
python3 build_data.py
python3 build_page.py
```

To preview the site locally:

```
python3 -m http.server 8000 --directory site
```

## Not included

The members-only Society Q Library (library.queenragmar.com) and the paid field guides sold on Gumroad are not part of this repository.
