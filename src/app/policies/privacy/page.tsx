import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import PolicyLayout from "../PolicyLayout";
import LegalContact from "../LegalContact";

export const metadata: Metadata = { title: "Privacy Policy", description: "PoolHaus privacy policy. How we collect, use, and protect your personal information. CCPA compliant." };

export default function PrivacyPolicy() {
  return (
    <PolicyLayout title="Privacy Policy" lastUpdated="January 2025">
      <p>PoolHaus Co. ("we," "us," or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website poolhaus.com (the "Service").</p>
      <h2>Information We Collect</h2>
      <h3>Personal Information</h3>
      <p>We may collect personal information that you voluntarily provide, including:</p>
      <ul>
        <li>Name, email address, phone number</li>
        <li>Shipping and billing address</li>
        <li>Payment information (processed securely through our payment gateway; we do not store full card numbers)</li>
        <li>Order history and preferences</li>
        <li>Communications you send to us</li>
      </ul>
      <h3>Automatically Collected Information</h3>
      <p>We automatically collect certain information when you visit our website:</p>
      <ul>
        <li>IP address, browser type, and device information</li>
        <li>Pages visited, time spent on pages, and referring URLs</li>
        <li>Cookie identifiers and tracking pixels</li>
      </ul>
      <h2>How We Use Your Information</h2>
      <ul>
        <li>To process and fulfill your orders</li>
        <li>To communicate with you about your orders and account</li>
        <li>To provide customer support</li>
        <li>To send promotional emails (with your consent)</li>
        <li>To improve our website and products</li>
        <li>To detect and prevent fraud</li>
        <li>To comply with legal obligations</li>
      </ul>
      <h2>Sharing Your Information</h2>
      <p>We do not sell your personal information. We may share your information with:</p>
      <ul>
        <li>Service providers (payment processors, shipping carriers, email providers)</li>
        <li>Legal authorities when required by law</li>
        <li>Business partners with your consent</li>
      </ul>
      <h2 id="do-not-sell">Your California Privacy Rights (CCPA)</h2>
      <p>Under the California Consumer Privacy Act (CCPA), California residents have the following rights:</p>
      <ul>
        <li><strong>Right to Know:</strong> You may request the categories and specific pieces of personal information we collect about you</li>
        <li><strong>Right to Delete:</strong> You may request deletion of your personal information</li>
        <li><strong>Right to Opt-Out:</strong> You may opt-out of the sale of your personal information. We do not sell your personal information, but you may exercise this right by contacting us at support@poolhaus.com</li>
        <li><strong>Right to Non-Discrimination:</strong> We will not discriminate against you for exercising your privacy rights</li>
      </ul>
      <p>To exercise any of these rights, please contact us at {siteConfig.email} or write to us at {siteConfig.address.line1}, {siteConfig.address.line2}. We will verify your identity before processing your request.</p>
      <h2>Do Not Sell My Personal Information</h2>
      <p>As stated above, we do not sell your personal information to third parties. You may submit a "Do Not Sell My Info" request by contacting us at support@poolhaus.com. We will process your request within 15 business days.</p>
      <h2>Cookies and Tracking Technologies</h2>
      <p>We use cookies and similar technologies to enhance your browsing experience. See our <a href="/policies/cookie">Cookie Policy</a> for detailed information about the cookies we use.</p>
      <h2>Data Security</h2>
      <p>We implement reasonable technical and organizational measures to protect your personal information. We use SSL encryption for all data transfers and PCI-compliant payment processing.</p>
      <h2>Children's Privacy</h2>
      <p>Our website is not intended for children under 13. We do not knowingly collect personal information from children under 13.</p>
      <h2>Changes to This Policy</h2>
      <p>We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the updated policy on this page and updating the "Last Updated" date.</p>
      <h2>Contact Us</h2>
      <LegalContact />
    </PolicyLayout>
  );
}
