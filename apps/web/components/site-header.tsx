import Link from "next/link";
import { Brand } from "@/components/brand";

export function SiteHeader() {
  return (
    <header className="site-header container">
      <Brand />
      <nav className="nav-links" aria-label="Main navigation">
        <Link href="/features">Features</Link>
        <Link href="/docs">Docs</Link>
        <Link href="/pricing">Pricing</Link>
        <Link href="/about">About</Link>
      </nav>
      <div className="nav-actions">
        <Link href="/sign-in">Sign in</Link>
        <Link className="button button-primary" href="/sign-up">
          Create account
        </Link>
      </div>
    </header>
  );
}
