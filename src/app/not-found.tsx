import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-4 text-center">
      <div className="rounded-full bg-muted px-3 py-1 text-sm font-medium text-muted-foreground mb-4 border">
        404 Error
      </div>
      
      <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl mb-3">
        Page Not Found
      </h1>
      
      <p className="max-w-md text-muted-foreground mb-8 text-base sm:text-lg">
        Sorry, we couldn&apos;t find the resource you&apos;re looking for. It might have been moved or deleted.
      </p>
      
      <div className="flex items-center gap-4">
        <Link
          href="/"
          className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          Return Home
        </Link>
      </div>
    </div>
  )
}