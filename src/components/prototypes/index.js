import ShopifyStoreProto from './ShopifyStoreProto.jsx'
import EcommerceProto from './EcommerceProto.jsx'
import BusinessSiteProto from './BusinessSiteProto.jsx'
import DashboardProto from './DashboardProto.jsx'
import ManagementProto from './ManagementProto.jsx'
import BookingProto from './BookingProto.jsx'
import FlutterAppsProto from './FlutterAppsProto.jsx'

/** Maps a portfolio item's `prototype` key to the component that renders it. */
export const prototypes = {
  shopify: ShopifyStoreProto,
  ecommerce: EcommerceProto,
  business: BusinessSiteProto,
  dashboard: DashboardProto,
  management: ManagementProto,
  booking: BookingProto,
  flutter: FlutterAppsProto,
}
