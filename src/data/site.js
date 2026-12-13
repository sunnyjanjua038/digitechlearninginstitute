// Single source of truth for contact details.
// Change the number here once and it updates everywhere on the site.
export const site = {
  name: 'DigiTech Learning Institute',
  shortName: 'DigiTech',
  tagline: 'Websites & software for Pakistani businesses',

  // The live domain (no trailing slash). Used for canonical links, og:url,
  // the sitemap and robots.txt. Change it here if you move to a custom domain.
  url: 'https://digitechlearninginstitute.vercel.app',

  // TODO(owner): confirm the correct email address
  email: 'digitechlearninginstitue@gmail.com',
  location: 'Kamalia, Punjab, Pakistan',
  address: {
    locality: 'Kamalia',
    region: 'Punjab',
    country: 'PK',
  },

  // WhatsApp / phone — international format, digits only for wa.me links
  whatsapp: '923116496500',
  phoneDisplay: '+92 311 6496500',
  phoneHref: '+923116496500',

  // Social profiles. Empty values (and the bare facebook.com placeholder) are
  // hidden everywhere on the site, so leave a field empty rather than guessing.
  // TODO(owner): replace with the full URL of the DigiTech Facebook page
  facebook: 'https://www.facebook.com/',
  // TODO(owner): Instagram profile URL
  instagram: '',
  // TODO(owner): TikTok profile URL
  tiktok: '',
  // TODO(owner): YouTube channel URL
  youtube: '',
  // TODO(owner): Google Business Profile (Google Maps) URL
  googleBusiness: '',
}

export const WA_NUMBER = site.whatsapp

// A link counts as real only when it is set and is not a bare placeholder.
const PLACEHOLDERS = new Set([
  'https://www.facebook.com/',
  'https://facebook.com/',
  'https://www.facebook.com',
])

const SOCIAL_LABELS = {
  facebook: 'Facebook',
  instagram: 'Instagram',
  tiktok: 'TikTok',
  youtube: 'YouTube',
  googleBusiness: 'Google Maps',
}

/** Social profiles that actually exist: [{ key, label, url }] */
export const socialLinks = Object.entries(SOCIAL_LABELS)
  .map(([key, label]) => ({ key, label, url: (site[key] || '').trim() }))
  .filter(({ url }) => url && !PLACEHOLDERS.has(url))
