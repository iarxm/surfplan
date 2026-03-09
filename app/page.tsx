import Link from "next/link";
import { weekSchedule, prioritiesByDay } from "@/data/mvp-data";

export default function HomePage() {
  const today = weekSchedule[0];
  const priorities = prioritiesByDay[today.date as keyof typeof prioritiesByDay] ?? [];

  return (
    <div className="grid">
      <section className="card">
        <h1>SurfPlan Dashboard</h1>
        <p><strong>Today:</strong> {today.label} ({today.date})</p>
        <p><strong>Next up:</strong> {today.blocks[0]?.time} — {today.blocks[0]?.title}</p>
        <p><strong>Summary:</strong> {today.summary}</p>
        <p style={{ marginTop: ".75rem" }}>
          <Link className="pill" href="/schedule">Open full schedule</Link>
        </p>
      </section>

      <section className="card">
        <h2>Top priorities</h2>
        <ul>{priorities.map((p) => <li key={p}>{p}</li>)}</ul>
      </section>
    </div>
  );
}
