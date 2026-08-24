import type { Metadata } from "next";
import PolicyLayout from "../PolicyLayout";
import LegalContact from "../LegalContact";

export const metadata: Metadata = { title: "Accessibility Statement", description: "PoolHaus accessibility statement. We are committed to WCAG 2.1 AA compliance." };

export default function AccessibilityStatement() {
  return (
    <PolicyLayout title="Accessibility Statement" lastUpdated="January 2025">
      <p>PoolHaus Co. is committed to ensuring digital accessibility for people with disabilities. We are continually improving the user experience for everyone and applying the relevant accessibility standards.</p>
      <h2>Conformance Status</h2>
      <p>We aim to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA. These guidelines explain how to make web content more accessible to people with a wide range of disabilities.</p>
      <h2>Measures We Take</h2>
      <ul>
        <li>Include accessibility as part of our design and development process</li>
        <li>Provide text alternatives for non-text content</li>
        <li>Ensure sufficient color contrast ratios</li>
        <li>Make all functionality available from a keyboard</li>
        <li>Provide clear navigation and consistent page structure</li>
        <li>Ensure forms are accessible and properly labeled</li>
        <li>Test with screen readers and other assistive technologies</li>
      </ul>
      <h2>Compatibility</h2>
      <p>Our website is designed to be compatible with: NVDA, JAWS, VoiceOver, TalkBack screen readers, and Chrome, Firefox, Safari, Edge browsers (latest versions).</p>
      <h2>Known Limitations</h2>
      <p>Some third-party content may not have complete alt text. We are actively working to address these issues.</p>
      <h2>Feedback</h2>
      <p>We welcome your feedback on the accessibility of our website. If you encounter any accessibility barriers, please email support@poolhaus.com. We aim to respond within 3 business days.</p>
      <h2>Contact Us</h2>
      <LegalContact />
    </PolicyLayout>
  );
}
