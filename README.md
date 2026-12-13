# Stag Property Services, LLC

Site for Ben Staggs, a licensed handyman serving Lawrence County, Tennessee. The public address is [https://cv.jsn.net](https://cv.jsn.net).

## Develop

```bash
npm install
npm run dev
```

`npm run build` writes a static site to `out/`.

## Deploy to cv.jsn.net

The build is a static export, so the same command and folder work on Cloudflare Pages, Vercel, and Netlify. Use Node.js 20 or newer.

| Host | Build command | Output directory |
| --- | --- | --- |
| Cloudflare Pages | `npm run build` | `out` |
| Vercel | `npm run build` | `out` |
| Netlify | `npm run build` | `out` |

On Vercel, the Next.js preset still publishes `out` because `next.config.ts` sets `output: "export"`.

### DNS

Add a `CNAME` record for the `cv` host on `jsn.net`. Point it at the target the host gives you, such as a `pages.dev` hostname, `cname.vercel-dns.com`, or a `netlify.app` hostname.

Adding a `cv` subdomain `CNAME` leaves root `jsn.net` email `MX` records completely untouched.

### Contact details later

In `src/config/business.ts`:

- `phone` and `phoneE164` together, to show call and text links
- `email`, to show a mailto link
- `siteUrl`, the production origin with no trailing slash (currently `https://cv.jsn.net`)

`siteUrl` is the one line to change if the site moves, for example to `https://stagpropertyservices.com`. Phone and email stay `null` until they are verified. The page and JSON-LD omit them rather than publishing a placeholder.

Do not add a street address, license number, reviews, or another business’s details.
