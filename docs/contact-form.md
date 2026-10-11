# Contact form (WhatsApp)

`ContactForm` (client) validates the four required fields (name, email, service, message) and then opens
`https://wa.me/919846514798?text=<encodeURIComponent(message)>` in a new tab. Message building lives in `src/lib/whatsapp.ts`.

* **No backend.** There is no API route, server, webhook, database, logging or storage. Nothing the visitor types leaves their browser except through WhatsApp, and only if they press Send there.
* **Honest status.** After opening WhatsApp the form says the message has *not* been sent until they press Send, and offers a retry link, the WhatsApp link and the email address as fallbacks (for example if a pop-up blocker stopped the window).
* **Duplicate prevention.** The button is disabled for 3 seconds after each attempt.
* **Message format:** "Hello GreyNod Labs, / I'd like to make an enquiry. / Name / Email / Service / Project details / Please contact me regarding this enquiry. / Thank you." Control characters are stripped, line endings normalised, and the details capped at 1,500 characters so the link stays a sensible length.
* **Service dropdown** is built from the service list (`getEnquiryGroups()` in `src/lib/content.ts`): Cybersecurity (7) and Website Development & Digital Services (4, plus "Other / Not Sure Yet"). `/contact?service=<slug>` preselects an option.
* Removed from the old design: company and website fields (not part of the specified message), honeypot, time trap and the `/api/contact` route.
