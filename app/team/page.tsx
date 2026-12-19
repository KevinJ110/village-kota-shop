import type { Metadata } from "next";
import { cms } from "../../lib/cms";

export const metadata: Metadata = { title: "Our team" };

export default async function TeamPage() {
  const members = (await cms.getEntries("team")).filter((member) => member.data.status === "published");
  return <main className="page-shell"><header className="page-heading"><p className="eyebrow">The people behind the kotas</p><h1>Meet our team.</h1><p>Good food starts with good people. Get to know the crew behind Village Kotas & Chips.</p></header>{members.length ? <section className="team-grid">{members.map((member) => <article className="team-card" key={member.slug}>{member.data.image && <img src={member.data.image} alt={member.data.name} loading="lazy" />}<div className="team-card-copy"><h2>{member.data.name}</h2><p className="team-role">{member.data.role}</p><p>{member.data.bio}</p></div></article>)}</section> : <p className="empty-state">Team profiles are being updated.</p>}</main>;
}
