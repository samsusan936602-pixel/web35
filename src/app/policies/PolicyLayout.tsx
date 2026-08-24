import Link from "next/link";
import type { ReactNode } from "react";

interface PolicyLayoutProps {
  title: string;
  lastUpdated: string;
  children: ReactNode;
}

export default function PolicyLayout({ title, lastUpdated, children }: PolicyLayoutProps) {
  return (
    <div className="min-h-screen" style={{ background: "var(--surface)" }}>
      <div className="text-white py-12" style={{ background: "var(--primary-dark)" }}>
        <div className="container-max px-4 md:px-6">
          <p className="text-sm text-white/50 mb-2">
            <Link href="/" className="hover:text-accent-light">Home</Link>
            {" / "}
            <span>Policies</span>
          </p>
          <h1 className="text-3xl md:text-5xl font-bold">{title}</h1>
          <p className="text-sm text-white/50 mt-2">Last Updated: {lastUpdated}</p>
        </div>
      </div>
      <div className="container-max px-4 md:px-6 py-12">
        <article className="max-w-3xl mx-auto policy-content">
          {children}
        </article>
      </div>
    </div>
  );
}
