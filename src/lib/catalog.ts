import { shows as localShows, type Show } from "@/lib/data";
import { getSupabase } from "@/lib/supabase";

type DbShow = {
  id: string;
  title: string;
  genre: string;
  year: number;
  description: string;
  cover: string;
};

type DbEpisode = {
  id: string;
  show_id: string;
  title: string;
  episode_number: number;
  video_url: string;
  duration: string;
  is_embed: boolean;
};

export async function getCatalog(): Promise<Show[]> {
  const supabase = getSupabase();
  if (!supabase) return localShows;

  const [{ data: showsData, error: showsError }, { data: episodesData, error: episodesError }] =
    await Promise.all([
      supabase.from("shows").select("*").order("created_at", { ascending: false }),
      supabase.from("episodes").select("*").order("episode_number", { ascending: true }),
    ]);

  if (showsError || episodesError || !showsData || !episodesData) {
    return localShows;
  }

  const episodesByShow = new Map<string, DbEpisode[]>();
  for (const ep of episodesData as DbEpisode[]) {
    const list = episodesByShow.get(ep.show_id) ?? [];
    list.push(ep);
    episodesByShow.set(ep.show_id, list);
  }

  return (showsData as DbShow[]).map((show) => ({
    id: show.id,
    title: show.title,
    genre: show.genre,
    year: show.year,
    description: show.description,
    cover: show.cover,
    episodes: (episodesByShow.get(show.id) ?? []).map((ep) => ({
      id: ep.id,
      title: ep.title,
      episodeNumber: ep.episode_number,
      videoUrl: ep.video_url,
      duration: ep.duration,
      isEmbed: ep.is_embed,
    })),
  }));
}

export async function getShowById(showId: string): Promise<Show | undefined> {
  const catalog = await getCatalog();
  return catalog.find((s) => s.id === showId);
}
