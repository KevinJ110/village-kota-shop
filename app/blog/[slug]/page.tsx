import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Content, formatDate } from "v0-cms/react";
import { cms } from "../../../lib/cms";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const posts = await cms.getEntries("blog");
  return posts.filter((post) => post.data.status === "published").map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await cms.getEntry("blog", slug);
  return post && post.data.status === "published" ? { title: post.title, description: post.data.description } : {};
}

export default async function StoryPage({ params }: Props) {
  const { slug } = await params;
  const post = await cms.getEntry("blog", slug);
  if (!post || post.data.status !== "published") notFound();
  return <main className="page-shell"><article className="article-detail"><p className="eyebrow">{post.data.date ? formatDate(post.data.date) : ""}{post.data.author ? ` · ${post.data.author}` : ""}</p><h1 className="section-title">{post.title}</h1>{post.data.image && <img src={post.data.image} alt="" />}<div className="prose"><Content markdown={post.body} /></div><p><Link className="inline-link" href="/blog">← Back to all stories</Link></p></article></main>;
}
