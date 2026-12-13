// TODO(owner): confirm all prices before going live

// Packages shown on the homepage and the Services page (#pricing).
// To change a price, edit `price` (and `priceNote` if needed). `pricePrefix`
// is an optional small label above the price ("Starting from"). The WhatsApp
// button on each card uses `name` and the full price in its pre-filled message.

export const packages = [
  {
    slug: 'starter-website',
    name: 'Starter Website',
    price: 'Rs 25,000',
    priceNote: 'one-time',
    summary: 'A professional website for a shop, clinic, school or local business.',
    features: [
      'Up to 5 pages',
      'Works properly on mobile phones',
      'WhatsApp button',
      'Google Maps location',
      'Contact form',
      '1 month free support',
    ],
    delivery: '5–7 days',
  },
  {
    slug: 'shopify-store',
    name: 'Shopify Store',
    price: 'Rs 45,000',
    priceNote: 'one-time',
    summary: 'A ready-to-sell online store for clothing, cosmetics and product brands.',
    features: [
      'Theme set up with your brand',
      'Up to 30 products uploaded',
      'Cash on delivery + card payments',
      'Shipping and delivery charges set up',
      'Training video for your store',
    ],
    delivery: '1–2 weeks',
    popular: true,
  },
  {
    slug: 'custom-business-software',
    name: 'Custom Business Software',
    pricePrefix: 'Starting from',
    price: 'Rs 80,000',
    priceNote: 'quoted per project',
    summary: 'Software built around how your business actually works.',
    features: [
      'Dashboards for sales and orders',
      'Stock and inventory',
      'Billing and invoices',
      'Bookings and appointments',
      'Built around your workflow',
    ],
    delivery: '3–6 weeks',
  },
]

export const addOns = [
  'Domain + hosting from Rs 6,000/year',
  'Website fixing from Rs 5,000',
  'Monthly maintenance from Rs 3,000',
]
