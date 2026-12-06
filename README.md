# wesleybosman.com

My personal site: art, photographs and a little about me. Built with [Astro](https://astro.build)
and hosted on Cloudflare as static files.

```sh
npm install
npm run dev       # http://localhost:4321
npm run preview   # build, then serve it the way Cloudflare will
npm run deploy    # build and publish to Cloudflare
```

- Pages are in `src/pages/`, shared pieces in `src/components/`, styles in `src/styles/global.css`.
- Gallery images live in `src/images/<category>/`. Drop a new image in a folder and it shows up on
  the next build; the caption comes from the file name (`bird-festival-winner.jpg` → "Bird Festival Winner").
- Astro resizes every image to WebP at build time.

Needs Node 22.23.4 or newer (see `.nvmrc`).

## Projects

`src/lib/projects.ts` lists the projects on `/projects`. Matrix Rain and Clock of Clocks also run
on this site: `npm run demos` builds them from their GitHub repos into `public/projects/<name>/`.
Run it again (and commit the result) when either project changes.
