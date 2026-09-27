import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx'
import RouteAnnouncer from './components/RouteAnnouncer.jsx'
import { EnrollProvider } from './components/EnrollProvider.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Courses from './pages/Courses.jsx'
import CourseDetail from './pages/CourseDetail.jsx'
import Services from './pages/Services.jsx'
import BusinessWebsites from './pages/BusinessWebsites.jsx'
import EcommerceWebsites from './pages/EcommerceWebsites.jsx'
import ShopifyStores from './pages/ShopifyStores.jsx'
import ReactWebsites from './pages/ReactWebsites.jsx'
import ResponsiveWebsites from './pages/ResponsiveWebsites.jsx'
import WebsiteFixing from './pages/WebsiteFixing.jsx'
import AdminDashboards from './pages/AdminDashboards.jsx'
import BusinessManagementSoftware from './pages/BusinessManagementSoftware.jsx'
import ApiIntegration from './pages/ApiIntegration.jsx'
import Portfolio from './pages/Portfolio.jsx'
import ProjectDetail from './pages/ProjectDetail.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <EnrollProvider>
      <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          {/* Each course card opens its own page */}
          <Route path="/courses/:slug" element={<CourseDetail />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/business-websites" element={<BusinessWebsites />} />
          <Route path="/services/ecommerce-websites" element={<EcommerceWebsites />} />
          <Route path="/services/shopify-stores" element={<ShopifyStores />} />
          <Route path="/services/react-websites" element={<ReactWebsites />} />
          <Route path="/services/responsive-websites" element={<ResponsiveWebsites />} />
          <Route path="/services/website-fixing" element={<WebsiteFixing />} />
          <Route path="/services/admin-dashboards" element={<AdminDashboards />} />
          <Route path="/services/business-management-software" element={<BusinessManagementSoftware />} />
          <Route path="/services/api-integration" element={<ApiIntegration />} />
          <Route path="/portfolio" element={<Portfolio />} />
          {/* Each project opens its own page with a live prototype */}
          <Route path="/portfolio/:slug" element={<ProjectDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
        <Footer />
        <WhatsAppButton />
        <RouteAnnouncer />
      </div>
    </EnrollProvider>
  )
}
