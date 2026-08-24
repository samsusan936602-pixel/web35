import type { Metadata } from "next";
import CartView from "./CartView";

export const metadata: Metadata = { title: "Shopping Cart", description: "Review your cart and proceed to checkout." };

export default function CartPage() { return <CartView />; }
