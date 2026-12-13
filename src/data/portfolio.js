// Work we build, each with a working prototype you can click through.
// `prototype` maps to a component in src/components/prototypes/index.js.
//
// kind: 'demo'   = a prototype we built to show what we make (not a client).
//       'client' = real work for a real client, live on the internet.
//
// Adding a real client project (see README):
//   kind: 'client',
//   clientName: 'Business name',                // shown on the card
//   liveUrl: 'https://their-site.pk',           // adds a "Visit live site" link
//   screenshot: '/portfolio/their-site.webp',   // file in public/portfolio/
// `prototype` is optional for client work; without it the detail page shows
// the screenshot instead.

export const projects = [
  {
    slug: 'shopify-store',
    kind: 'demo',
    title: 'Shopify Store',
    tagline: 'Catalogue, cart and cash-on-delivery checkout',
    icon: 'ShoppingBag',
    prototype: 'shopify',
    url: 'saira-and-co.myshopify.com',
    summary:
      'A clothing brand moving off Instagram DMs. Customers browse by collection, add to a cart and check out with cash on delivery — no messaging back and forth about sizes and totals.',
    features: [
      'Collections that filter without reloading the page',
      'Quantity controls per product, not a separate cart page',
      'A sticky cart bar so the total is always visible on a phone',
      'Cash on delivery alongside card payment',
    ],
    tryIt: 'Filter to Shawls, add two items, then press checkout.',
    buildTime: '1 to 2 weeks',
    service: { label: 'Shopify Stores', to: '/services/shopify-stores' },
  },
  {
    slug: 'ecommerce-product-page',
    kind: 'demo',
    title: 'Custom Online Store',
    tagline: 'Product page with variants and live stock',
    icon: 'ShoppingCart',
    prototype: 'ecommerce',
    url: 'store.example.pk/overshirt',
    summary:
      'Built without a platform subscription. The part that decides whether someone buys is the product page, so this prototype focuses there: colour swatches, size availability and honest stock counts.',
    features: [
      'Colour swatches that change the product image',
      'Sold-out sizes disabled rather than hidden',
      'A low-stock warning that only appears when it is true',
      'Running total that updates with quantity',
    ],
    tryIt: 'Try to pick size M — it is out of stock. Then pick XL.',
    buildTime: '3 to 5 weeks',
    service: { label: 'E-commerce Websites', to: '/services/ecommerce-websites' },
  },
  {
    slug: 'business-website',
    kind: 'demo',
    title: 'Local Business Website',
    tagline: 'Services, coverage area and a WhatsApp enquiry',
    icon: 'Building2',
    prototype: 'business',
    url: 'rehmancooling.pk',
    summary:
      'What most shops and tradespeople actually need: what you do, where you cover, when you are open, and a way to reach you in one tap. The enquiry goes to WhatsApp, not an inbox nobody checks.',
    features: [
      'Services, areas and opening hours in one tabbed block',
      'An enquiry form that opens WhatsApp with the details filled in',
      'Phone number tappable from the header on mobile',
      'Written so a customer knows in five seconds whether you can help',
    ],
    tryIt: 'Switch to the Areas tab, then fill in the call-out form.',
    buildTime: '1 to 2 weeks',
    service: { label: 'Business Websites', to: '/services/business-websites' },
  },
  {
    slug: 'admin-dashboard',
    kind: 'demo',
    title: 'Admin Dashboard',
    tagline: 'Sales, orders and stock at a glance',
    icon: 'LayoutDashboard',
    prototype: 'dashboard',
    url: 'admin.sharieftraders.pk',
    summary:
      'The screen a business owner opens first thing in the morning. Numbers for the period you choose, a trend you can read without explanation, and the recent orders underneath.',
    features: [
      'Date range switching that updates every figure on screen',
      'A trend chart that animates between ranges',
      'Order statuses colour-coded consistently',
      'Laid out to still work on a phone',
    ],
    tryIt: 'Switch between 7, 30 and 90 days and watch the chart move.',
    buildTime: '4 to 8 weeks',
    service: { label: 'Admin Dashboards', to: '/services/admin-dashboards' },
  },
  {
    slug: 'management-software',
    kind: 'demo',
    title: 'Business Management Software',
    tagline: 'Stock control and billing in one screen',
    icon: 'Boxes',
    prototype: 'management',
    url: 'app.karyanastore.pk',
    summary:
      'For a wholesaler or general store. Search the stock, build a bill, and watch the stock count drop as you sell — because a system where stock and sales are separate is a system nobody updates.',
    features: [
      'Live search across product names and SKUs',
      'Selling an item reduces its stock count immediately',
      'Low-stock items flagged automatically against a per-item threshold',
      'A running bill total while you serve the customer',
    ],
    tryIt: 'Search for "rice", sell a few, and watch the low-stock warning change.',
    buildTime: '6 to 12 weeks',
    service: { label: 'Business Management Software', to: '/services/business-management-software' },
  },
  {
    slug: 'flutter-apps',
    kind: 'demo',
    title: 'Flutter Mobile Apps',
    tagline: 'Three demo apps from one Dart codebase',
    icon: 'Smartphone',
    prototype: 'flutter',
    url: 'Android · iOS · one codebase',
    summary:
      'Flutter builds for Android and iOS from a single Dart codebase, which is why it suits a small team or a solo developer. These three demo apps are the ones students build on the Flutter & Dart course.',
    features: [
      'Task manager — widget state, list rendering and local storage',
      'Weather app — async Dart, REST API calls and loading states',
      'Food ordering app — shared cart state with Provider, and theming',
      'All three run from one codebase on both Android and iOS',
    ],
    tryIt: 'Switch between the three apps, then add a task or change city.',
    buildTime: '4 to 10 weeks',
    service: { label: 'Flutter & Dart course', to: '/courses/flutter-dart' },
  },
  {
    slug: 'booking-system',
    kind: 'demo',
    title: 'Appointment Booking',
    tagline: 'For clinics, salons and anyone with a calendar',
    icon: 'CalendarCheck',
    prototype: 'booking',
    url: 'noorclinic.pk/book',
    summary:
      'Patients and clients book themselves in instead of phoning during working hours. Taken slots disappear, so the same time never gets given to two people.',
    features: [
      'Service picker with duration and fee shown upfront',
      'Booked slots disabled rather than removed, so the day looks honest',
      'Confirmation screen with a WhatsApp reminder promised',
      'Works as a page on an existing site or on its own',
    ],
    tryIt: 'Pick a service, choose Thursday, then a free time slot.',
    buildTime: '3 to 6 weeks',
    service: { label: 'Something else entirely', to: '/contact' },
  },
]

export function getProject(slug) {
  return projects.find((p) => p.slug === slug)
}
