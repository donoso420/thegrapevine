import Link from "next/link";
import { notFound } from "next/navigation";
import { getShowById } from "@/lib/catalog";

type Props = {
  params: Promise<{ showId: string }>;
};

export default async function ShowPage({ params }: Props) {
  const { showId } = await params;
  const show = await getShowById(showId);

  if (!show) return notFound();

  const firstEpisode = show.episodes[0];

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,#4a044e_0%,#09090b_45%,#000000_100%)] text-zinc-100">
      <div className="mx-auto max-w-6xl px-4 py-6">
        <Link href="/" className="text-sm text-zinc-400 hover:text-zinc-200">
          ← Back to catalog
        </Link>
      </div>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 pb-12 lg:grid-cols-[2fr_1fr]">
        <div>
          <h1 className="mb-2 text-3xl font-bold">{show.title}</h1>
          <p className="mb-4 text-sm text-zinc-400">
            {show.genre} • {show.year}
          </p>

          <div className="mb-6 overflow-hidden rounded-xl border border-zinc-800 bg-black">
            {firstEpisode?.isEmbed ? (
              <iframe
                src={firstEpisode.videoUrl}
                title={firstEpisode.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="aspect-video w-full"
              />
            ) : (
              <video controls className="aspect-video w-full" src={firstEpisode.videoUrl} />
            )}
          </div>

          <p className="text-zinc-300">{show.description}</p>
        </div>

        <aside className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
          <h2 className="mb-4 text-lg font-semibold">Episodes</h2>
          <ul className="space-y-2">
            {show.episodes.map((ep) => (
              <li key={ep.id} className="rounded-lg border border-zinc-800 p-3">
                <p className="text-sm text-zinc-300">Episode {ep.episodeNumber}</p>
                <p className="font-medium">{ep.title}</p>
                <p className="text-xs text-zinc-400">{ep.duration}</p>
              </li>
            ))}
          </ul>
        </aside>
      </section>
    </main>
  );
}
