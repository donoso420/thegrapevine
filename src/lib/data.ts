export type Episode = {
  id: string;
  title: string;
  episodeNumber: number;
  videoUrl: string;
  duration: string;
  isEmbed: boolean;
};

export type Show = {
  id: string;
  title: string;
  genre: string;
  year: number;
  description: string;
  cover: string;
  episodes: Episode[];
};

export const shows: Show[] = [
  {
    id: "city-nights",
    title: "City Nights",
    genre: "Drama",
    year: 2025,
    description:
      "A rights-cleared indie drama series about friendships, hustle, and late-night decisions.",
    cover:
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1200&q=80&auto=format&fit=crop",
    episodes: [
      {
        id: "cn-ep-1",
        title: "Pilot",
        episodeNumber: 1,
        videoUrl: "https://www.youtube.com/embed/ScMzIvxBSi4",
        duration: "24m",
        isEmbed: true,
      },
      {
        id: "cn-ep-2",
        title: "Second Chances",
        episodeNumber: 2,
        videoUrl: "https://www.youtube.com/embed/ysz5S6PUM-U",
        duration: "26m",
        isEmbed: true,
      },
    ],
  },
  {
    id: "retro-files",
    title: "Retro Files",
    genre: "Documentary",
    year: 2024,
    description:
      "A collection of public-domain style mini docs and archival stories.",
    cover:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200&q=80&auto=format&fit=crop",
    episodes: [
      {
        id: "rf-ep-1",
        title: "Tape One",
        episodeNumber: 1,
        videoUrl: "https://www.youtube.com/embed/aqz-KE-bpKQ",
        duration: "19m",
        isEmbed: true,
      },
    ],
  },
];

export function findShow(id: string) {
  return shows.find((s) => s.id === id);
}

export const genres = Array.from(new Set(shows.map((s) => s.genre))).sort();
