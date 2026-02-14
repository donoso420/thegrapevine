import Link from "next/link";
import { getCatalog } from "@/lib/catalog";

type Props = {
  searchParams: Promise<{ q?: string; genre?: string }>;
};

export default async function Home({ searchParams }: Props) {
  const params = await searchParams;
  const query = (params.q ?? "").trim().toLowerCase();
  const selectedGenre = params.genre ?? "All";

  const shows = await getCatalog();
  const genres = Array.from(new Set(shows.map((s) => s.genre))).sort();

  const filtered = shows.filter((show) => {
    const matchesGenre = selectedGenre === "All" || show.genre === selectedGenre;
    const matchesQuery =
      query.length === 0 ||
      show.title.toLowerCase().includes(query) ||
      show.description.toLowerCase().includes(query);
    return matchesGenre && matchesQuery;
  });

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,#3b0764_0%,#09090b_45%,#000000_100%)] text-zinc-100">
      <header className="border-b border-zinc-800 bg-zinc-900/70">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <h1 className="text-2xl font-bold tracking-tight">TheGrapevine.com</h1>
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-fuchsia-500/20 px-3 py-1 text-xs text-fuchsia-300 ring-1 ring-fuchsia-400/30">
              Legal demo catalog
            </span>
            <Link
              href="/admin"
              className="rounded-full border border-fuchsia-500/40 bg-purple-950/30 px-3 py-1 text-xs text-fuchsia-200 hover:bg-fuchsia-900/40"
            >
              Admin
            </Link>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-8">
        <h2 className="mb-2 text-xl font-semibold">Latest Episodes</h2>
        <p className="mb-6 text-sm text-zinc-400">
          Streaming-style layout with rights-cleared/sample embeds only.
        </p>

        <form className="mb-6 grid gap-3 sm:grid-cols-[2fr_1fr]">
          <input
            name="q"
            defaultValue={params.q ?? ""}
            placeholder="Search shows..."
            className="rounded-lg border border-fuchsia-500/30 bg-zinc-900/90 px-3 py-2 text-sm outline-none ring-fuchsia-500/70 placeholder:text-zinc-500 focus:ring"
          />
          <select
            name="genre"
            defaultValue={selectedGenre}
            className="rounded-lg border border-purple-500/30 bg-zinc-900/90 px-3 py-2 text-sm outline-none ring-purple-500/70 focus:ring"
          >
            <option>All</option>
            {genres.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
          <div className="sm:col-span-2">
            <button
              type="submit"
              className="rounded-full border border-fuchsia-500/40 bg-fuchsia-600/20 px-4 py-2 text-sm text-fuchsia-200 hover:bg-fuchsia-600/30"
            >
              Filter
            </button>
          </div>
        </form>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((show) => (
            <Link
              key={show.id}
              href={`/shows/${show.id}`}
              className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 transition hover:border-zinc-700 hover:bg-zinc-800/70"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={show.cover}
                alt={show.title}
                className="h-40 w-full object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold">{show.title}</h3>
                <p className="mt-1 text-xs text-zinc-400">
                  {show.genre} • {show.year} • {show.episodes.length} episodes
                </p>
                <p className="mt-3 line-clamp-2 text-sm text-zinc-300">
                  {show.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-8 text-sm text-zinc-400">No shows found for that search/filter.</p>
        )}
      </section>
    </main>
  );
}
