import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Link className="footer-brand" href="/">Village Kotas <span>& Chips</span></Link>
        <p>Good food, good people.</p>
        <nav className="footer-links" aria-label="Footer navigation">
          <Link href="/menu">Menu</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/gallery">Gallery</Link>
        </nav>
        <small>© {new Date().getFullYear()} Village Kotas & Chips</small>
      </div>
    </footer>
  );
}
