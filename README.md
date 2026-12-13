# AJMDS — African Journal of Mathematics and Data Science

Source for the journal's website, served by GitHub Pages at
<https://afrjour-of-math-dasci.github.io/>.

AJMDS is a forthcoming diamond open-access, peer-reviewed journal in the
mathematical and computational sciences, treating African problems and African
data as a primary focus. Launch planned for Q1 2027. Published by AIRINA-Labs.

## Repository layout

```
.
├── index.html           Landing page (bilingual EN/FR via data-attribute switcher)
├── about.html           Mission, publisher, editorial leadership, partners, contact
├── policies.html        Publication ethics, peer review, open data, preservation, etc.
├── submit.html          Author guidelines
├── 404.html             Branded not-found page
├── feed.xml             Atom feed for the Updates section
├── sitemap.xml          Sitemap for search engines
├── robots.txt           Crawler directives
├── og-image.png         1200×630 Open Graph card for social previews
├── ajmds-*.svg          Brand assets (seal, wordmark, favicon)
├── assets/
│   ├── style.css        Shared stylesheet
│   └── script.js        Shared behavior (theme toggle, lang switcher, mobile nav, flip cards)
└── .nojekyll            Disables Jekyll; files served as-is
```

## Local preview

```powershell
python -m http.server 8000
# then open http://localhost:8000
```

## License

Content on the site is published under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
