# DigiTech — Website

Website for DigiTech (Kamalia, Punjab): websites, Shopify stores and business
software for Pakistani businesses, plus online coding courses.

React 19 + Vite + React Router 7 + Tailwind CSS 3, deployed on Vercel. Every
page is pre-rendered to static HTML at build time so Google and link previews
(WhatsApp, Facebook) see real content and the right title for each page.

## Running it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # client build + pre-render every page into dist/
npm run preview   # serve dist/ like production (http://localhost:4173)
npm run lint
```

`npm run build` does three things:

1. `vite build`: the normal browser bundle in `dist/`.
2. `vite build --ssr src/entry-server.jsx --outDir .ssr`: a Node version of the app.
3. `node scripts/prerender.mjs`: renders every route in `src/routes.js` to
   `dist/<route>/index.html`, and writes `dist/404.html`, `dist/sitemap.xml`
   and `dist/robots.txt`. The `.ssr/` folder is deleted afterwards.

When you add a new page in `src/App.jsx`, add its path to `staticRoutes` in
`src/routes.js` too. Course and portfolio pages are added automatically from
their data files.

## Environment variables

Copy `.env.example` to `.env`. On Vercel, set them under Project Settings →
Environment Variables and redeploy.

| Variable | What it does |
| --- | --- |
| `VITE_GA_ID` | Optional Google Analytics 4 ID (`G-XXXXXXXXXX`). Empty = no analytics script at all. |
| `VITE_WHATSAPP_API_ENABLED` | `true` only once `api/enquiry.js` has real WhatsApp Cloud API credentials. While `false`, forms open WhatsApp with the message written out. |
| `VITE_ENQUIRY_ENDPOINT` | Where the contact form posts. Defaults to `/api/enquiry`. |
| `WHATSAPP_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `OWNER_WHATSAPP`, `WHATSAPP_TEMPLATE`, `WHATSAPP_TEMPLATE_LANG` | Server-side only, used by `api/enquiry.js`. |

With `VITE_GA_ID` set, every click on any WhatsApp link sends a GA4 event
`whatsapp_click` with a `source` parameter: `hero`, `navbar`, `floating`,
`pricing-<package>`, `service-<slug>`, `course-<slug>`, `project-<slug>`,
`cta-home`, `footer`, `contact`, `contact-form` and so on. This is handled once
in `src/lib/whatsapp.js`. To tag a new WhatsApp button, build it with
`waProps(message, 'my-source')`:

```jsx
<a {...waProps('Hello DigiTech, ...', 'my-source')} className="btn-whatsapp">WhatsApp us</a>
```

## Editing content

### Contact details, domain and social links

All in `src/data/site.js`: phone/WhatsApp number, email, location, the site
`url` (used for canonical links, the sitemap and robots.txt) and social
profiles. Leave a social link as an empty string if you don't have one: empty
links are never shown on the site.

### Prices

Edit `src/data/pricing.js`. Each package has a `name`, `price`, `priceNote`,
`features` and `delivery`; set `popular: true` on the one to highlight. The
add-on line under the cards is the `addOns` array. Prices show on the homepage
and the Services page (`/#pricing`). The WhatsApp button on each card sends
`Hello DigiTech, I'm interested in the <name> package (<price>).` Some prices
are also written into page text (homepage FAQ, Services and service-page
descriptions): search for `Rs ` in `src/` after changing a price.

### Adding a testimonial

Only add real testimonials, with the person's permission. In
`src/data/testimonials.js`, add an object to the array:

```js
export const testimonials = [
  {
    name: 'Full name',
    business: 'Business name',   // or the course name for a student
    city: 'Kamalia',
    quote: 'What they said, in their own words.',
    type: 'client',              // or 'student'
    link: 'https://…',           // optional: their site or Google review
  },
]
```

The Testimonials section on the homepage appears automatically once the array
has at least one entry, and stays hidden while it is empty.

### Adding a real client project

In `src/data/portfolio.js`, add an entry with `kind: 'client'`:

```js
{
  slug: 'client-name-website',                  // becomes /portfolio/client-name-website
  kind: 'client',                               // shows the "Client project" badge
  clientName: 'Client business name, City',
  title: 'Business website',
  tagline: 'Products, branches and WhatsApp ordering',
  icon: 'Building2',                            // any lucide-react icon name
  liveUrl: 'https://client-site.pk',            // adds a "Visit live site" link
  screenshot: '/portfolio/client-name.webp',    // put the file in public/portfolio/
  summary: 'One or two sentences on what you built and why.',
  features: ['…', '…'],
  buildTime: '1 week',
  service: { label: 'Business Websites', to: '/services/business-websites' },
}
```

`prototype` and `tryIt` are only for the built-in demos; leave them out for
client work and the project page shows the screenshot instead. Use a WebP
screenshot about 1600×1000 px. Current entries are `kind: 'demo'` and show a
"Demo prototype" badge. Never mark a demo as client work.

### Courses and services

- Courses: `src/data/courses.js`
- Services list: `src/data/services.js` (each service also has its own page in `src/pages/`)

### Page titles and descriptions

Each page renders a `<Seo title description path />` component
(`src/components/Seo.jsx`) that sets the `<title>`, meta description,
canonical link and Open Graph tags. The homepage also includes
`ProfessionalService` structured data, and course pages include `Course`
structured data.

### Share image

`public/og-image.png` (1200×630) is what WhatsApp/Facebook show when a link is
shared. Its source is `scripts/og-image.html`; regenerate with the Chrome
command at the top of that file.

## Deployment (Vercel)

`vercel.json` builds with `npm run build` and serves `dist/`. Each page is a
static `index.html` file. Unknown URLs get `dist/404.html` with a 404 status;
that page loads the app, which shows the Not Found page. The `api/` folder
still deploys as serverless functions.
