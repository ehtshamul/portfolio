import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#060607] px-5 text-white">
      <div aria-hidden="true" className="absolute left-1/3 top-1/3 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(160,96,47,0.18),transparent_65%)] blur-2xl" />
      <div aria-hidden="true" className="absolute bottom-1/3 right-1/3 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(227,32,79,0.14),transparent_65%)] blur-2xl" />
      <div className="relative text-center">
        <p className="font-mono text-sm uppercase tracking-[0.3em] text-primary-soft">404 · Off the shelf</p>
        <h1 className="mt-5 font-[family-name:var(--font-name)] text-6xl font-bold tracking-tight sm:text-8xl">
          Page not <span className="text-gradient-brand">found</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
          This record is not in the catalogue. It may have been moved, renamed or never accessioned.
        </p>
        <Link href="/" className="btn btn-primary mt-8">
          Back to the catalogue
        </Link>
      </div>
    </main>
  );
}
