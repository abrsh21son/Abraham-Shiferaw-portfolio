import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="not-found-page">
      <span className="micro-label">404 / OUT OF FRAME</span>
      <h1>This page is invisible,<br />like the best engineering.</h1>
      <p>Nothing to see here. The useful things tend to happen quietly.</p>
      <Link className="button button-primary" href="/">Back to the beginning</Link>
      <span className="not-found-coordinate">40°41&apos;52.8&quot;N · 73°59&apos;02.4&quot;W</span>
    </section>
  )
}
