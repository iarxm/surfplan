import "./globals.css";
import { Nav } from "@/components/Nav";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main className="container">{children}</main>
        <a className="emergency" href="/contacts">Emergency</a>
      </body>
    </html>
  );
}
