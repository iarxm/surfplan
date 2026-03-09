import { athletes } from "@/data/mvp-data";

export default function TeamPage() {
  return (
    <div className="grid">
      <h1>Team View</h1>
      {athletes.map((a) => (
        <section className="card" key={a.name}>
          <h3>{a.name}</h3>
          <p><strong>Next:</strong> {a.next}</p>
          <p><strong>Notes:</strong> {a.notes}</p>
        </section>
      ))}
    </div>
  );
}
