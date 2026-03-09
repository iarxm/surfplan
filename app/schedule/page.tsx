import { weekSchedule } from "@/data/mvp-data";

export default function SchedulePage() {
  return (
    <div className="card">
      <h1>Weekly + Daily Schedule</h1>
      {weekSchedule.map((d) => (
        <div key={d.date} style={{ marginBottom: ".8rem" }}>
          <span className={`badge ${d.type}`}>{d.type.toUpperCase()}</span>
          <p><strong>{d.date}</strong> — {d.label}</p>
          <p>{d.summary}</p>
        </div>
      ))}
    </div>
  );
}
