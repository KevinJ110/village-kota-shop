import type { Metadata } from "next";
import { cms } from "../../lib/cms";

export const metadata: Metadata = { title: "Contact & location" };

export default async function ContactPage() {
  const contact = await cms.getEntry("pages", "contact");
  if (!contact) return <main className="page-shell"><h1>Contact us</h1><p>Contact details are being updated. Please check back soon.</p></main>;
  const hours = (contact.data.openingHours ?? "").split("\n").filter(Boolean);
  return <main className="page-shell"><header className="page-heading"><p className="eyebrow">Contact & location</p><h1>{contact.data.title}</h1><p>{contact.data.eyebrow}</p></header><section className="contact-grid"><div className="contact-panel"><h2>Find Village Kotas</h2><div className="contact-item"><strong>Address</strong><p>{contact.data.address}</p></div>{contact.data.phone && <div className="contact-item"><strong>Call us</strong><a href={`tel:${contact.data.phone.replace(/[^+\d]/g, "")}`}>{contact.data.phone}</a></div>}{contact.data.email && <div className="contact-item"><strong>Email</strong><a href={`mailto:${contact.data.email}`}>{contact.data.email}</a></div>}</div><div className="contact-panel"><h2>Opening hours</h2>{hours.length ? <table className="hours"><tbody>{hours.map((line) => { const [day, ...time] = line.split("|"); return <tr key={line}><td>{day}</td><td>{time.join("|")}</td></tr>; })}</tbody></table> : <p className="prose">Please contact us to confirm today&apos;s hours.</p>}<p style={{ marginTop: 22 }}><a className="button button-dark" href={`https://maps.google.com/?q=${encodeURIComponent(contact.data.address ?? "Tshivhilwi, Thohoyandou, South Africa")}`} target="_blank" rel="noreferrer">Get directions <span aria-hidden="true">&nbsp;↗</span></a></p></div></section></main>;
}
