import type { Metadata } from "next";
import { cms } from "../../lib/cms";

export const metadata: Metadata = { title: "Gallery" };

export default async function GalleryPage() {
  const photos = (await cms.getEntries("gallery")).filter((photo) => photo.data.status === "published").sort((a, b) => a.data.order - b.data.order);
  return <main className="page-shell"><header className="page-heading"><p className="eyebrow">A taste of village life</p><h1>Good food, good people.</h1><p>Moments and faces from the Village Kotas & Chips community.</p></header><section className="gallery-grid" aria-label="Village Kotas photo gallery">{photos.map((photo) => <figure className="gallery-tile" key={photo.slug}><img src={photo.data.image} alt={photo.data.alt} loading="lazy" /><figcaption className="gallery-caption">{photo.data.caption}</figcaption></figure>)}</section></main>;
}
