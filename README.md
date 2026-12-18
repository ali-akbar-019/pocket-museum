# Pocket Museum

A little place for wonderful things. Discover objects, read their stories, organise collections, build exhibitions and decorate your own miniature museum. Everything runs in the browser and saves locally. No account, no daily rewards, no backend.

## Run it

```
npm install
npm run dev      # development server
npm test         # unit tests
npm run build    # type-check and production build
```

## What is in it

- 30 objects across 6 categories (`src/content/objects`, `src/content/categories`)
- Discovery room, searchable collections, object pages with curator notes, custom collections
- Museum floor with four rooms, unlocked by discoveries, and display cabinets
- Exhibition studio with 6-slot themed exhibitions
- Decorations that unlock as you collect, plus collection milestones
- Visitor mode (read-only tour) and side-by-side object comparison
- Settings: reduced motion, text size, save export and import, reset

## Deploying

The build is static and uses hash routing with a relative base, so it works on any static host. Pushing to `main` runs CI and, with GitHub Pages set to "GitHub Actions" in repository settings, deploys `dist`.

## Saves

Progress lives in `localStorage` under `pocket-museum:save`, with a `schema_version`. Imports are validated (`src/lib/storage/validate.ts`) and a rejected file never changes current progress. To change the save format, bump `CURRENT_SCHEMA_VERSION` and add a migration step in `validateSave`.

## Artwork

The app ships with hand-painted art: 6 room backgrounds, 30 object illustrations, furniture and decoration props, and category icons, all in `public/assets/`. Real images replace placeholders automatically, and anything missing falls back to a labelled placeholder. Still without art: the curator character (`characters/museum-curator.png`), the title artwork and the paper texture. Prompts for them are in `docs/art-prompts-extra.md`. Never bake text into object art.

## Accessibility

Keyboard-operable controls, visible focus, skip link, live regions for discoveries, reduced motion, scalable text, and no colour-only status. Slots use selects and buttons rather than drag and drop.

## Adding content

Add an object to `src/content/objects/objects.json` (unique `id`, valid `category_id`, `related_object_ids` that exist). The tests check ids, categories and counts.

## Licence

MIT, see `LICENSE`.
