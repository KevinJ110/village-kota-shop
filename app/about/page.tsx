import type { Metadata } from "next";
import { Content } from "v0-cms/react";
import { cms } from "../../lib/cms";

export const metadata: Metadata = { title: "Our story" };

export default async function AboutPage() {
  const story = await cms.getEntry("pages", "our-story");
  if (!story) return <main className="page-shell"><h1>Our story</h1><p>Our story is being updated. Please visit us again soon.</p></main>;
  return <main className="page-shell"><header className="page-heading"><p className="eyebrow">{story.data.eyebrow}</p><h1>{story.data.title}</h1></header><section className="story-grid">{story.data.image && <img className="story-photo" src={story.data.image} alt="Village Kotas team preparing food" />}<div className="story-copy prose"><Content markdown={story.body} /></div></section></main>;
}
