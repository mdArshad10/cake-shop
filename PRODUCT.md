# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary customers are people in and around Darbhanga, Bihar — the Chakka, Jorja, and Baheri area and Darbhanga city — planning birthdays, weddings, and other personal celebrations. Their job is to make a meaningful moment feel special and find a celebration cake or treat that suits the occasion, delivered locally.

The site is for local delivery customers only. No customer interviews, reviews, or ratings were available to verify or expand this picture; secondary audiences are not confirmed.

## Product Purpose

Junaira Bakes is a home bakery based in the Chakka, Jorja, Baheri area of Darbhanga, Bihar. The website exists to turn local discovery and word-of-mouth interest into WhatsApp order conversations: it showcases delivered cake work, surfaces the current product line and offers, and makes the local location and ordering path obvious.

Success means a local visitor starts a WhatsApp conversation with their occasion and date in hand. There is no cart, checkout, payment, or form.

## Positioning

Junaira Bakes sells the celebration and the moment — the cake is the vehicle for happiness and little joys, not a transactional product. Its position rests on three things a neighboring generic cake shop could not truthfully copy in the same way: real photographed work delivered by this home bakery, a warm personal voice, and a direct one-tap WhatsApp conversation with the baker.

## Operating Context

- Visitors discover the bakery through local search, word of mouth, or social shares, land on the static site, browse the delivered-cake gallery, and tap a WhatsApp link.
- The WhatsApp message is pre-filled with ordering context (occasion and date prompt) so conversations start with intent.
- The site is a static Next.js single-page marketing site with no backend, database, auth, CMS, analytics, or tracking.
- Business phone number, location, and product copy are centralized in a shared config module (`lib/site.ts`); delivered photos live in `public/`.
- Orders are handled entirely inside WhatsApp with the owner, not on the site.

## Capabilities and Constraints

- **Ordering channel:** WhatsApp only. The confirmed working order number from the flyer is +91 84337 64132, configured in `lib/site.ts`.
- **Service area:** Chakka, Jorja, Baheri area and Darbhanga city, Bihar; local delivery only. The exact delivery radius is not confirmed.
- **Products:** Celebration cakes and chocolate box treats. Designer drip cakes are a core standing product line for birthdays, weddings, and custom celebrations — not a time-limited "Daily special" discount; the site labels the section "Made for your celebration."
- **Technical scope:** Static marketing site. No backend, database, authentication, CMS, cart, checkout, payment integration, or analytics unless explicitly requested later.
- **Not confirmed — do not invent:** public domain/site URL, support email, pricing, order lead time, operating hours, delivery radius, customer reviews/ratings/testimonials, full product range or seasonal offers, and the owner's comfort with Hindi/Hinglish copy.

## Brand Commitments

- Name: **Junaira Bakes**. Brand line: **"Sweet Surprises and Little Joys."**
- Voice: warm, personal, and celebratory — talk about moments, joy, memories, and the person being celebrated. Avoid generic e-commerce language ("add to cart") and pressure tactics.
- Imagery: use only real photos of cakes delivered by Junaira Bakes; no stock imagery.
- Ordering: every order path ends in a WhatsApp conversation.
- Language: clear, friendly English. Natural Hindi/Hinglish may fit only if the owner confirms their preference.

## Evidence on Hand

- 16 real delivered cake and treat photos in `public/`, including birthday, anniversary, haldi, wedding, chocolate, and character cakes (e.g. `Cute Bear Birthday Cake Close-Up.png`, `Sweet Moment Celebration Cake.png`, `A little lavender magic.jpeg`, `Nut-Topped Chocolate Box Treats.png`).
- Brand logo at `public/logo.png`.
- Flyer details (location, designer drip cake offer, order number +91 84337 64132) recorded in `campaigns/junaira-bakes/notes.md`.
- Brand reference notes in `brand/` (audience, positioning, voice profile, assets) and campaign audits in `campaigns/`.
- Absent: customer reviews, testimonials, ratings, prices, lead times, operating hours, live domain URL, and approved customer social posts.

## Product Principles

1. **Every order path ends in WhatsApp.** No cart, checkout, forms, or backend; the conversation with the baker is the conversion.
2. **Real delivered work is the proof.** Show only genuine photos of cakes Junaira Bakes delivered — never stock or fabricated examples.
3. **Celebrate the moment, don't transact.** Copy and tone stay heartfelt and personal, focused on the occasion and the joy, never on generic shopping language.
4. **Make local trust unmistakable.** The Darbhanga-area location and local delivery are selling points and should stay visible, not buried.
