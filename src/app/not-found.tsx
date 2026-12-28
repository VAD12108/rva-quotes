import Link from "next/link";

export default function NotFound() {
  return (
    <main className="legal" id="content">
      <div className="wrap card">
        <h1>Page not found</h1>
        <p>
          <Link href="/">Return home</Link>
        </p>
      </div>
    </main>
  );
}
