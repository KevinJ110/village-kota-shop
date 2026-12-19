import type { Metadata } from "next";
import Link from "next/link";
import { formatDate } from "v0-cms/react";
import { cms } from "../../lib/cms";

export const metadata: Metadata = { title: "Stories" };

export default async function BlogPage() {
  const posts = (await cms.getEntries("blog")).filter((post) => post.data.status === "published").sort((a, b) => (b.data.date ?? "").localeCompare(a.data.date ?? ""));
  return <main className="page-shell"><header className="page-heading"><p className="eyebrow">Notes from our table</p><h1>Stories & good things.</h1><p>Food, favourites, and a little of what makes a kota worth coming back for.</p></header>{posts.length ? <section className="article-grid">{posts.map((post) => <article className="article-card" key={post.slug}>{post.data.image && <img src={post.data.image} alt="" loading="lazy" />}<div className="article-card-content"><p className="article-date">{post.data.date ? formatDate(post.data.date) : ""}</p><h2>{post.title}</h2><p>{post.data.description}</p><Link className="inline-link" href={`/blog/${post.slug}`}>Read story <span aria-hidden="true">→</span></Link></div></article>)}</section> : <p className="empty-state">New stories are on their way.</p>}</main>;
}
