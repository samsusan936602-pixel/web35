import type { Metadata } from "next";
import CheckoutView from "./CheckoutView";

export const metadata: Metadata = { title: "Checkout", description: "Secure checkout at PoolHaus." };

export default function CheckoutPage() { return <CheckoutView />; }
