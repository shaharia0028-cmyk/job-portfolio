import Link from "next/link";
export const metadata = { title: "Page not found | Al Shaharia" };
export default function NotFound() {
  return (
    <main className="wrap" style={{ padding: "120px 20px", textAlign: "center" }}>
      <h1>Page not found</h1>
      <p className="sub">That page does not exist. Head back to the portfolio.</p>
      <Link className="btn" href="/">Go home</Link>
    </main>
  );
}
