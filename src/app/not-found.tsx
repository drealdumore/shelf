import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grow">
      <div className="text-center mb-6">
        <h1 className="mb-3 font-heading text-4xl/[1.1] text-foreground md:text-5xl/[1.1]">
          404
        </h1>
        <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
          The page you're looking for does not exist or is no longer here.
        </p>
      </div>
      <div className="text-center">
        <Link
          className="inline-flex items-center justify-center gap-2 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 h-9 px-4 py-2 rounded-full"
          href="/"
        >
          Browse resources
        </Link>
      </div>
    </main>
  );
}