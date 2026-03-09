import Link from "next/link";

const links = [
  ["/", "Dashboard"],
  ["/schedule", "Schedule"],
  ["/priorities", "Priorities"],
  ["/contacts", "Contacts"],
  ["/team", "Team"]
] as const;

export function Nav() {
  return (
    <div className="nav">
      <div className="nav-inner">
        {links.map(([href, label]) => (
          <Link key={href} href={href} className="pill">{label}</Link>
        ))}
      </div>
    </div>
  );
}
