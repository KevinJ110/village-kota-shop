import Link from "next/link";
import { cms } from "../lib/cms";

export const metadata = { title: "Proper kota, proper flavour" };

export default async function HomePage() {
  const items = (await cms.getEntries("menu")).filter((item) => item.data.status === "published").sort((a, b) => a.data.order - b.data.order).slice(0, 3);

  return (
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <img className="hero-image" src="/images/scene.jpg" alt="Village Kotas team preparing a freshly made kota" />
        <div className="hero-content">
          <p className="eyebrow">Kotas & chips, made with heart</p>
          <h1 id="hero-title">Come hungry.<br /><span>Leave happy.</span></h1>
          <p className="hero-copy">Proper kota comfort, stacked with the good stuff. Find your new favourite and make lunch the best part of your day.</p>
          <div className="button-row"><Link className="button" href="/menu">Explore the menu <span aria-hidden="true">&nbsp;→</span></Link><Link className="text-link" href="/about">A little about us</Link></div>
        </div>
        <div className="home-note">Good food, good people</div>
      </section>
      <section className="home-intro page-shell">
        <div className="intro-grid">
          <div><p className="eyebrow">Made for your kind of hungry</p><h2>The kota you know.<br />The one you crave.</h2></div>
          <div className="intro-copy"><p>From a classic with all the essentials to a full-on feast, our menu is made for big appetites and good company. Choose your kota, make it yours, and don’t forget the chips.</p><Link className="inline-link" href="/menu">Find your favourite <span aria-hidden="true">→</span></Link></div>
        </div>
      </section>
      {items.length > 0 && <section className="menu-preview page-shell" aria-labelledby="featured-menu"><div className="section-head"><div><p>From our menu</p><h2 className="section-title" id="featured-menu">A few crowd favourites</h2></div><Link className="inline-link" href="/menu">See the full menu <span aria-hidden="true">→</span></Link></div><div className="item-grid">{items.map((item) => <article className="menu-card" key={item.slug}><div><h3>{item.data.name}</h3><p>{item.data.ingredients.join(" · ")}</p></div><div className="price">{item.data.price}</div></article>)}</div></section>}
      <section className="highlight-band"><div className="highlight-inner"><div><h2>Your next kota is calling.</h2><p>Take a look at the menu and pick your perfect stack.</p></div><Link className="button button-dark" href="/menu">See the full menu <span aria-hidden="true">&nbsp;→</span></Link></div></section>
    </main>
  );
}
