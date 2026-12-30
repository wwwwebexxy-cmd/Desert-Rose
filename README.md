# Desert Rose Passengers Transport LLC

Dubai passenger transport website with WhatsApp enquiries. The company details and enquiry categories are in `src/data/site.js`.

The Careers page prepares an applicant's details for WhatsApp. The selected CV stays on the applicant's device; they attach it in WhatsApp before sending. On supported devices, the page also offers a file share option.

## Local development

```powershell
npm.cmd run dev
```

## Build

```powershell
npm.cmd run build
```

Set `VITE_SITE_ORIGIN` to the final website origin before generating canonical URLs and a sitemap. No domain has been supplied yet. The Google Maps button searches for the supplied office address; replace `business.mapUrl` with an exact business pin if available. Social profile links are omitted until verified URLs are provided.

The transport photos are illustrative images. Enquiry categories and group-size cards do not assert a specific vehicle fleet or guaranteed availability.
