import Link from "next/link";
import { Brand } from "@/components/brand";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-row">
        <div>
          <Brand />
          <p className="footer-copy">Open-source developer intelligence. Built in public.</p>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          <Link href="/features">Features</Link>
          <Link href="/docs">Documentation</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/changelog">Changelog</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/security">Security</Link>
        </nav>
      </div>
    </footer>
  );
}
