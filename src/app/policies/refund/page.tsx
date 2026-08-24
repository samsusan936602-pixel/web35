import type { Metadata } from "next";
import PolicyLayout from "../PolicyLayout";

export const metadata: Metadata = { title: "Refund Policy", description: "PoolHaus refund policy including processing times and refund methods." };

export default function RefundPolicy() {
  return (
    <PolicyLayout title="Refund Policy" lastUpdated="January 2025">
      <h2>Refund Eligibility</h2>
      <p>Refunds are issued for returned items that meet the criteria outlined in our <a href="/policies/returns">Returns Policy</a>. Items must be returned within the 7-day return window and in unused, original condition.</p>
      <h2>Refund Process</h2>
      <ol>
        <li>Initiate a return by contacting support@poolhaus.com with your order number</li>
        <li>Receive a Return Authorization (RA) number and return instructions</li>
        <li>Ship the item back to the address provided</li>
        <li>We inspect the returned item upon arrival</li>
        <li>Refund is approved and processed to the original payment method</li>
      </ol>
      <h2>Refund Timeframes</h2>
      <p>Once a refund is approved, the processing time depends on your payment method:</p>
      <ul>
        <li><strong>Credit/Debit Cards:</strong> 5-10 business days</li>
        <li><strong>PayPal:</strong> 3-5 business days</li>
        <li><strong>Apple Pay / Google Pay:</strong> 5-10 business days</li>
        <li><strong>Gift Cards:</strong> 1-2 business days</li>
      </ul>
      <p>Please note that your bank or credit card issuer may take additional time to post the refund to your account.</p>
      <h2>Partial Refunds</h2>
      <p>In certain cases, partial refunds may be issued:</p>
      <ul>
        <li>Items returned with missing parts or accessories</li>
        <li>Items returned with visible signs of use beyond inspection</li>
        <li>Items returned damaged due to improper packaging by the customer</li>
      </ul>
      <h2>Order Cancellations</h2>
      <p>Orders can be cancelled free of charge if the request is made before the order has shipped. To cancel an order, contact support@poolhaus.com immediately. If the order has already shipped, you will need to follow the standard return process.</p>
      <h2>Late or Missing Refunds</h2>
      <p>If you have not received your refund after 10 business days, please check your bank account, contact your bank or credit card issuer, or contact us at support@poolhaus.com for assistance.</p>
    </PolicyLayout>
  );
}
