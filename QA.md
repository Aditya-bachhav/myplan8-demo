# Production build checks

Local Chrome 159 on Windows. Lighthouse 13.9.1 used its mobile and desktop presets on the static Vite preview. These are local lab measurements of a simulated Vercel production build, before deployment. They can vary by run and device.

| Metric | Mobile | Desktop |
| --- | ---: | ---: |
| Performance | 99 | 100 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |
| First contentful paint | 0.8 s | 0.2 s |
| Largest contentful paint | 2.3 s | 0.6 s |
| Total blocking time | 0 ms | 0 ms |
| Cumulative layout shift | 0 | 0 |

The SEO score concerns Lighthouse's technical checks. Actual search inclusion and rankings depend on the live domain and search engines. Remaining optimisation opportunities include reducing image transfer size and unused JavaScript.

## Search and hosting checks

- Ran a clean npm install, TypeScript checks and independent preview and production builds. Checked the Vite settings and headers in `vercel.json` against Vercel's published configuration schema.
- Checked the production canonical, sitemap, crawler directives, social metadata and JSON-LD with a test hostname. Verified previews stay noindex and omit the sitemap when the production hostname is available.
- Opened the production output in Chrome with JavaScript disabled and enabled. Both modes showed the heading, full content, report and demo links. React hydrated without browser warnings. All local HTML asset references resolved.
- `npm test` covers production, preview, local and custom-domain conditions. No live Vercel deployment was part of this check.

## Browser checks

- Captured 1920 × 1080, 1440 × 900, 1280 × 800, 1024 × 768, 768 × 1024, 430 × 932, 390 × 844 and 360 × 800. All eight reported document width equal to viewport width. Additional checks at intermediate widths screened for wrapping and overflow.
- Tested all four desktop panels with hover, click, Down Arrow, Escape and outside dismissal. Verified that Escape returns focus to the trigger. Switched between all four mobile groups and followed the Enterprises link.
- Tested three photographs in both directions and confirmed wraparound and keyboard navigation. Confirmed that the solutions link reaches its target.
- Checked all internal anchor IDs, all three official booking links and the absence of form elements. Confirmed public Myplan8 page destinations. External destinations can change and LinkedIn may gate access.
- Filtered the ledger by scope on desktop and mobile. The totals were 430.9, 287.6 and 1,108.4 tCO₂e, summing to 1,826.9.
- Verified Lenis wheel interpolation, internal anchor positions and the live reduced-motion preference change. Confirmed that reduced motion removes Lenis.
- No missing images or console errors in the production render checks. Axe found no automated accessibility violations at 1440px or 390px, including the open mobile menu. This does not replace manual assistive-technology testing.

## Refinements

The first visual pass addressed typography, the tablet text measure, mobile ledger source labels and a dangling caption arrow. The next pass introduced an upright single-family hierarchy, shorter copy, the full-width menu, revised spacing and Lenis. The last pass adjusted narrow layouts, menu focus and explicit image dimensions, then repeated the production checks.

The typography revision enlarged the six section names and the corresponding headings. Section names and directory rows have no decorative numbers. Verified these changes from 360px to 1920px.
