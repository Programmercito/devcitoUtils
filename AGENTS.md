# AGENTS.md

## Repository goal

Devcito Utils is an Astro static site with English and Spanish versions of every developer tool.

## Functional-code boundary

- SEO, localization wrappers, routes, metadata, sitemap entries, and explanation HTML must not change a tool's existing behavior or algorithms.
- Do not modify or refactor tool components merely to improve SEO.
- If a tool has working logic, keep its inputs, outputs, events, validation, cryptography, copy/download actions, and error handling unchanged.
- SEO work may add wrappers, static text, metadata, routes, and translations, but it must not change the tool's result for the same input.
- The Spanish and English versions must execute the same component and the same data-processing logic.
- If a bug is found in tool logic, fix it only when explicitly requested or when it is directly required for localization parity, and document it separately.

## Required bilingual structure

- English is the default indexable version.
- English tool routes live at `/tools/<slug>/`.
- Spanish tool routes live at `/es/tools/<slug>/`.
- The slug must be identical across both route families.
- Every tool must be registered in `src/i18n/translations.ts` in both `es` and `en`.
- Every tool must have complete English and Spanish SEO explanations.
- English explanations live in `src/i18n/tool-content-en.ts`.
- The Spanish explanation source is the original `<div class="tool-panel prose...">` HTML in `src/pages/tools/<slug>.astro`.
- The dynamic Spanish route must extract and reuse those original Spanish panels. Do not create a separate `tool-content-es.ts` summary or replace the Spanish HTML with invented prose.
- HTML, CSS, widths, margins, card structure, and visual hierarchy must remain identical between languages. Only text and the locale-specific classes/data may change.
- Do not invent or omit sections. English and Spanish explanations must preserve the same blocks and meaning.
- Do not summarize, shorten, or replace an existing Spanish explanation. Spanish routes must reuse the original Spanish HTML panels; English and Spanish may differ in words but must retain equivalent structure and sections.
- Do not use raw `**markdown**` text inside HTML. Use real HTML tags such as `<strong>`, `<code>`, headings, paragraphs, lists, and existing utility classes.

## Translation parity checklist

For every new tool, before finishing:

- [ ] Create both localized static routes: `/tools/<slug>/` and `/es/tools/<slug>/`.
- [ ] Translate the H1, intro, labels, buttons, placeholders, options, statuses, empty states, errors, hints, copied states, validation messages, and relative-time text.
- [ ] Translate dynamic JavaScript text at the moment it changes state. Do not leave Spanish text in English mode or English text in Spanish mode.
- [ ] Preserve all explanation sections, list items, cards, callouts, code examples, and warnings in both languages.
- [ ] Translate content without summarizing or shortening it. The English explanation must be an equivalent, faithful translation of the complete Spanish panel structure.
- [ ] Match the existing HTML class names and Tailwind classes exactly. Equivalent text must not introduce new headings, new cards, extra sections, new colors, new margins, or new widths.
- [ ] Keep `h2`, `h3`, `p`, `grid`, cards, lists, `<strong>`, `<code>`, and callout markup structurally aligned across both languages.
- [ ] Verify that the English and Spanish versions have the same number of explanation panels and the same relative vertical order.
- [ ] Compare all interactive states in both languages: initial, success, error, copied, loading, empty, and generated output.
- [ ] Confirm that language switching navigates to the matching real route, or switches the rendered state consistently if no route is used.

## Do not alter Spanish content

- New English work must never overwrite or normalize the existing Spanish explanation HTML.
- Preserve its original bold text, code formatting, cards, colors, padding, and margins.
- If Spanish HTML contains Markdown-style artifacts, fix the Spanish and English markup together to real HTML; do not silently replace Spanish meaning.
- If the Spanish source has an explanation block, the English source must be a faithful translation of that block with the same section count and layout.

## Adding a tool

1. Create the Astro English page under `src/pages/tools/<slug>.astro`.
2. Create a Spanish route entry in `src/pages/es/tools/[slug].astro`; this dynamic route already reuses all registered components.
3. Register the slug and localized title/description in `src/i18n/translations.ts`.
4. Register the complete English explanation in `src/i18n/tool-content-en.ts`.
5. Reuse the original Spanish explanation panels from `src/pages/tools/<slug>.astro`; do not create or translate those panels into a summary file.
6. Add labels, placeholders, statuses, buttons, and dynamic JS strings to `src/i18n/translations.ts` for both languages.
7. Add the tool component or support it through the Spanish dynamic route.
8. Add hreflang and sitemap coverage automatically through the existing sitemap implementation.
9. Run `pnpm test && pnpm build`.

## SEO rules

- The English page is the default/crawler-friendly version.
- `canonical` must point to the current localized route only.
- English and Spanish tool pages must link to each other through `hreflang="en"` and `hreflang="es"`.
- Include `hreflang="x-default"` pointing to the English URL.
- Keep exactly one H1 per page.
- Keep title, description, `<html lang>`, Open Graph locale, `content-language`, and JSON-LD aligned with the rendered locale.
- Include descriptive meta title and meta description for every tool.
- JSON-LD must include WebPage, BreadcrumbList, and WebApplication for tool pages.
- Do not place a language selector parameter in canonical URLs.
- The sitemap must include both `/tools/<slug>/` and `/es/tools/<slug>/`.
- Static HTML must contain crawled explanations; do not rely only on JavaScript to add page content.
- Keep language switching to route navigation for English/Spanish, preserving the shared page slug.

## Verification

- Run `pnpm test`.
- Run `pnpm build`.
- Compare English and Spanish HTML sections using the rendered output, not only source files.
- Verify the explanation panel count, headings, card count, lists, callouts, colors, widths, margins, and HTML structure in both locales.
- Verify bold text uses `<strong>` and code text uses `<code>` with the existing project classes.
- Inspect dynamic states and placeholders in both locales.
- Confirm `docs/sitemap.xml` contains each English and Spanish tool URL.
- Confirm English and Spanish pages have unique titles/descriptions, local `lang`, canonical, hreflang, one H1, and JSON-LD.
