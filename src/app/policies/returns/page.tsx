import type { Metadata } from "next";
import PolicyLayout from "../PolicyLayout";

export const metadata: Metadata = { title: "Returns Policy", description: "PoolHaus 7-day return policy. Return eligible items within 7 days of delivery." };

export default function ReturnsPolicy() {
  return (
    <PolicyLayout title="Returns Policy" lastUpdated="January 2025">
      <h2>7-Day Return Window</h2>
      <p>We want you to be completely satisfied with your purchase. If you are not satisfied, you may return eligible items within <strong>7 days</strong> of the delivery date for a full refund or exchange.</p>
      <h2>Eligibility Requirements</h2>
      <p>To be eligible for a return, your item must meet the following conditions:</p>
      <ul>
        <li>Item must be unused and in its original condition</li>
        <li>Item must be in the original packaging</li>
        <li>A receipt or proof of purchase is required</li>
        <li>Item must not be on the non-returnable list (see below)</li>
      </ul>
      <h2>Non-Returnable Items</h2>
      <p>The following items cannot be returned for hygiene and safety reasons:</p>
      <ul>
        <li>Spa pillows and headrests</li>
        <li>Chemical testing supplies that have been opened</li>
        <li>Items marked as "Final Sale" or "Clearance"</li>
        <li>Gift cards</li>
        <li>Customized or personalized items</li>
      </ul>
      <h2>How to Initiate a Return</h2>
      <p>To start a return, please contact us at support@poolhaus.com with your order number and the reason for the return. We will provide you with a Return Authorization (RA) number and return shipping instructions.</p>
      <h2>Return Shipping</h2>
      <p>The customer is responsible for return shipping costs unless the return is due to our error (damaged, defective, or incorrect item). We recommend using a trackable shipping service for your return.</p>
      <h2>Refund Processing</h2>
      <p>Once we receive and inspect your returned item, we will notify you of the approval status. Approved refunds will be processed within 5-10 business days to the original payment method. See our <a href="/policies/refund">Refund Policy</a> for more details.</p>
      <h2>Exchanges</h2>
      <p>If you need to exchange an item for a different size or variant, please initiate a return as described above and place a new order for the desired item.</p>
      <h2>Damaged or Defective Items</h2>
      <p>If you receive a damaged or defective item, please contact us within 7 days of delivery at support@poolhaus.com with photos of the damage. We will arrange a replacement or refund at no additional cost to you.</p>
    </PolicyLayout>
  );
}
