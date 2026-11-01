import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main">
      <h1>Page not found</h1>
      <p>The page you requested does not exist or may have moved.</p>
      <p>
        <Link href="/">Return to the home page</Link>
      </p>
    </main>
  );
}
