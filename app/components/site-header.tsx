import Link from "next/link";

const links = [
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "Our story" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Stories" },
  { href: "/team", label: "Our team" }
];

export function SiteHeader() {
  return (
    <>
      <div className="topline">Big flavour. Made the village way.</div>
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" href="/" aria-label="Village Kotas & Chips home">
            <img src="/images/icon-r.png" alt="" width="58" height="58" />
            <span className="brand-name"><strong>Village Kotas</strong><span>& Chips</span></span>
          </Link>
          <input className="nav-toggle" type="checkbox" id="nav-toggle" aria-label="Toggle navigation" />
          <label className="nav-button" htmlFor="nav-toggle"><span>Menu</span><span aria-hidden="true" className="menu-glyph" /></label>
          <nav className="main-nav" aria-label="Main navigation">
            {links.map((link) => <Link href={link.href} key={link.href}>{link.label}</Link>)}
            <Link className="nav-cta" href="/contact">Find us</Link>
          </nav>
        </div>
      </header>
    </>
  );
}
