# Direct Car Buyers: to do checklist

Source: full read of the repo (main @ 485d4b3) on 7 Dec 2026. No TODO/FIXME comments, no open GitHub issues, no open PRs, no README.
Effort: S = under an hour, M = a few hours, L = a day or more.

## A. Broken or placeholder content (fix first)
- [ ] 1. Real phone number (S). "1800 000 000" is a placeholder in Header, Hero, OfferResult and Footer. Move it to one shared constant.
- [ ] 2. Privacy Policy page (M). Footer link and the consent checkbox link both point to "#". Needs real content plus a page/route.
- [ ] 3. Terms of Use page (M). Footer link points to "#".
- [ ] 4. Submit errors are silent (S). App.jsx ignores failed requests and `success: false`; the user just sees the button reset. Show an error message.

## B. Lead handling (the business core)
- [ ] 5. Notify the team of new leads (M). Leads only go into a local SQLite file; nobody is told. Add an email/SMS alert.
- [ ] 6. A way to view leads (M). `getLeads()` in server/db.js exists but nothing uses it. Add a protected admin page or CSV export.
- [ ] 7. Store consent (S). `privacyAgreed` is sent but not saved; keep a consent record with the lead.

## C. Validation and security
- [ ] 8. Server-side validation (S). Only checks fields are present. Validate email, AU phone, 4-digit postcode, year, condition values, length limits.
- [ ] 9. Client-side validation (S). Email/phone format not checked; postcode accepts fewer than 4 digits.
- [ ] 10. Spam and abuse protection (M). No rate limiting or captcha on /api/quote.
- [ ] 11. Lock down CORS (S). `cors()` allows every origin; same-origin is all that's needed.

## D. UX and site polish
- [ ] 12. Browser back/refresh (M). Pages are React state, not URLs, so Back leaves the site and refresh wipes the form.
- [ ] 13. Accessibility (S). Form labels aren't linked to inputs (no htmlFor/id); add error text for screen readers.
- [ ] 14. Favicon, logo and social share tags (S). None yet.
- [ ] 15. Analytics / conversion tracking (S). None yet.
- [ ] 16. Tidy brand colours (S). Tailwind `brand` palette is defined but unused; components hard-code blue-600.
- [ ] 17. Confirm marketing claims (business, S). "Same-day payment guaranteed", "call within 2 hours", "Australia-wide".

## E. Project setup and launch
- [ ] 18. README with setup/run steps and a .env.example (S).
- [ ] 19. Tests and linting (M). None exist.
- [ ] 20. Hosting and deployment (M/L). No deploy config, Dockerfile or CI. SQLite needs persistent disk or a move to a hosted DB, plus backups.

---
# Joe's additions (9 Dec 2026). Not built; Joe's answers noted on each item.

## F. Lead follow-up and integrations
- [ ] 21. SMS sent after follow-up. Joe: don't send straight away; send the following day at 9am.
- [ ] 22. Rego lookup tool, for the LMCT deal book. Joe: a VicRoads tool already exists somewhere (not in this repo); deploy it so a user can test. Need its location.
- [ ] 23. Link Xero. Joe has a Xero account; waiting on login/API details from the user.
- [ ] 24. Google/Instagram tracking. Ads run on both. Plan: send conversions (lead, car bought) back to Google Ads and Meta. Overlaps #15.
- [ ] 25. Google reviews. Business Profile exists; build an API integration to pull reviews onto the site.

## G. Site UI
- [ ] 26. Swipeable image gallery: swipe left to right through all images, on the dealer link page and main page.

## H. LMCT deal book (dealer paperwork)
Joe: Victoria. Research every required document. Wants a button/page in the CRM.
Purchasing
- [ ] 27. Purchase contract
- [ ] 28. Transfer form
- [ ] 29. VRO
- [ ] 30. PPSR check
- [ ] 31. Collect seller ID. Joe: needs secure upload and storage of licences.
Selling
- [ ] 32. L form (printable)
- [ ] 33. Form 4 (printable)
- [ ] 34. Sale contract

## I. Content and marketing
- [ ] 35. Privacy policy and terms. Same as #2 and #3. Joe: Claude drafts, lawyer checks.
- [ ] 36. Description of the business (About section).
- [ ] 37. Ad template.

## J. Security
- [ ] 38. Security review. Overlaps #8 to #11; secure licence storage (#31); stronger logins, e.g. 2FA.
