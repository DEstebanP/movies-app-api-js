# Movies App

A movie and TV series discovery web app built with **vanilla JavaScript** — no frameworks, no bundler. It consumes the [TMDB API](https://www.themoviedb.org/) to browse trending titles, explore by genre, search, and view details with trailers.

**[Live demo](https://destebanp.github.io/movies-app-api-js/)**

## Features

- Single Page Application with hash-based routing (no page reloads)
- Home with featured title, trending, trailer spotlight and popular sections
- Explore movies and TV series by genre
- Multi-search across movies and series
- Detail pages with embedded YouTube trailer, cast, runtime and clickable genres
- Infinite scroll on trends, category and search results
- Lazy loading images with `IntersectionObserver`
- Responsive design (mobile, tablet and desktop layouts)
- Auto-hiding header on scroll

## Tech stack

- Vanilla JavaScript (ES modules), HTML5, CSS3
- [axios](https://github.com/axios/axios) for API requests
- [normalize.css](https://necolas.github.io/normalize.css/)
- [TMDB API](https://developer.themoviedb.org/) v3
- Deployed to **GitHub Pages** via GitHub Actions

## Running locally

1. Clone the repository and install dependencies:

   ```bash
   git clone https://github.com/DEstebanP/movies-app-api-js.git
   cd movies-app-api-js
   npm install
   ```

2. Get a **TMDB API Read Access Token** at [themoviedb.org/settings/api](https://www.themoviedb.org/settings/api) (free account required).

3. Copy the secrets template and paste your token:

   ```bash
   cp src/secrets.example.mjs src/secrets.mjs
   ```

   ```js
   // src/secrets.mjs
   export const API_KEY_TOKEN = 'your-token-here';
   ```

4. Serve the folder with any static server, for example:

   ```bash
   python3 -m http.server 8000
   # or
   npx serve .
   ```

5. Open `http://localhost:8000`

> Note: `src/secrets.mjs` is gitignored — your token never gets committed.

## Deployment

The app deploys automatically to GitHub Pages on every push to `main` using the workflow in `.github/workflows/deploy.yml`. The workflow injects the `API_KEY_TOKEN` repository secret into a generated `secrets.mjs` at build time, so no credentials are ever committed to the repository.

## Acknowledgements

This product uses the TMDB API but is not endorsed or certified by TMDB.

## License

[MIT](LICENSE)
