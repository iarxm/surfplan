import { prioritiesByDay } from "@/data/mvp-data";

export default function PrioritiesPage() {
  return (
    <div className="grid">
      <section className="card">
        <h1>Daily Priorities</h1>
        {Object.entries(prioritiesByDay).map(([date, priorities]) => (
          <div key={date} style={{ marginBottom: "1rem" }}>
            <p><strong>{date}</strong></p>
            <ol>
              {priorities.map((p) => <li key={p}>{p}</li>)}
            </ol>
          </div>
        ))}
      </section>
    </div>
  );
}
