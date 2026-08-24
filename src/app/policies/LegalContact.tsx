import { siteConfig } from "@/config/site";

export default function LegalContact() {
  return (
    <p>
      {siteConfig.name} Co.<br />
      {siteConfig.address.line1}<br />
      {siteConfig.address.line2}<br />
      Email: {siteConfig.email}
    </p>
  );
}
