import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="bg-ivory px-5 py-24 text-center sm:px-6">
      <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-muted">
        Page not found
      </p>
      <h1 className="mt-4 font-serif text-[1.65rem] leading-tight tracking-[-0.01em] text-ink">
        We couldn’t find that page
      </h1>
      <p className="mx-auto mt-4 max-w-md text-[14px] leading-[1.8] text-muted">
        The page you’re looking for doesn’t exist. Explore our collection of flowers and gifts
        instead.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center justify-center bg-forest px-7 py-3.5 text-[12px] font-medium tracking-[0.14em] text-[#F8F5EF] uppercase transition-colors duration-300 hover:bg-[#1c3228]"
      >
        Return home
      </Link>
    </section>
  )
}

export default NotFoundPage
