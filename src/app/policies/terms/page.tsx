import type { Metadata } from "next";
import PolicyLayout from "../PolicyLayout";
import LegalContact from "../LegalContact";

export const metadata: Metadata = { title: "Terms of Service", description: "PoolHaus terms of service including arbitration, class action waiver, and Delaware governing law." };

export default function TermsOfService() {
  return (
    <PolicyLayout title="Terms of Service" lastUpdated="January 2025">
      <p>Welcome to PoolHaus Co. ("we," "us," or "our"). By accessing or using our website poolhaus.com (the "Service"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, please do not use our Service.</p>
      <h2>1. Use of the Service</h2>
      <p>You must be at least 18 years old to use our Service. By using the Service, you represent and warrant that you are at least 18 years old and have the legal capacity to enter into these Terms.</p>
      <h2>2. Account Registration</h2>
      <p>You may need to create an account to access certain features. You agree to provide accurate, current, and complete information during registration and to update such information to keep it accurate. You are responsible for maintaining the security of your account and password.</p>
      <h2>3. Products and Pricing</h2>
      <p>All products are subject to availability. We reserve the right to modify or discontinue any product at any time. Prices are displayed in U.S. dollars and are subject to change without notice. We strive for accuracy in pricing but reserve the right to correct errors.</p>
      <h2>4. Orders and Payment</h2>
      <p>When you place an order, you authorize us to charge your payment method for the total amount of the order, including shipping and applicable taxes. We reserve the right to refuse or cancel any order at our discretion.</p>
      <h2>5. Intellectual Property</h2>
      <p>All content on this website, including text, graphics, logos, and images, is the property of PoolHaus Co. or its licensors and is protected by copyright, trademark, and other intellectual property laws.</p>
      <h2>6. Limitation of Liability</h2>
      <p>To the maximum extent permitted by law, PoolHaus Co. and its affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, or goodwill, arising out of or related to your use of the Service.</p>
      <p>Our total liability for any claim arising out of or relating to these Terms or the Service shall not exceed the amount you have paid us through the Service in the preceding 12 months.</p>
      <h2>7. Indemnification</h2>
      <p>You agree to indemnify and hold harmless PoolHaus Co., its officers, directors, employees, and agents from any claims, damages, losses, or expenses (including reasonable attorneys' fees) arising out of your use of the Service or your violation of these Terms.</p>
      <h2>8. Dispute Resolution — Arbitration</h2>
      <p><strong>Binding Arbitration:</strong> Any dispute, claim, or controversy arising out of or relating to these Terms or the Service shall be resolved by binding arbitration administered by JAMS (Judicial Arbitration and Mediation Services) in accordance with its then-existing rules. The arbitration shall be conducted in Delaware. The arbitrator's decision shall be final and binding.</p>
      <p><strong>Class Action Waiver:</strong> You and PoolHaus Co. agree that each party may bring claims against the other only in an individual capacity and not as a plaintiff or class member in any purported class, consolidated, or representative action. The parties expressly waive any right to bring a class action.</p>
      <p><strong>Opt-Out:</strong> You may opt out of this arbitration agreement by sending written notice to support@poolhaus.com within 30 days of your first use of the Service.</p>
      <h2>9. Governing Law</h2>
      <p>These Terms shall be governed by and construed in accordance with the laws of the State of Delaware, without regard to its conflict of law provisions. Any disputes not subject to arbitration shall be resolved in the state or federal courts located in Delaware.</p>
      <h2>10. Returns and Refunds</h2>
      <p>For information about returns and refunds, please see our <a href="/policies/returns">Returns Policy</a> and <a href="/policies/refund">Refund Policy</a>.</p>
      <h2>11. Third-Party Links</h2>
      <p>The Service may contain links to third-party websites. We are not responsible for the content, privacy policies, or practices of third-party websites.</p>
      <h2>12. Termination</h2>
      <p>We reserve the right to suspend or terminate your access to the Service at any time, without notice, for any reason, including violation of these Terms.</p>
      <h2>13. Changes to Terms</h2>
      <p>We may update these Terms from time to time. The updated Terms will be posted on this page with the "Last Updated" date. Your continued use of the Service after changes are posted constitutes your acceptance of the revised Terms.</p>
      <h2>14. Contact Information</h2>
      <LegalContact />
    </PolicyLayout>
  );
}
