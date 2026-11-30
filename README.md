# HiToyz

Static website for HiToyz, a toy and collectible figure shop. Plain HTML, CSS and JavaScript with no build step.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home: hero banner and featured figure slider |
| `products.html` | Product catalogue |
| `gallery.html` | Collector gallery and reviews |
| `events.html` | Events and competitions |
| `register.html` | Registration form with client-side validation |

## Structure

```
.
├── index.html, products.html, gallery.html, events.html, register.html
├── css/
│   ├── base.css        # shared: variables, header, cart, search, login panels
│   └── <page>.css      # page-specific styles, loaded after base.css
├── js/
│   ├── main.js         # shared header/menu toggles (all pages)
│   ├── product-slider.js  # Swiper slider (home, products)
│   ├── gallery.js      # review slider (gallery)
│   └── register.js     # form validation (register)
├── assets/images/
└── .github/workflows/deploy.yml
```

All paths are relative, so the site works both at a domain root and under a GitHub Pages project path (`https://<user>.github.io/<repo>/`).

External libraries load from CDNs: Font Awesome 6.4, Swiper 9 and the Poppins Google Font.

## Run locally

Open `index.html` in a browser, or serve the folder:

```sh
python -m http.server 8000
```

then visit http://localhost:8000.

## Deploy to GitHub Pages

1. Push this repository to GitHub.
2. In the repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to `main` (or run the workflow manually from the **Actions** tab). The workflow in `.github/workflows/deploy.yml` publishes the site.
