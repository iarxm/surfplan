import { priorities } from "@/data/mvp-data";

export default function PrioritiesPage() {
  return (
    <div className="card">
      <h1>Daily Priorities</h1>
      <ol>{priorities.map((p) => <li key={p}>{p}</li>)}</ol>
    </div>
  );
}
