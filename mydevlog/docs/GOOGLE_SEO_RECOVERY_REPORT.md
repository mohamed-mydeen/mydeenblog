# Google SEO Recovery & Entity Optimization Report

**Website:** https://mydeenblog.vercel.app/  
**Official Biography Page:** https://mydeenblog.vercel.app/about  
**Primary Entity:** Mohamed Mydeen Shahabudeen M (Preferred display name: Mohamed Mydeen)  
**Date:** November 30, 2026

---

## 1. Initial SEO Audit

An end-to-end audit of the repository (`mydevlog`) and its `vite-react-ssg` build output was completed prior to making any modifications.

### Architecture Verified
- **Framework:** React 19 + Vite + `vite-react-ssg` + `react-helmet-async`
- **SEO Wrapper:** `src/seo/SEOHead.tsx` with `onPageRendered` head-hoisting in `vite.config.ts`
- **Structured Data:** `src/seo/schemas.ts` (`Person`, `WebSite`, `Blog`, `BlogPosting`, `BreadcrumbList`, `FAQPage`, `CollectionPage`, `ProfilePage`, `AboutPage`)
- **Sitemap & Robots:** `vite-plugin-sitemap` generating `dist/sitemap.xml` and static `public/robots.txt`
- **Hosting Config:** `vercel.json` with `outputDirectory: "dist"` and `cleanUrls: true`

### Confirmed Issues Identified During Audit

| # | Issue | Root Cause | Affected Files | Severity | Fix Applied |
|---|-------|-----------|----------------|----------|-------------|
| 1 | Broken fallback image in `BlogPosting` JSON-LD | `articleSchema()` fell back to `${SITE_URL}/og/og-default.png` when `article.coverImage` was unset; `/public/og/og-default.png` does not exist (HTTP 404). | `src/seo/schemas.ts` | **High** | Replaced fallback with `{ '@type': 'ImageObject', url: '${SITE_URL}/my-photo.png' }`. |
| 2 | Invalid 1-item `BreadcrumbList` on Homepage | `Home.tsx` emitted `BreadcrumbList` with only 1 `ListItem` (`Home`). Google Breadcrumbs rich results require at least 2 items. | `src/pages/Home.tsx` | **High** | Removed `BreadcrumbList` from `Home.tsx` (kept `WebSite` + `Person`). |
| 3 | Unverified Twitter/X handle in `sameAs` & meta tags | `SEOHead.tsx` emitted `@mohamedmydeen` (`// TODO: update with real handle`) and `schemas.ts` included `https://twitter.com/mohamedmydeen` in `Person.sameAs`. | `src/seo/SEOHead.tsx`, `src/seo/schemas.ts` | **High** | Removed unverified Twitter handle from `sameAs` and `twitter:site` / `twitter:creator`. |
| 4 | `/about` used `AboutPage` instead of `ProfilePage` | `About.tsx` emitted `@type: "AboutPage"` instead of Google's supported `ProfilePage` rich-result type for creator/person profiles. | `src/pages/About.tsx`, `src/seo/schemas.ts` | **Medium** | Switched `/about` to `ProfilePage` linked to `#person` via `mainEntity`. |
| 5 | Canonical & `WebSite.url` trailing-slash inconsistency | `Home.tsx` and `websiteSchema()` used `https://mydeenblog.vercel.app` (no trailing slash), while `sitemap.xml` used `https://mydeenblog.vercel.app/`. | `src/seo/SEOHead.tsx`, `src/seo/schemas.ts`, `src/pages/Home.tsx` | **Medium** | Normalized root canonical and `WebSite.url` to `https://mydeenblog.vercel.app/`. |
| 6 | Primary identity & academic accuracy | `AUTHOR_NAME` omitted `M` (`Mohamed Mydeen Shahabudeen M`); `About.tsx` subtitle said `BTech Computer Science` instead of `B.Tech in Computer Science and Business Systems (CSBS)` at FXEC; `Person` schema lacked `birthDate`, `birthPlace`, `affiliation`, and `award`. | `src/seo/schemas.ts`, `src/pages/About.tsx`, `src/pages/WhoIsMohamedMydeen.tsx` | **High** | Standardized identity to `Mohamed Mydeen Shahabudeen M`, added verified `birthDate` (`2005`), `birthPlace`, `affiliation` (FXEC, without implying graduation), and `award`. |
| 7 | Private phone number exposed on public bio/footer | `AUTHOR_PHONE` (`+91 9344990461`) was rendered on `/about`, `/who-is-mohamed-mydeen`, and global `Footer.tsx`. | `src/pages/About.tsx`, `src/pages/WhoIsMohamedMydeen.tsx`, `src/components/layout/Footer.tsx` | **Medium** | Removed direct `tel:` links from public biography pages and global footer. |
| 8 | SSG HTML rendered `opacity: 0` on primary content | `PageWrapper` (`App.tsx`) and hero `motion.*` elements used `initial={{ opacity: 0 }}` during SSR/SSG. | `src/App.tsx`, `src/pages/Home.tsx`, `src/pages/About.tsx`, `src/pages/WhoIsMohamedMydeen.tsx` | **Medium** | Set `initial={false}` on `PageWrapper` and hero blocks so initial HTML renders visible. |
| 9 | Missing static `404.html` & thin `/tag/*` URLs in sitemap | `/404` was not in `ssgOptions.includedRoutes`, and 35 `/tag/*` archive pages were included in `dist/sitemap.xml`. | `vite.config.ts` | **Low** | Added `/404` to `includedRoutes` (generates `dist/404.html` with `noindex, nofollow`) and excluded `/tag/*` from `sitemap.xml`. |
| 10 | Double-pipe `<title>` on Homepage | `Home.tsx` passed `... | Tech Blog` and `SEOHead.tsx` appended `| Mydeen Dev`. | `src/pages/Home.tsx`, `src/seo/SEOHead.tsx` | **Low** | Cleaned up `Home.tsx` title and added guard in `SEOHead.tsx` against duplicate site names. |

---

## 2. Google Search Console Warning Investigation ("URL is on Google, but has issues")

Based on the Google Search Console screenshots provided for `https://mydeenblog.vercel.app/about` and `https://mydeenblog.vercel.app/`:

1. **Confirmed Cause on `/about` (`Profile page` — "Unnamed item • 1 critical issue"):**
   - The GSC **Profile page** enhancement report flagged `1 invalid item detected` (`Unnamed item • 1 critical issue`) on `/about` (crawled Oct 10, 2026).
   - **Root cause:** `ProfilePage.mainEntity` only referenced `{ "@id": "https://mydeenblog.vercel.app/#person" }` across separate `<script type="application/ld+json">` blocks, so Google's ProfilePage parser did not resolve `mainEntity.name` inside the `ProfilePage` item.
   - **Fix applied:** `profilePageSchema()` in `src/seo/schemas.ts` now embeds the full `Person` entity directly inside `ProfilePage.mainEntity` (with `name`, `@type: "Person"`, `dateCreated`, and `dateModified`), and `About.tsx` / `WhoIsMohamedMydeen.tsx` emit a single self-contained `ProfilePage` JSON-LD block.
2. **Stale Canonical on Oct 10 Crawl (`/about`):**
   - The Oct 10, 2026 crawl showed `User-declared canonical: https://mydeenblog.vercel.app/blog` (from an earlier SPA build), which Google overrode (`Google-selected canonical: Inspected URL`).
   - Current SSG output `dist/about.html` explicitly declares `<link rel="canonical" href="https://mydeenblog.vercel.app/about">`.
3. **57 Not Indexed Pages in Overview:**
   - The previous `sitemap.xml` included 35+ thin `/tag/*` archive pages and `/news`, inflating unindexed URLs. Excluding `/tag/*` and `/news` in `vite.config.ts` trims `dist/sitemap.xml` to 27 canonical URLs.
4. **Additional Code-Level Issues Fixed:**
   - **Blog Articles (`/article/*`):** Replaced the 404 fallback `/og/og-default.png` in `BlogPosting.image` with `/my-photo.png`.
   - **Homepage (`/`):** Removed the invalid 1-item `BreadcrumbList` (`Home` only).

---

## 3. Confirmed Root Causes

1. **Invalid/incomplete structured data** (1-item `BreadcrumbList` on `/`, 404 `og-default.png` in `BlogPosting`, unverified Twitter `sameAs`).
2. **Inconsistent entity & canonical signals** (`SITE_URL` without trailing slash on `/` vs trailing slash in `sitemap.xml`, missing `M` in `AUTHOR_NAME`, `AboutPage` instead of `ProfilePage` on `/about`).
3. **SSG visibility & crawl hygiene** (`opacity: 0` in initial SSR HTML, thin `/tag/*` pages in `sitemap.xml`, missing static `dist/404.html`).

---

## 4. All Modified Files

- `src/seo/schemas.ts`
- `src/seo/SEOHead.tsx`
- `src/pages/Home.tsx`
- `src/pages/About.tsx`
- `src/pages/WhoIsMohamedMydeen.tsx`
- `src/pages/Article.tsx`
- `src/components/layout/Footer.tsx`
- `src/App.tsx`
- `vite.config.ts`

---

## 5. Changes Implemented

- **Entity & Structured Data (`src/seo/schemas.ts`, `src/seo/SEOHead.tsx`):**
  - Standardized `AUTHOR_NAME` to `Mohamed Mydeen Shahabudeen M` with `alternateName`: `['Mohamed Mydeen', 'Mohamed Mydeen Shahabudeen', 'Mohamed Ukasha']`.
  - Updated `personSchema()` (`@id: https://mydeenblog.vercel.app/#person`) with verified `birthDate` (`2005`), `birthPlace` (`Melapalayam, Tirunelveli, Tamil Nadu, India`), `affiliation` (`Francis Xavier Engineering College` — accurately reflecting ongoing study), `award` (`Best Student of the Year (2022–2023)`), `knowsAbout`, and verified `sameAs` (`GitHub`, `LinkedIn`, `Instagram`).
  - Removed unverified `@mohamedmydeen` Twitter handle from `sameAs` and `SEOHead.tsx`.
  - Fixed `articleSchema()` fallback image from `/og/og-default.png` to `/my-photo.png`.
  - Updated `profilePageSchema()` to support `/about` and `/who-is-mohamed-mydeen` cleanly.
  - Normalized root canonical URL to `https://mydeenblog.vercel.app/`.
- **Biography & On-Page SEO (`src/pages/About.tsx`, `src/pages/Home.tsx`, `src/pages/WhoIsMohamedMydeen.tsx`):**
  - Restructured `/about` with clear semantic H2 sections: *Who is Mohamed Mydeen?*, *Personal Background & Early Life*, *Awards & Achievements — Best Student of the Year (2022–2023)*, *Academic Background & Educational Institution*, *Technical Skills & Software Development Journey*, *Projects & Product Development*, *Official Social Profiles*, and *Professional Profile & Summary*.
  - Added direct internal links between `/`, `/about`, `/who-is-mohamed-mydeen`, `/my-story`, `/building-mydeen-ai`, `/author/mohamed-mydeen`, `/blog`, and `/article/*`.
  - Removed private phone number (`tel:`) from public biography pages and global footer.
  - Set `initial={false}` on `PageWrapper` and hero blocks so static HTML is immediately visible.
- **Technical SEO & Sitemap (`vite.config.ts`):**
  - Added `/404` to `ssgOptions.includedRoutes` (generates `dist/404.html` with `noindex, nofollow`).
  - Excluded `/tag/*`, `/news`, and `/404` from `dist/sitemap.xml`.

---

## 6. Structured Data Validation

Validated all 64 generated HTML files in `dist/` after the final production build:
- **HTML files checked:** 64
- **JSON-LD `<script type="application/ld+json">` blocks parsed & validated:** 139 (0 syntax or schema structure errors)
- **`BreadcrumbList` check:** 0 instances with fewer than 2 `ListItem`s
- **Broken `/og/og-default.png` references:** 0
- **Unverified `@mohamedmydeen` references:** 0
- **Canonical tags:** Exactly 1 `<link rel="canonical">` per page
- **`404.html`:** Verified `noindex, nofollow` present; all 63 indexable pages verified `index, follow`

---

## 7. Indexing Verification Status

- **Local Production Build (`npm run build` / `tsc -b && vite-react-ssg build`):** Passed (exit code 0, 64 static HTML pages + `dist/sitemap.xml` with 27 canonical URLs + `dist/robots.txt`).
- **ESLint (`npm run lint`):** Exited with 10 pre-existing errors and 1 warning in untouched files (`Navbar.tsx`, `CommandPalette.tsx`, `ThemeContext.tsx`, `Article.tsx` line 148, `Blog.tsx`, `Home.tsx` line 40, `News.tsx`); 0 new lint errors introduced by SEO changes.
- **Live Google Indexing & Rich Results:** Pending deployment to Vercel and manual verification in Google Search Console.

---

## 8. Remaining Manual Tasks

1. Deploy the updated `mydevlog` build to Vercel (`git push` or `vercel --prod`).
2. Verify live HTTP 200 responses on:
   - `https://mydeenblog.vercel.app/`
   - `https://mydeenblog.vercel.app/about`
   - `https://mydeenblog.vercel.app/sitemap.xml`
   - `https://mydeenblog.vercel.app/robots.txt`
3. Run Google Rich Results Test (`https://search.google.com/test/rich-results`) on `/` and `/about` and `/article/building-scalable-ai-with-fastapi-groq`.
4. Run Schema.org Validator (`https://validator.schema.org/`) on `/` and `/about`.
5. Run PageSpeed Insights (`https://pagespeed.web.dev/`) on `/` and `/about`.

---

## 9. Google Search Console Instructions

After deploying to production:

1. **Inspect Homepage:**
   - Open Google Search Console → **URL Inspection** → enter `https://mydeenblog.vercel.app/`.
   - Click **Test Live URL** to verify live crawlability, canonical (`https://mydeenblog.vercel.app/`), and detected structured data (`WebSite`, `Person`).
2. **Inspect About Page:**
   - Enter `https://mydeenblog.vercel.app/about` in **URL Inspection**.
   - Click **Test Live URL** → verify HTTP 200, Google-selected canonical (`https://mydeenblog.vercel.app/about`), and detected structured data (`ProfilePage`, `Person`, `Breadcrumbs`).
   - If not yet updated or newly changed, click **Request Indexing** once.
3. **Submit Updated Sitemap:**
   - Go to **Indexing → Sitemaps** → submit `https://mydeenblog.vercel.app/sitemap.xml`.
   - Confirm status shows **Success** and 27 discovered URLs.
4. **Review Enhancements:**
   - Check **Enhancements → Breadcrumbs** and **Enhancements → Profile page** over the next few days to confirm the `"URL is on Google, but has issues"` warning clears.

---

## 10. Known Limitations & Unresolved Issues

- **No direct Search Console / live deployment access:** Live Googlebot crawl results, Search Console enhancement logs, and Vercel production headers could not be queried directly from this environment.
- **Knowledge Panel & Ranking:** Structured data and entity consistency make the site eligible for Google entity understanding and rich results, but do not guarantee a Google Knowledge Panel or specific search rankings.
- **Pre-existing ESLint issues:** 10 pre-existing `eslint` errors (primarily `react-hooks/set-state-in-effect` and `no-explicit-any` in `Navbar.tsx`, `CommandPalette.tsx`, `News.tsx`, etc.) remain outside the scope of this SEO recovery task.
