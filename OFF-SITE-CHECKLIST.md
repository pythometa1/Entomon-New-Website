# Entomon Pune — Off-Site & Launch Checklist

This file lists every task you (Shubham / Entomon team) have to do **outside the code repo** to actually rank top-3 for "pest control in Pune" once v2 ships.

The code work for Weeks 1–7 of the plan is complete (655 prerendered pages, all schema in place). Everything below is operational — Claude can't do it for you, but the list is sequenced so you can run through it.

---

## Week 8 — Cutover day

- [ ] **Rotate exposed EmailJS credentials.** Current v2 `.env.local` matches the values committed to v1 at `Entomon-New-Website/src/Pages/ServiceBook.jsx:23-25`. Treat them as already public. In the EmailJS dashboard, rotate service ID, template ID, and public key, then update:
  - `.env.local` (local dev)
  - Vercel → Project → Settings → Environment Variables (production)
- [ ] **Set up reCAPTCHA v3** at https://www.google.com/recaptcha/admin and paste the keys into `.env.local` (`NEXT_PUBLIC_RECAPTCHA_SITE_KEY`, `RECAPTCHA_SECRET_KEY`). The booking form has a honeypot but reCAPTCHA closes the rest of the gap.
- [ ] **Connect v2 to Vercel** as a new project. Point the production domain `www.entomonpestcontrol.com` at it. Keep v1 deployed under a `v1.www.entomonpestcontrol.com` subdomain for 30 days as a safety rollback.
- [ ] **Confirm 301s land properly** with `curl -I`:
  ```bash
  for path in /termite /cockroach /mosquito /mouse /ant /bedbug /sanitization /fleafly /ter/baner-pune /cock/aundh-pune /mumbai/andheri /thankYou; do
    curl -sI "https://www.entomonpestcontrol.com$path" | grep -E '^(HTTP|Location):'
    echo "---"
  done
  ```
  Every legacy URL must return `HTTP/2 301` with the right `Location:` header.

## Week 8 — Search Console submission

- [ ] In Google Search Console for `www.entomonpestcontrol.com`:
  - [ ] Submit the new sitemap: `https://www.entomonpestcontrol.com/sitemap.xml`
  - [ ] Watch **Coverage** report for 7 days. Expect ~655 URLs discovered. Day-1 status "Crawled - currently not indexed" is fine for new pages.
  - [ ] Use **URL Inspection** to manually request indexing for the 10 highest-priority pages:
    - `/`
    - `/pune`
    - `/services/termite-control`
    - `/services/cockroach-control`
    - `/services/bed-bug-control`
    - `/pune/baner`
    - `/pune/aundh`
    - `/pune/kothrud`
    - `/pune/hinjewadi`
    - `/pune/baner/termite-control`
- [ ] In Bing Webmaster Tools: import GSC settings (one-click) and submit the same sitemap.

## Week 8 — Schema validation

- [ ] Validate one URL from **each template type** with Google Rich Results Test (https://search.google.com/test/rich-results). Must return zero errors for:
  - `/` — Organization + LocalBusiness + AggregateRating + FAQPage + WebSite
  - `/services/termite-control` — Service + FAQPage + BreadcrumbList
  - `/pune/baner` — LocalBusiness (with locality geo) + FAQPage + BreadcrumbList
  - `/pune/baner/termite-control` — Service + LocalBusiness + FAQPage + BreadcrumbList
  - `/blog/termite-signs-pune-monsoon` — Article + BreadcrumbList
- [ ] Validate the homepage schema in Schema.org Validator (https://validator.schema.org).

## Week 8 — Google Business Profile (the single biggest local-SEO lever)

- [ ] Claim / verify GBP for **Entomon Pest Solutions Pvt Ltd, Naryan Peth, Pune 411030**.
- [ ] Set **primary category:** Pest Control Service. Add **secondary categories:** Fumigation Service, Sanitation Service.
- [ ] Fill in services tab with all 9 services and their starting prices.
- [ ] Upload **30+ photos**:
  - Team in branded uniforms
  - Vehicle with branding
  - Before/after job photos (with customer permission)
  - Office photo
  - Certificates / licence documents
- [ ] List service-area localities (top 25): Baner, Aundh, Kothrud, Hinjewadi, Wakad, Viman Nagar, Kharadi, Hadapsar, Koregaon Park, Magarpatta, Undri, Kondhwa, Pashan, Warje, Bhosari, Chakan, Yerwada, Dhanori, Bavdhan, Pimpri-Chinchwad, Pimple Saudagar, Balewadi, Wagholi, Mundhwa, Kalyani Nagar.
- [ ] **Seed 10 owner-answered questions** in the GBP Q&A section (use the FAQ content from `src/data/faqs.json` as inspiration).
- [ ] Publish a **weekly Google Post** with an offer, update or FAQ. Set a reminder.

## Week 8 — Local citation building

NAP must be **identical** everywhere (Name = "Entomon Pest Solutions Pvt Ltd", Address = "Naryan Peth, Bhatacha Bol, Pune 411030", Phone = "+91 80102 81236"). Inconsistent NAP confuses Google.

- [ ] JustDial — listing + verify
- [ ] Sulekha — listing + verify
- [ ] IndiaMART — supplier listing
- [ ] UrbanCompany Provider — apply as a partner
- [ ] Yellow Pages India
- [ ] Yelp.in
- [ ] Bing Places (separate from Bing Webmaster Tools)
- [ ] Apple Business Connect — important for Apple Maps & Siri queries
- [ ] Facebook Business Page — link to website
- [ ] Instagram Business — link to website
- [ ] LinkedIn Company page
- [ ] TradeIndia
- [ ] Grotal
- [ ] AskLaila
- [ ] Mouthshut

## Weeks 9–12 — Sustained authority building

### Backlinks (target: 5 quality links/month)

- [ ] Pune Pulse — pitch a guest post on monsoon pest control
- [ ] Punekar News — sponsored or guest article on dengue/mosquito control
- [ ] Hindustan Times Pune — paid sponsored guest post for brand authority
- [ ] Sakal Times city desk — Marathi-language pitch
- [ ] IPCA (Indian Pest Control Association) — verify membership shows in their directory
- [ ] HARO (https://www.helpareporter.com) and Help a B2B Writer — respond as an "expert quote" source for pest/extermination queries
- [ ] Government cite-backs: link to **ICMR vector-borne disease pages** and **FCI grain-storage guidelines** from blog posts (already done in launch posts) — sometimes these earn nofollow citations back

### Review velocity (target: 8 new Google reviews/month)

- [ ] After every completed job, send an SMS or WhatsApp with the **short Google review link** for your GBP. Template:
  ```
  Thanks for choosing Entomon, {customer_name}! 
  If our team did a good job today, would you share a quick review? 
  {gbp_short_link}
  — {technician_name}
  ```
- [ ] Once 30+ real reviews accumulate, **export them** from GBP (Takeout) and replace the 10 seed reviews in `src/data/reviews.json`. The `Review` and `AggregateRating` schema will pick up the new data automatically.

### Content cadence (target: 2 blog posts/week)

Suggested next 8 posts in priority order:

1. "Pest Control AMC vs One-Time Service in Pune — Which is Cheaper Long-Term?"
2. "Bed Bugs in PG Accommodations: A Hinjewadi / Wakad Survival Guide"
3. "Marathi: डेंगू मच्छर पुण्यात — कसे टाळावे" (Marathi: How to prevent dengue mosquitoes in Pune)
4. "Restaurant FSSAI Pest Control Requirements — A 2026 Compliance Checklist"
5. "Pre-Construction Anti-Termite Treatment: What Pune Builders Need to Know"
6. "Cockroach vs Beetle vs Bed Bug — How to Identify What You Have"
7. "Hindi: चूहों से छुटकारा कैसे पाएँ" (Hindi: How to get rid of rats)
8. "Hospital & Clinic Sanitization in Pune — NABH Compliance Guide"

Add each as `src/data/blog/[slug].md` with frontmatter — sitemap.ts auto-picks them up.

## Weeks 9–12 — Monitoring

- [ ] Weekly: open GSC → Performance. Track queries:
  - "pest control in pune"
  - "pest control pune"
  - "termite control pune"
  - "cockroach control pune"
  - "pest control baner"
  - "pest control kothrud"
  - "pest control aundh"
  - "pest control hinjewadi"
- [ ] Baseline today (Week 8) so you can see movement.
- [ ] For pages stuck at positions 4–10, edit titles/meta — usually the easiest win.

## Pending dependencies (blocked on client assets)

These are noted in `src/data/site.ts` as TODOs and are flagged in the plan file:

- [ ] Provide **GSTIN** (currently empty in `src/data/site.ts`). Once provided, also surface it in the footer.
- [ ] Provide **CIB&RC licence number** + scanned licence image. Add to About page trust section.
- [ ] Provide **real Google Reviews export** (Google Takeout → My Business → Reviews JSON). Drop into `src/data/reviews.json`.
- [ ] Provide **team photos** (technician headshots in uniform). Drop into `public/images/Team/` and populate `src/data/team.json`.
- [ ] Provide **before/after job photos** (with customer permission) for the gallery component (component placeholder shipped, content empty).
