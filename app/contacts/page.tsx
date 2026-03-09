import { contacts } from "@/data/mvp-data";

function ContactSection({ title, items }: { title: string; items: { name: string; phone: string; role: string }[] }) {
  return (
    <section className="card">
      <h2>{title}</h2>
      {items.map((c) => (
        <p key={c.name}>
          <strong>{c.name}</strong> ({c.role}) — <a href={`tel:${c.phone}`}>{c.phone}</a>
        </p>
      ))}
    </section>
  );
}

export default function ContactsPage() {
  return (
    <div className="grid grid-2">
      <ContactSection title="Emergency" items={contacts.emergency} />
      <ContactSection title="Team" items={contacts.team} />
      <ContactSection title="Logistics" items={contacts.logistics} />
    </div>
  );
}
