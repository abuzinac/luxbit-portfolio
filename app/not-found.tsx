import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#111111] px-6 text-center">
      <h1 className="text-2xl font-semibold text-zinc-100">Page not found</h1>
      <p className="mt-2 text-zinc-400">Stranica nije pronađena / That route does not exist.</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm">
        <Link href="/en" className="text-cyan-300 transition-colors hover:text-cyan-200">
          English home
        </Link>
        <span className="text-zinc-600">·</span>
        <Link href="/hr" className="text-cyan-300 transition-colors hover:text-cyan-200">
          Hrvatska početna
        </Link>
      </div>
    </main>
  );
}
