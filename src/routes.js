// Every URL that is pre-rendered to static HTML at build time and listed in
// sitemap.xml. When you add a page in App.jsx, add its path here too.
import { courses } from './data/courses.js'
import { projects } from './data/portfolio.js'

export const staticRoutes = [
  '/',
  '/services',
  '/services/business-websites',
  '/services/shopify-stores',
  '/services/ecommerce-websites',
  '/services/react-websites',
  '/services/responsive-websites',
  '/services/website-fixing',
  '/services/admin-dashboards',
  '/services/business-management-software',
  '/services/api-integration',
  '/portfolio',
  '/courses',
  '/about',
  '/contact',
]

export const prerenderRoutes = [
  ...staticRoutes,
  ...courses.map((c) => `/courses/${c.slug}`),
  ...projects.map((p) => `/portfolio/${p.slug}`),
]
