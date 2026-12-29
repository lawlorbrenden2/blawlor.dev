import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <section className="py-12">
      <p className="eyebrow mb-5">404 / Not found</p>
      <h1 className="text-4xl font-bold tracking-tight">Nothing to explore here. Yet.</h1>
      <p className="prose-copy mt-5">That page or experiment doesn’t exist. Head back to the hub to find something to try.</p>
      <Link to="/" className="button mt-8">Back to the hub <span aria-hidden="true">→</span></Link>
    </section>
  )
}