# Kancelaria Notarialna w Ełku, notariusz Anna Gorlo

Website built with React, Vite and TypeScript. The design follows the
"Kolumna" layout from the concept sketches.

## Scripts

- `npm run dev`: start the development server
- `npm run build`: type-check and build for production into `dist/`
- `npm run preview`: serve the production build locally
- `npm run lint`: run Oxlint

## Where to edit content

The content lives in `src/content/`, in JSON files that the forms of Pages CMS save. The `.ts` file with
the same name tidies the saved text for the pages. Search picks up changes automatically.

- `office.json`: phone numbers, e-mail, deputy and address
- `opening-hours.json`: opening hours for Monday to Friday, days with different hours, and a note
- `announcements/`: announcements (Aktualności), one file each
- `services.json`: notarial acts (Czynności notarialne)
- `documents-always.json`, `documents.json`: document checklists
- `fees.json`: price list and the explanation of costs. Without a price list the page asks visitors to call.
- `texts.json`: other texts on the pages
- `photos.json`, `photos/`: photos

Only in code: names and the notary's chamber (`office.ts`), page titles and descriptions
(`pages.ts`), headings and the privacy policy (`src/pages/`). Colors are at the top of
`src/styles/global.css`.

## The seal

`src/components/Seal.tsx` draws the logo, `sealShapes.ts` holds its outlines and `useScaleMotion.ts` moves
the scale. It moves only while the pointer is over the logo, or over the link around it. It stands still on
touch screens and when the visitor's system asks for reduced motion.

## The map

`src/components/OfficeMap.tsx` shows a drawing made from OpenStreetMap data (`mapShapes.ts`): 1400 × 1000 m with
ul. Nadjeziorna 23 in the center. It is part of the site, so no visitor data goes to a map service. The note
"© autorzy OpenStreetMap" is required by the license of the data. A new address needs a new drawing; until then
the map stays hidden (`onMap` in `office.ts`).

## Editing in Pages CMS

`.pages.yml` describes the forms at https://app.pagescms.org. Every save is a commit to `main`, so it is
live after about a minute. Run `git pull` before working locally to get these commits.

- Pages CMS drops empty fields, and fields that `.pages.yml` does not describe. The site must work
  without any of them; `src/lib/saved.ts` has the types and helpers for that.
- The number of groups in Czynności notarialne is fixed at five. Raise `max` in `.pages.yml` to add one.
- Services refer to a document list by its hidden `id`, so its title can change. When a list is deleted,
  the links to it disappear.
- The build makes smaller WebP copies of photos without location data (`photoFiles.ts`), but an original
  uploaded in the form stays in the repository as it is, including any location saved by the phone.

An announcement is shown from its "Pokaż od" day until the end of its "Pokaż do" day, in Polish time.
Without a "Pokaż do" day it is shown for 3 months. The home page shows the newest one in a strip under
the photo, and the Aktualności page shows them all. The menu leads there only while there is an announcement.

## Hosting

Every push to `main` builds the site and publishes it on GitHub Pages (`.github/workflows/deploy.yml`).
In the repository, set Settings > Pages > Source to "GitHub Actions". The workflow finds out by itself
whether the site is served from a folder of github.io or from its own domain.

## Making the site visible in Google

The site currently asks search engines not to list it. Once the content is complete:

1. In `src/content/site.ts` set `url` to the final address and `visibleInSearchEngines` to `true`.
2. Commit and push. The build then drops the `noindex` tag and adds `sitemap.xml` and `robots.txt`.
3. In Google Search Console, submit the sitemap and request indexing of the home page.
