# Search visibility

What the site does so that Google, Bing and AI assistants can find and describe it correctly.

- `lib/identity.ts`: one Organization and one WebSite record. Add a profile to `officialProfiles` only when the company confirms that it is its own. Community accounts do not belong there.
- `data/answers.ts`: short answers shown on product pages and reused in `/llms.txt`.
- `data/insights.ts`: articles in English and Chinese. Every measurement must come from a cited evidence record; `tests/search.test.mjs` checks this.
- `app/sitemap.ts`: move a date only when the content of that page changes.
- `lib/referral.ts`: names the search engine or assistant a visit came from. It sends the service name only, and runs only when Google Analytics is configured.

`/llms.txt` is a convenience. Google does not use it for ranking, and no assistant has promised to read it.

## Set by the owner

- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and `NEXT_PUBLIC_GA_ID` in the hosting settings.
- Submit `https://www.oneailabs.ai/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
- Confirmed company profiles for `officialProfiles`.

Do not add bulk generated articles, bought links or invented reviews.
