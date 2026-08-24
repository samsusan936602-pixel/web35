import type { Metadata } from "next";
import PolicyLayout from "../PolicyLayout";

export const metadata: Metadata = { title: "Shipping Policy", description: "PoolHaus shipping policy including processing times, shipping methods, and delivery estimates." };

export default function ShippingPolicy() {
  return (
    <PolicyLayout title="Shipping Policy" lastUpdated="January 2025">
      <h2>Order Processing</h2>
      <p>Orders are processed within 1-2 business days (Monday through Friday, excluding holidays) after payment confirmation. You will receive a confirmation email with tracking information once your order has shipped.</p>
      <h2>Shipping Methods & Timeframes</h2>
      <p>We ship to all 50 United States. The following shipping options are available:</p>
      <ul>
        <li><strong>Standard Shipping:</strong> 3-7 business days</li>
        <li><strong>Expedited Shipping:</strong> 2-3 business days</li>
        <li><strong>Overnight Shipping:</strong> 1 business day (orders placed before 12 PM EST)</li>
      </ul>
      <h2>Shipping Rates</h2>
      <p>Standard shipping is <strong>FREE</strong> on all orders over $75. For orders under $75, standard shipping rates apply based on weight and destination:</p>
      <ul>
        <li>Orders under $25: $7.99</li>
        <li>Orders $25-$49.99: $9.99</li>
        <li>Orders $50-$74.99: $11.99</li>
        <li>Orders $75+: FREE</li>
      </ul>
      <h2>Order Tracking</h2>
      <p>Once your order ships, you will receive an email with a tracking number. You can track your package through the carrier's website. Please allow up to 24 hours for tracking information to become active.</p>
      <h2>Shipping Restrictions</h2>
      <p>We currently ship only to addresses within the United States. We do not ship to P.O. Boxes, APO/FPO addresses, or international destinations at this time.</p>
      <h2>Damaged or Lost Packages</h2>
      <p>If your package arrives damaged or is lost in transit, please contact us within 7 days of the expected delivery date at support@poolhaus.com. We will work with the carrier to resolve the issue and ensure you receive your products.</p>
      <h2>Incorrect Address</h2>
      <p>Please verify your shipping address before placing your order. We are not responsible for packages delivered to an incorrect address provided by the customer. If you need to update your address, contact us immediately at support@poolhaus.com.</p>
    </PolicyLayout>
  );
}
