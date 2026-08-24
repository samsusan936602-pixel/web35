import type { Metadata } from "next";
import PolicyLayout from "../PolicyLayout";
import LegalContact from "../LegalContact";

export const metadata: Metadata = { title: "Cookie Policy", description: "PoolHaus cookie policy. Information about how we use cookies and tracking technologies." };

export default function CookiePolicy() {
  return (
    <PolicyLayout title="Cookie Policy" lastUpdated="January 2025">
      <p>PoolHaus Co. uses cookies and similar tracking technologies on our website poolhaus.com. This Cookie Policy explains what cookies are, how we use them, and your choices regarding their use.</p>
      <h2>What Are Cookies?</h2>
      <p>Cookies are small text files stored on your device when you visit a website. They allow the website to remember your actions and preferences over a period of time.</p>
      <h2>Types of Cookies We Use</h2>
      <h3>Essential Cookies</h3>
      <p>These cookies are necessary for the website to function properly. They enable core functionality such as security, network management, and accessibility.</p>
      <h3>Preference Cookies</h3>
      <p>These cookies remember your preferences, such as language settings or items in your shopping cart.</p>
      <h3>Analytics Cookies</h3>
      <p>These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously.</p>
      <h3>Marketing Cookies</h3>
      <p>These cookies are used to deliver advertisements more relevant to you and your interests.</p>
      <h2>Third-Party Cookies</h2>
      <p>We use the following third-party services that may set cookies: payment processors, analytics providers, and shipping carriers.</p>
      <h2>Managing Cookies</h2>
      <p>You can control and manage cookies through your browser settings, our cookie banner ("Got it" button), or by opting out at aboutads.info.</p>
      <h2>Impact of Disabling Cookies</h2>
      <p>If you disable cookies, some features of our website may not function properly. Essential cookies cannot be disabled.</p>
      <h2>Contact Us</h2>
      <LegalContact />
    </PolicyLayout>
  );
}
