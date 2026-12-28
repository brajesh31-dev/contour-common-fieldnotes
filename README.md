# Contour Common Fieldnotes — verified source preview

![Original contour cover](site/assets/cover.svg)

An independently authored, fictional landscape observation journal. This is a fresh reconstruction following loss of the earlier workspace, not a claim of exact restored bytes. It contains four imagined essays about surfaces, light, thresholds and visual clusters; six original abstract SVG illustrations; ten routes; a vertical archive; normal article section links; and a local-only reading queue.

No actual places, geographic coordinates, building specifications, clients, weather predictions, planting advice, products, forms that send, analytics, audio, bookings or payments are included. System typography and original geometry make the publication independent of external assets. The public [Quoin listing](https://www.framer.com/marketplace/templates/quoin/) was consulted solely as a broad editorial reading-hierarchy reference; no template, code, art or text was copied or acquired.

## Contents
- Source: `src/content.json`, `src/model.mjs`, `src/app.mjs`, `src/style.css`
- Generated website: `site/`
- Build and checks: `tools/`
- Editing and testing: `docs/`

## Build and verify

```sh
python3 tools/build.py
python3 tools/verify.py
node tools/model-check.mjs
node tools/interaction-check.mjs
```

The catalogue base URL controls project prefixes, canonical URLs and sitemap. For a root-level local preview, temporarily configure a root URL and rebuild. Restore the intended project prefix before deploying.

## Reading behaviour
Intersect season, observation category and trimmed case-insensitive search over title/intro/metadata. Clear filters restores all notes. Search is never stored or transmitted. Existing query parameters initialize valid controls. Open a note and follow its normal section anchors. Save and Remove toggle a known fictional slug, update the count and status, and persist only deduplicated IDs. Clear empties the list. Bad stored data is ignored, and storage failure keeps the current tab usable.

## Editorial editing
Keep stable slugs and distinct original narratives. Each note has a season, category, introduction and three meaningful sections. Update known filter options when adding a category; add a separately drawn plate to the build tool. Write alt text describing the abstract concept. No real site claims or measurement should be introduced. Rebuild and validate every route; generated pages are not the source of truth.

## Accessibility and privacy
Native inputs, labelled controls, pressed save state, live status, visible focus, mobile Escape navigation, main landmark and skip link, normal article fragment links and reduced motion. Without JavaScript, all article text and archive entries remain readable; enhancement controls remain hidden. The saved list stores only known IDs and never visitor text. CSP denies network connections, form submission and embedded objects. Hosting logs are separate. No registry or license grant is included.

## Deployment and verification
The reconstructed final candidate includes a genuine Chrome CDP fixture at 930/390/320 pixels with normal and reduced motion; it tests filters, section anchors, keyboard and touch, persisted IDs, malformed storage and menu. It requires installed Chrome; browser execution has not been confirmed locally. A separate pinned Pages verify/deploy workflow checks source determinism, model, synthetic app, local HTTP and hosted browser before deployment. A read-only-pinned CodeQL workflow scans JS/TS, Python and Actions with security-event permissions scoped to analysis. See [deployment](docs/DEPLOYMENT.md), [SEO](docs/SEO.md), [accessibility](docs/ACCESSIBILITY.md) and [design](docs/DESIGN.md). No public release or registry workflow exists.


[Live journal](https://brajesh31-dev.github.io/contour-common-fieldnotes/)

At exact reconstructed source commit `73b17d622419aa15ed5445c233fecec65faca85c`, [Pages and hosted Chrome](https://github.com/brajesh31-dev/contour-common-fieldnotes/actions/runs/52248742901), [independent verification](https://github.com/brajesh31-dev/contour-common-fieldnotes/actions/runs/52248742817) and [CodeQL](https://github.com/brajesh31-dev/contour-common-fieldnotes/actions/runs/52248742821) succeeded. The actual hosted browser job passed its 60 route/viewport/motion checks and interactions. Direct public verification matched 21 exact generated files; an unknown route returned genuine HTTP 404. Live visual review verified Winter + Threshold yielded one of four fictional observations, saved The pause at a threshold to the local reading list across navigation, then removed it and confirmed zero saved. All four actual security alert lists showed zero open findings. This source preview has no license/release or registry publication.
