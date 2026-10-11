# Simulated lab reports (not published)

Three demonstration reports are planned (Web App VAPT, API Security Assessment, Internal Network Pen Test). **None exist yet, so the site shows no report cards or download links.**

When they are created, every report document and every card/link to it must show exactly:

> Demonstration report — simulated assessment in a controlled lab. Not a real client engagement.

The string is exported as `LAB_DISCLAIMER` in `src/content/site.ts`. Do not describe lab reports as client work, and do not add them to Projects as client projects (`engagement: 'lab'` is available in the schema).
