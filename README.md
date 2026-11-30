# glo-prs-websites

Collection of anonymized websites built with [Astro](https://astro.build). Deployed to GitHub Pages.

**Live:** https://pabloruedasj.github.io/glo-prs-websites/

## Sites

| Site | Route | README |
| --- | --- | --- |
| Wedding site | `/wedding-site/` | [readmes/wedding-site.md](readmes/wedding-site.md) |
| Psychologist site | `/psychologist-site/` | [readmes/psychologist-site.md](readmes/psychologist-site.md) |

## Structure

```text
src/pages/             # routes (index selector + one folder per site)
src/projects/<site>/   # components, content, styles of each site
src/data/              # shared data (site list, withBase helper)
public/<site>/         # static assets of each site
readmes/               # one README per site
```

## Development

```bash
npm install
npm run dev     # local server
npm run build   # static output in dist/
```

Deploy: push to `main` runs `.github/workflows/deploy.yml`. The site is served under `/glo-prs-websites`, so use `withBase()` ([src/data/url.ts](src/data/url.ts)) instead of absolute paths.
