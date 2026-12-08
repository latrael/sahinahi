import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap">
      <div className="auth" style={{ textAlign: "center" }}>
        <h1>Nahi.</h1>
        <p>That page doesn&apos;t exist.</p>
        <Link href="/browse" className="btn btn-dark">
          Browse titles
        </Link>
      </div>
    </div>
  );
}
