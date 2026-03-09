import { athletes } from "@/data/mvp-data";

export default function TeamPage() {
  return (
    <div className="grid">
      <h1>Team View</h1>
      {athletes.map((a) => (
        <section className="card" key={a.name}>
          <h3>{a.name}</h3>
          <p><strong>Next:</strong> {a.next}</p>
          <p><strong>Technical notes:</strong> {a.notes}</p>
          <p><strong>Focus today:</strong> {a.focus}</p>
        </section>
      ))}
    </div>
  );
}
