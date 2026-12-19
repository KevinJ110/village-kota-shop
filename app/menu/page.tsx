import type { Metadata } from "next";
import { cms } from "../../lib/cms";

export const metadata: Metadata = { title: "Menu", description: "Explore kotas, large meals, extras and drinks at Village Kotas & Chips." };
const categories = ["Kotas", "Large meals", "Extras", "Drinks"] as const;

export default async function MenuPage() {
  const entries = (await cms.getEntries("menu")).filter((item) => item.data.status === "published").sort((a, b) => a.data.order - b.data.order);
  return <main className="page-shell"><header className="page-heading"><p className="eyebrow">Made fresh, made your way</p><h1>Our menu</h1><p>Pick your kota, add a little extra, and find something cold to go with it.</p></header>{categories.map((category) => { const items = entries.filter((item) => item.data.category === category); if (!items.length) return null; return <section className="menu-section" key={category}><h2>{category}</h2><div className="menu-list">{items.map((item) => <article className="menu-row" key={item.slug}><div className="menu-row-top"><h3>{item.data.name}</h3><span className="price">{item.data.price}</span></div>{item.data.ingredients.length > 0 && <p className="ingredient-list">{item.data.ingredients.join(" · ")}</p>}</article>)}</div></section>; })}<p className="page-heading">Prices and menu items may change. Please contact us to confirm current availability.</p></main>;
}
