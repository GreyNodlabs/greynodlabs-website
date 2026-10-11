# Internal legal-review checklist (not published)

**Status: NOT reviewed or approved by a lawyer.** The four public pages (`/terms`, `/privacy`, `/responsible-disclosure`, `/vapt-scope`) no longer show a "draft" banner, but they must not be described as legally reviewed. They show only a discreet "Last updated: 11 October 2026" line, which is the real edit date and not a review date. Do not mark any item below as done until a qualified Indian lawyer has confirmed it.

## Open decisions
1. **Contracting identity.** No LLP, GSTIN, company number or registered office is stated anywhere. The pages say the contracting party is named in the quotation or agreement. Decide who that is (individual, partnership, proprietorship, trade name) and how it should appear on the site, quotations and invoices.
2. **Payment and refunds.** 50% advance / 50% on completion (completion = approved deliverables and acceptance criteria). Advance non-refundable once work has started, "subject to applicable law". Confirm enforceability, treatment of partial completion and cancellation, consumer-law interaction, and taxes/late-payment language (no rates or fees were invented).
3. **Jurisdiction and disputes.** Indian law; Kozhikode, Kerala courts "where competent", subject to written agreements and mandatory rights; not stated as exclusive. Consider arbitration or mediation.
4. **Liability.** No cap is stated; indirect/consequential losses excluded "to the extent permitted by law"; caps may be set per engagement. Decide whether to add a standard cap.
5. **Intellectual property.** Custom deliverables transfer/licence after full payment; reusable components, pre-existing IP, third-party and open-source components. Confirm wording.
6. **Portfolio use of client work.** The Terms say completed public projects may be listed in the portfolio and removed on reasonable request. This is a drafting assumption, not an agreed business policy: confirm it.
7. **Privacy and data retention.** No retention periods are stated. Decide periods for enquiry and project data. Confirm the real hosting provider, its logging and any analytics or cookies (the site code has none; hosting-level settings were not verified), and update the Privacy page.
8. **Data-protection obligations.** Confirm duties under India's data-protection law (e.g. DPDP Act and rules) for enquiry data via WhatsApp/email and client data; whether a grievance contact or notice is required; cross-border processing statements.
9. **VAPT authorisation.** Review the scope-document contents, exclusions, stop conditions and escalation, evidence handling, and the IT Act considerations; draft the project-specific authorisation form and agreement that the public page refers to.
10. **Responsible disclosure.** Draft promises no bounty, response time, immunity or safe harbour, and limits eligibility to GreyNod-owned or explicitly authorised assets. Confirm the intended position.

## Verified implementation facts used in the Privacy page (as of 2026-10-11)
* The contact form makes no network request and stores nothing; it opens `wa.me/919846514798` with a pre-filled message.
* No analytics, advertising or tracking scripts, no third-party embeds, no cookies or browser storage in the site code. Fonts and images are self-hosted.
* Security headers are set in `next.config.ts`.
