import type { Metadata } from "next";
import RegisterForm from "./RegisterForm";

export const metadata: Metadata = { title: "Create Account", description: "Create a PoolHaus account for faster checkout and order tracking." };

export default function RegisterPage() { return <RegisterForm />; }
