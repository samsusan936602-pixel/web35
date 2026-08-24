import type { Metadata } from "next";
import PolicyLayout from "../PolicyLayout";
import LegalContact from "../LegalContact";

export const metadata: Metadata = { title: "Warranty Policy", description: "PoolHaus warranty policy. Electronic products covered for 1 year, non-electronic products for 90 days." };

export default function WarrantyPolicy() {
  return (
    <PolicyLayout title="Warranty Policy" lastUpdated="January 2025">
      <p>PoolHaus Co. stands behind the quality of our products. This Warranty Policy outlines the coverage provided for products purchased through poolhaus.com.</p>
      <h2>Warranty Coverage</h2>
      <p>We offer two tiers of warranty coverage based on product type:</p>
      <h3>Electronic Products — 1 Year Warranty</h3>
      <p>Products with electronic components (including digital thermometers, motorized tools, and electronic testing devices) are covered by a <strong>1-year limited warranty</strong> from the date of purchase.</p>
      <h3>Non-Electronic Products — 90 Day Warranty</h3>
      <p>All non-electronic products (including skimmer nets, brushes, racks, organizers, and manual tools) are covered by a <strong>90-day limited warranty</strong> from the date of purchase.</p>
      <h2>What This Warranty Covers</h2>
      <ul>
        <li>Manufacturing defects in materials</li>
        <li>Defects in workmanship</li>
        <li>Structural failure under normal use conditions</li>
        <li>Rust or corrosion on metal components (under normal use)</li>
      </ul>
      <h2>What This Warranty Does Not Cover</h2>
      <ul>
        <li>Damage caused by misuse, abuse, or negligence</li>
        <li>Normal wear and tear</li>
        <li>Damage from improper storage or maintenance</li>
        <li>Damage from chemical exposure beyond normal pool/spa use</li>
        <li>Modifications or repairs made by unauthorized parties</li>
        <li>Cosmetic damage that does not affect functionality</li>
        <li>Products purchased from unauthorized sellers</li>
      </ul>
      <h2>How to File a Warranty Claim</h2>
      <ol>
        <li>Contact support@poolhaus.com with your order number and a description of the defect</li>
        <li>Provide photos or videos showing the defect</li>
        <li>Our team will review your claim within 3-5 business days</li>
        <li>If approved, we will provide a replacement or issue a refund at our discretion</li>
        <li>You may be required to return the defective product</li>
      </ol>
      <h2>Warranty Remedies</h2>
      <p>At our discretion, we will either repair the defective product, replace it with the same or a comparable product, or issue a full refund of the purchase price.</p>
      <h2>Limitations</h2>
      <p>This warranty is non-transferable and applies only to the original purchaser. This warranty gives you specific legal rights, and you may also have other rights which vary from state to state.</p>
      <h2>Contact Us</h2>
      <LegalContact />
    </PolicyLayout>
  );
}
