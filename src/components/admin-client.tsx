"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { getSupabase } from "@/lib/supabase";

const ADMIN_EMAIL = process.env.NEXT_PUBLIC_ADMIN_EMAIL ?? "donoso420@icloud.com";

export default function AdminClient() {
  const supabase = useMemo(() => getSupabase(), []);

  const [email, setEmail] = useState(ADMIN_EMAIL);
  const [currentEmail, setCurrentEmail] = useState<string | null>(null);
  const [msg, setMsg] = useState("");

  const [show, setShow] = useState({
    id: "",
    title: "",
    genre: "",
    year: new Date().getFullYear(),
    description: "",
    cover: "",
  });

  const [episode, setEpisode] = useState({
    id: "",
    show_id: "",
    title: "",
    episode_number: 1,
    video_url: "",
    duration: "24m",
    is_embed: true,
  });

  useEffect(() => {
    async function loadUser() {
      if (!supabase) return;
      const { data } = await supabase.auth.getUser();
      setCurrentEmail(data.user?.email ?? null);
    }
    void loadUser();
  }, [supabase]);

  const isAdmin = currentEmail?.toLowerCase() === ADMIN_EMAIL.toLowerCase();

  async function signIn(e: FormEvent) {
    e.preventDefault();
    if (!supabase) return setMsg("Missing Supabase env vars.");

    const { error } = await supabase.auth.signInWithOtp({ email });
    setMsg(error ? error.message : "Magic link sent. Check your email.");
  }

  async function signOut() {
    if (!supabase) return;
    await supabase.auth.signOut();
    setCurrentEmail(null);
    setMsg("Signed out.");
  }

  async function addShow(e: FormEvent) {
    e.preventDefault();
    if (!supabase) return setMsg("Missing Supabase env vars.");
    const { error } = await supabase.from("shows").insert(show);
    setMsg(error ? error.message : "Show added.");
  }

  async function addEpisode(e: FormEvent) {
    e.preventDefault();
    if (!supabase) return setMsg("Missing Supabase env vars.");
    const { error } = await supabase.from("episodes").insert(episode);
    setMsg(error ? error.message : "Episode added.");
  }

  return (
    <div className="space-y-8">
      <section className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
        <h2 className="text-lg font-semibold">Admin Login</h2>
        <p className="mt-1 text-sm text-zinc-400">Only {ADMIN_EMAIL} can write content.</p>
        <form onSubmit={signIn} className="mt-4 flex gap-2">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
            className="w-full rounded-lg border border-fuchsia-500/30 bg-zinc-900/90 px-3 py-2 text-sm"
          />
          <button className="rounded-lg border border-fuchsia-500/40 bg-fuchsia-600/20 px-3 py-2 text-sm text-fuchsia-200">
            Send link
          </button>
        </form>

        {currentEmail && (
          <div className="mt-3 flex items-center justify-between rounded-lg border border-zinc-800 p-2 text-sm">
            <span>Signed in as: {currentEmail}</span>
            <button
              onClick={signOut}
              className="rounded-md border border-zinc-700 px-2 py-1 text-xs hover:bg-zinc-800"
            >
              Sign out
            </button>
          </div>
        )}
      </section>

      {isAdmin ? (
        <>
          <section className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
            <h2 className="text-lg font-semibold">Add Show</h2>
            <form onSubmit={addShow} className="mt-4 grid gap-2 sm:grid-cols-2">
              {Object.entries(show).map(([k, v]) => (
                <input
                  key={k}
                  value={String(v)}
                  onChange={(e) =>
                    setShow((s) => ({
                      ...s,
                      [k]: k === "year" ? Number(e.target.value) : e.target.value,
                    }))
                  }
                  placeholder={k}
                  className="rounded-lg border border-purple-500/30 bg-zinc-900/90 px-3 py-2 text-sm"
                  required
                />
              ))}
              <button className="sm:col-span-2 rounded-lg border border-fuchsia-500/40 bg-fuchsia-600/20 px-3 py-2 text-sm text-fuchsia-200">
                Create show
              </button>
            </form>
          </section>

          <section className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
            <h2 className="text-lg font-semibold">Add Episode</h2>
            <form onSubmit={addEpisode} className="mt-4 grid gap-2 sm:grid-cols-2">
              {Object.entries(episode).map(([k, v]) => (
                <input
                  key={k}
                  value={String(v)}
                  onChange={(e) =>
                    setEpisode((s) => ({
                      ...s,
                      [k]:
                        k === "episode_number"
                          ? Number(e.target.value)
                          : k === "is_embed"
                            ? e.target.value === "true"
                            : e.target.value,
                    }))
                  }
                  placeholder={k}
                  className="rounded-lg border border-purple-500/30 bg-zinc-900/90 px-3 py-2 text-sm"
                  required
                />
              ))}
              <button className="sm:col-span-2 rounded-lg border border-fuchsia-500/40 bg-fuchsia-600/20 px-3 py-2 text-sm text-fuchsia-200">
                Create episode
              </button>
            </form>
          </section>
        </>
      ) : (
        <section className="rounded-xl border border-zinc-800 bg-zinc-900 p-5 text-sm text-zinc-300">
          Sign in as <strong>{ADMIN_EMAIL}</strong> to manage content.
        </section>
      )}

      {msg && <p className="text-sm text-fuchsia-300">{msg}</p>}
    </div>
  );
}
