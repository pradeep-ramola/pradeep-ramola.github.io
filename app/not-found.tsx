import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="section wrap">
      <h1 className="not-found">This page doesn’t exist.</h1>
      <Link className="button" href="/">
        Go to the home page
      </Link>
    </section>
  );
}
