import type { Metadata } from "next";
import PolicyLayout from "../PolicyLayout";
import LegalContact from "../LegalContact";

export const metadata: Metadata = { title: "Prop 65 Warning", description: "California Proposition 65 warning for PoolHaus products." };

export default function Prop65Warning() {
  return (
    <PolicyLayout title="Proposition 65 Warning" lastUpdated="January 2025">
      <div style={{ border: "2px solid #C97B5A", padding: "1.5rem", borderRadius: "12px", marginBottom: "2rem", backgroundColor: "rgba(201,123,90,0.05)" }}>
        <p style={{ fontWeight: 700, color: "#C97B5A", fontSize: "1.1rem", marginBottom: "0.5rem" }}>WARNING: This product can expose you to chemicals known to the State of California to cause cancer and birth defects or other reproductive harm.</p>
        <p style={{ fontSize: "0.875rem", color: "#6B8A91" }}>For more information, visit www.P65Warnings.ca.gov</p>
      </div>
      <h2>What is Proposition 65?</h2>
      <p>Proposition 65 is a California law that requires businesses to provide warnings to California residents about significant exposures to chemicals that cause cancer, birth defects, or other reproductive harm.</p>
      <h2>Why Does PoolHaus Provide This Warning?</h2>
      <p>Some products sold by PoolHaus Co. may contain trace amounts of chemicals listed under Proposition 65, including but not limited to:</p>
      <ul>
        <li>Lead — may be present in metal components, fittings, or connectors</li>
        <li>Phthalates — may be present in plastic components, hoses, or vinyl materials</li>
        <li>Bisphenol A (BPA) — may be present in certain plastic materials</li>
        <li>Stainless steel components — may contain trace amounts of nickel</li>
      </ul>
      <h2>PoolHaus's Commitment to Safety</h2>
      <p>PoolHaus Co. is committed to providing safe, high-quality products. The Proposition 65 warning is provided out of an abundance of caution and does not necessarily mean that our products will cause harm.</p>
      <h2>For More Information</h2>
      <p>For more information about Proposition 65, please visit the California Office of Environmental Health Hazard Assessment (OEHHA) website at <a href="https://www.p65warnings.ca.gov" target="_blank" rel="noopener noreferrer">www.P65Warnings.ca.gov</a>.</p>
      <LegalContact />
    </PolicyLayout>
  );
}
