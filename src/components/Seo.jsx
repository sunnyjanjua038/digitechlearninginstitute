import { site } from '../data/site.js'

/**
 * Per-page <title>, description, canonical and Open Graph tags.
 *
 * React 19 hoists <title>, <meta> and <link> into <head> wherever they are
 * rendered, and the build-time prerender writes them into each page's HTML,
 * so search engines and WhatsApp/Facebook link previews see the right ones.
 */
function absoluteUrl(path = '/') {
  return `${site.url}${path === '/' ? '/' : path}`
}

export default function Seo({ title, description, path = '/', image = '/og-image.png', noindex = false }) {
  const url = absoluteUrl(path)
  const imageUrl = image.startsWith('http') ? image : `${site.url}${image}`

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      {!noindex && <link rel="canonical" href={url} />}
      {noindex && <meta name="robots" content="noindex" />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
    </>
  )
}

/** Structured data. `<` is escaped so the JSON cannot close the script tag. */
export function JsonLd({ data }) {
  const json = JSON.stringify(data).replace(/</g, '\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
