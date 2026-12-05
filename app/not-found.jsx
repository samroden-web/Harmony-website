import Link from 'next/link';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap prose-block">
        <h1>Page not found</h1>
        <p>
          This page may have moved when we updated our website. Try <Link href="/our-homes">our homes</Link>,{' '}
          <Link href="/referrals">referrals</Link> or the <Link href="/">home page</Link>.
        </p>
      </div>
    </section>
  );
}
