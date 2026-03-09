import { contacts } from "@/data/mvp-data";

export default function ContactsPage() {
  return (
    <div className="grid grid-2">
      <section className="card">
        <h1>Emergency</h1>
        {contacts.emergency.map((c) => (
          <p key={c.name}><strong>{c.name}:</strong> <a href={`tel:${c.phone}`}>{c.phone}</a></p>
        ))}
      </section>
      <section className="card">
        <h2>Team Contacts</h2>
        {contacts.team.map((c) => (
          <p key={c.name}><strong>{c.name}:</strong> <a href={`tel:${c.phone}`}>{c.phone}</a></p>
        ))}
      </section>
    </div>
  );
}
