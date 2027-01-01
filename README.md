# Myplan8® enterprise homepage

An independent redesign concept by Arceaus. This demonstration is unaffiliated with Myplan8 Technologies Limited. It uses public material to illustrate a proposed enterprise homepage. No production accounts, form submissions, analytics or API keys are involved.

## Deploy on Vercel

Import [Aditya-bachhav/myplan8-demo](https://github.com/Aditya-bachhav/myplan8-demo) from [Vercel's new project page](https://vercel.com/new). Use the repository root and the `main` branch for production. Leave Vercel's [system environment variables](https://vercel.com/docs/environment-variables/system-environment-variables) enabled.

| Setting | Value |
| --- | --- |
| Framework | Vite |
| Node.js | 26.x |
| Install | `npm ci` |
| Build | `npm run build` |
| Output | `dist` |

The repository includes [vercel.json](vercel.json) and a lockfile. No database, functions, private API keys or manual URL configuration are required for a normal Vercel deployment. The page is designed for the root of a domain.

## Search and social previews

- **Production** uses `VERCEL_ENV=production` and the hostname Vercel supplies in `VERCEL_PROJECT_PRODUCTION_URL`. It emits indexable HTML, a self-referencing canonical URL, [WebPage structured data](https://schema.org/WebPage), a single-page sitemap and a sitemap reference in `robots.txt`. Arceaus is named as the creator of this independent concept. Myplan8 is the subject.
- **Preview and local builds** use `noindex, nofollow, noarchive` and omit the canonical, JSON-LD and sitemap. The crawler can still read the [page-level noindex directive](https://developers.google.com/search/docs/crawling-indexing/block-indexing). Indexing controls do not make a preview confidential.
- **Optional domain override** — set `VITE_SITE_URL` in Vercel’s Production environment to an HTTPS origin if the project has multiple domains and you want a particular canonical host. Redeploy after changing domains. A production build without an origin fails with instructions instead of emitting broken links.
- Open Graph and X cards use the local 1200 × 630 photograph. The build uses the preview deployment's own image URL outside production. The static file contains the initial text, navigation links, images, statistics and sample report. React hydrates this HTML to enable the mega menu, gallery, ledger filters and Lenis.

After deploying, check the production domain's `/robots.txt` and `/sitemap.xml`, then inspect the canonical and robots metadata in the original HTML. Preview URLs should remain outside search results.

## Run locally

Use Node.js 26.x and npm. From the repository root run

```sh
npm ci
npm test
npm run dev
```

Open the URL printed by Vite. For a local static build and preview run

```sh
npm run build
npm run preview
```

The build type-checks the source and builds both browser assets and a temporary renderer. It generates `dist/index.html` at build time. Only `dist/` is served. The renderer stays in the ignored `.prerender/` directory. Local builds default to noindex even when Vite runs in production mode.

## Design and implementation

The opening pairs a two-line statement with a short explanation for institutional buyers. A container ship gives transactions a physical context. The imagery only changes when requested. The case study, framework references and regulatory engagement have separate labels, so each claim has a clear meaning. Product terminology follows the problem and the work a buyer needs to do.

One upright variable family, Instrument Sans, sets the hierarchy. Instrument Sans is self-hosted. A twelve-column layout, near-white paper, forest ink and narrow rules carry the reading order. On smaller screens the main message, evidence and calls to action stack. The desktop menu combines audience and workflow links with a featured example. Mobile navigation unfolds the same groups vertically.

The [Stripe](https://stripe.com/) navigation and sales path informed link grouping. The [Awwwards corporate](https://www.awwwards.com/websites/business-corporate/), [clean](https://www.awwwards.com/websites/clean/) and [typography](https://www.awwwards.com/websites/typography/) galleries informed the editing, hierarchy and image scale. [Watershed](https://watershed.com/), [Plan A](https://plana.earth/), [Sweep](https://www.sweep.net/) and [Persefoni](https://www.persefoni.com/) informed the division of capabilities, reporting and evidence. [CarbonChain](https://www.carbonchain.com/), [Palantir](https://www.palantir.com/) and [Linear](https://linear.app/) informed the industrial context and the single, legible product example. All copy and layout were written for this concept.

- React, TypeScript and Vite provide the application. Styles use CSS custom properties with separate files for layout, responsive rules and menus.
- `src/content/` contains facts, figures, links and navigation data. `src/components/` contains the shared controls, navigation, rows and typography. `src/sections/` composes the page. `src/utils/` handles formatting, responsive image paths and scrolling.
- [Lenis](https://github.com/darkroomengineering/lenis) smooths wheel and internal anchor navigation. Touch and keyboard movement remain native. A change to reduced motion detaches the instance. Nested menu scrolling remains native.
- Local WebP images are served in multiple widths. Mobile uses separate panorama crops. The first photograph and font are preloaded. Other hero photos load on demand. The institutional image is lazy-loaded.
- The CTA links open [Myplan8’s official demo journey](https://myplan8.earth/get-a-demo/) in a new tab. Outside sites apply their own data policies. No lead data is captured here.

## Source notes

| Subject | Public basis |
| --- | --- |
| Positioning, supported frameworks, technology and data handling | [Myplan8 home and FAQ](https://myplan8.earth/), [banks and regulators](https://myplan8.earth/solutions/banks-regulators/), [climate risk](https://myplan8.earth/climate-risk/), [climate finance](https://myplan8.earth/climate-finance/) |
| Enterprise and individual audiences | [Business solutions](https://myplan8.earth/solutions/businesses/), [individual solutions](https://myplan8.earth/solutions/individuals/), [Green People Score](https://myplan8.earth/green-people-score/), [Green Business Score](https://myplan8.earth/green-business-score/) |
| Product names, calculation and verification | [Carbon iQ](https://myplan8.earth/carbon-iq/), [innovations](https://myplan8.earth/innovations/), [carbon accounting](https://myplan8.earth/carbon-accounting/) |
| SBI YONO deployment | [Myplan8’s announcement](https://www.linkedin.com/posts/myplan8-earth_bank-smart-grow-sustainably-activity-7484597285721477120-ti65), [co-founder’s account](https://www.linkedin.com/posts/koushik-sur-cfp-64500021_greenbanking-climatefinance-digitalbanking-activity-7478719687376424960-I9l7), [Carbon Save comparison](https://myplan8.earth/carbon-save/) |
| Company-reported scale, deployment options and RBI engagement | [Myplan8 company profile](https://in.linkedin.com/company/myplan8-earth), [Singapore FinTech Festival exhibitor profile](https://www.fintechfestival.sg/exhibitors?sff_website_url=myplan8) |
| Company and contact | [About](https://myplan8.earth/why-myplan8/), [terms of service with contact email](https://myplan8.earth/terms-of-services/), [privacy](https://myplan8.earth/privacy-policy/), [terms of use](https://myplan8.earth/terms-of-use/) |

The scale figures are self-reported by Myplan8 for the first three months. The profiles agree on more than 80 million evaluated transactions and 200,000 kg CO₂e calculated. Calculated emissions are distinct from measured reductions. A financing figure was excluded because the sources disagree about the financial product involved. The regulatory reference describes engagement only. The homepage makes no independent compliance, certification or security assurance.

The ledger is an illustrative HTML report based on the four public example entries on Myplan8’s carbon accounting page. The published product image shows several device mockups. A single accessible table makes the underlying evidence legible. Its filters sum the sample rows locally. The all-scope total is 1,826.9 tCO₂e. The figures do not describe an actual client, and no live transaction data is used.

## Asset and licensing record

All photographs below were listed as free under the [Unsplash License](https://unsplash.com/license). They are hosted locally as responsive derivatives with a restrained saturation treatment. These locations illustrate economic activity and do not claim to show client assets.

| Asset | Photographer and original |
| --- | --- |
| `trade` and social preview | [Venti Views, San Francisco](https://unsplash.com/photos/aerial-view-of-blue-and-white-boat-on-body-of-water-during-daytime-FPKnAO-CF6M) |
| `wind` | [Nicholas Doherty, Rampion Offshore Wind Farm](https://unsplash.com/photos/white-electic-windmill-pONBhDyOFoM) |
| `port` | [Wonderlane, Port of Seattle](https://unsplash.com/photos/aerial-photography-of-harbor-BqPB1vdg3zw) |
| `london` | [Enes Gundogdu, Canary Wharf](https://unsplash.com/photos/modern-glass-skyscrapers-with-reflective-surfaces-z0jI8BA1Vmc) |

The [wordmark](https://myplan8.earth/logo.svg) and [symbol](https://myplan8.earth/logo_without_text.svg) are original Myplan8 assets. The deployment and framework marks below are sourced from the public Myplan8 homepage. Their use in this independent concept is for identification only. They remain the property of the respective owners. No commercial licence or third-party endorsement is asserted. Obtain the required brand clearances before public or commercial reuse.

- [SBI YONO](https://files.myplan8.earth/compass/documents/0d2f06a3-9df8-4956-9c0f-d4c1aa192938/SBI_YONO.webp)
- [GHG Protocol](https://files.myplan8.earth/compass/documents/0d2f06a3-9df8-4956-9c0f-d4c1aa192938/ghg_protocol.webp)
- [IFRS Sustainability](https://files.myplan8.earth/compass/documents/0d2f06a3-9df8-4956-9c0f-d4c1aa192938/ifrs.png)
- [GRI Standards](https://files.myplan8.earth/compass/documents/0d2f06a3-9df8-4956-9c0f-d4c1aa192938/GRI.jpg)
- [PCAF](https://files.myplan8.earth/compass/documents/0d2f06a3-9df8-4956-9c0f-d4c1aa192938/PCAF_2.png)

[Instrument Sans](https://github.com/Instrument/instrument-sans) is distributed under the SIL Open Font License 1.1. See `public/fonts/Instrument-Sans-OFL.txt`. The Latin variable WOFF2 comes from [Fontsource](https://fontsource.org/fonts/instrument-sans). Icons are from [Lucide](https://lucide.dev/license).

## Verification and limits

The homepage is a statically prerendered demonstration. External product, legal and booking pages remain on their owners’ services. LinkedIn may require sign-in. A local Chrome audit cannot establish real-world performance, compatibility with every assistive technology or the behaviour of third-party services. No forms were submitted. See the [QA record](QA.md) for tested sizes and results.
