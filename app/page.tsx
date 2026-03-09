import { weekSchedule, priorities } from "@/data/mvp-data";

export default function HomePage() {
  const today = weekSchedule[0];
  return (
    <div className="grid">
      <section className="card">
        <h1>SurfPlan Dashboard</h1>
        <p><strong>Today:</strong> {today.label}</p>
        <p><strong>Next:</strong> {today.summary}</p>
      </section>
      <section className="card">
        <h2>Top priorities</h2>
        <ul>{priorities.map((p) => <li key={p}>{p}</li>)}</ul>
      </section>
    </div>
  );
}
