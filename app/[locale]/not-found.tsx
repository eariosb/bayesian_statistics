import Link from 'next/link'

export default function LocaleNotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-md px-md text-center">
      <h1 className="text-6xl font-bold text-text">404</h1>
      <p className="text-lg text-text-secondary">Page not found</p>
      <Link
        href="/en"
        className="rounded-md bg-accent px-lg py-sm text-sm font-medium text-white transition-colors hover:bg-accent-hover"
      >
        Go home
      </Link>
    </div>
  )
}
