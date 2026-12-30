# loos3rsclub.github.io

An independent technology collective exploring, researching and building experimental software and innovative engineering projects.

This repository holds the Loos3rsClub website, a static site built with [Astro](https://astro.build).

## Run it locally

Requires Node.js 24, the version GitHub Actions uses to check and publish the site.

```sh
npm ci
npm run dev
```

`npm run check` checks types and `npm run build` writes the site to `dist/`.

## Add a project

Add a Markdown file to `src/content/projects/`, using `website.md` as the example. The build fails if a required field is missing.

## Publishing

Pull requests are checked but never published. The Deploy workflow publishes the site when a change is merged to `main`. It needs the repository's Pages source set to "GitHub Actions".
