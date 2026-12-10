# TapRent — SEO + AEO setup

Drop-in files for your Next.js (App Router) site at usetaprent.com.

## 🔴 Fix first: the site has two domains

Your live robots.txt and sitemap.xml point to **taprent.ng**, but the site runs on **usetaprent.com**. Google gets mixed signals and may not index your pages.

1. Pick ONE main domain (this setup assumes `https://usetaprent.com`).
2. Set the env var `NEXT_PUBLIC_SITE_URL=https://usetaprent.com` on your host (Vercel → Settings → Environment Variables).
3. 301-redirect the other domain (taprent.ng, plus www.) to it.
4. Delete `public/robots.txt` and `public/sitemap.xml` if they exist; they block the new `app/robots.ts` and `app/sitemap.ts`.

## Install (about 20 minutes)

| File | What to do |
|---|---|
| `lib/seo.ts`, `lib/schema.ts`, `components/JsonLd.tsx` | Copy in as-is |
| `lib/seo-data.ts` | **Edit**: connect `getSeoProperty` + `getAllSeoProperties` to your database (Supabase/Prisma/API) and fix the field names in `toSeoProperty` |
| `app/robots.ts`, `app/sitemap.ts` | Copy in. Change the `PRIVATE` paths in robots.ts to match your dashboard/login routes |
| `app/layout.SNIPPET.tsx` | Merge the `metadata` export and `<JsonLd>` line into your `app/layout.tsx`. Keep your Google verification code |
| `app/properties/[id]/page.SNIPPET.tsx` | Merge `generateMetadata` + the `<JsonLd>` into your listing page |
| `app/rent/[state]/page.tsx` | New: 12 state landing pages (/rent/lagos, /rent/abuja…). Style it with your components |
| `public/llms.txt` | Copy in. It's a plain-English summary of TapRent for AI assistants |
| `public/og-image.png` (1200×630), `public/logo.png` (square) | Create these yourself: they're the share and brand images |

Uses `@/` imports. If your project doesn't have that alias, change them to relative paths.

## What this fixes

| Before | After |
|---|---|
| Sitemap has 4 URLs and no listings | Every listing, all 12 state pages, and listing images are in the sitemap, updated hourly |
| Every listing is titled "Property Details" with no description | Each listing gets a unique title, description and share image, e.g. "4-Bedroom Terraced Duplex for Sale in Ogijo, Ogun – ₦55,000,000 \| TapRent" |
| No structured data | Organization, WebSite, RealEstateListing, Breadcrumb and FAQ schema |
| No pages for location searches ("houses for rent in Lagos") | 12 state pages that open with a short summary built from your live listings |
| AI crawlers not explicitly addressed | GPTBot, ClaudeBot, PerplexityBot etc. are allowed, and llms.txt is added |
| Let/sold listings stay indexed | Unavailable listings are set to noindex |

## Fix these in the content too

- **The homepage FAQs have no visible answers** (they look like closed accordions). Make sure the answer text is in the HTML even when collapsed. Answer-first FAQs are what ChatGPT, Perplexity and Google AI Overviews quote.
- **Listing data doesn't match.** The Ogijo listing says "House" in the H1 but "Terraced Duplex" in the details, and the location reads "Ogijo, City, Ogun" with an empty city. Make agents fill in type and area properly, because the new titles and schema use those fields.
- **The support email shows "pending confirmation".** Add a real email/phone, then uncomment `contactPoint` in `lib/schema.ts`.
- **Social profiles.** Create Instagram/X/LinkedIn/TikTok accounts and add them to `sameAs` in `lib/schema.ts`. AI engines use these to confirm TapRent is a real brand.

## After you deploy

1. **Google Search Console**: add usetaprent.com, submit `/sitemap.xml`, then request indexing for `/`, `/properties` and `/rent/lagos`.
2. **Bing Webmaster Tools**: import from Search Console and submit the sitemap. ChatGPT search and Copilot draw heavily on Bing's index, so this matters for AEO.
3. **Google Business Profile** for Rentas Nig Ltd / TapRent.
4. **Test**: https://search.google.com/test/rich-results on a listing URL and on /rent/lagos. Also run PageSpeed Insights on mobile (most Nigerian users are on mobile data).
5. **Get listed and mentioned**: Nigerian startup and property blogs, Nairaland property threads, and PR in TechCabal/Techpoint. AI assistants recommend brands that other sites talk about.

## Next content to add (biggest AEO gains)

Short guide pages, each opening with a 2–3 sentence direct answer:
- "How much is rent in Lekki / Yaba / Gwarinpa?" (area-level pages using your listing data)
- "What is a caution fee in Nigeria?"
- "Agency vs legal vs caution fee: what tenants pay"
- "How to avoid fake agents and rent scams in Lagos"
- "Shortlet vs yearly rent in Lagos"
