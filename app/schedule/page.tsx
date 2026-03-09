import { weekSchedule } from "@/data/mvp-data";

export default function SchedulePage() {
  return (
    <div className="grid">
      <section className="card">
        <h1>Weekly View</h1>
        {weekSchedule.map((d) => (
          <div key={d.date} style={{ marginBottom: "1rem" }}>
            <span className={`badge ${d.type}`}>{d.type.toUpperCase()}</span>
            <p><strong>{d.date}</strong> — {d.label}</p>
            <p>{d.summary}</p>
          </div>
        ))}
      </section>

      <section className="card">
        <h2>Today Timeline</h2>
        <ul>
          {weekSchedule[0].blocks.map((b) => (
            <li key={`${b.time}-${b.title}`}>
              <strong>{b.time}</strong> — {b.title} <em>({b.owner})</em>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
