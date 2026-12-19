# Domora: concept site for a real-estate brokerage in Dubai

A concept landing page designed and built by [Seyofi Intelligent Core](https://seyofi.github.io/seyofi-intelligent-core/) to show the style for this kind of business.

**Live preview:** https://seyofi.github.io/seyofi-domora-realestate/

> **This is a demonstration, not a real business.** Domora is fictional, the services and prices are samples, and no form sends, stores or charges anything. The page is marked `noindex`.

![Domora](https://raw.githubusercontent.com/seyofi/seyofi-intelligent-core/main/img/domora.webp)

<!-- TODO (owner): the page description calls the photographs "real photography"; add their source and licence here. -->
<!-- Screenshot placeholder: replace with a phone screenshot, e.g. docs/screenshot-phone.png -->

## What it shows

- Calm, premium landing page with property types and featured areas
- A 3D tower skyline modelled in Blender and shown with three.js
- Indicative figures only, clearly marked
- FAQ and a contact call to action

Language: English (LTR). Pages: `index.html`.

## How it is built

Static HTML, CSS and JavaScript with no build step. 3D: three.js (loaded from unpkg) and a Blender GLB model. Shared base in `kit/` (styles, motion and the 3D scene). Respects reduced-motion settings.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Want one like it?

This design can be adapted to a real business, with your own brand, texts and photos, and an AI chatbot or WhatsApp automation can be added to it. Contact details are on the [studio page](https://seyofi.github.io/seyofi-intelligent-core/).

© 2026 Seyofi Intelligent Core. Fonts are loaded from Google Fonts (SIL Open Font License).
