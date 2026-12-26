/* eslint-disable react-hooks/refs */
"use client";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
} from "react";
import {
  useQueryStates,
  parseAsArrayOf,
  parseAsString,
  parseAsBoolean,
} from "nuqs";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Player } from "./player";
import { Transport, fmt } from "./transport";

const videoId = (s: string) =>
  s
    .trim()
    .match(
      /(?:youtu\.be\/|v=|shorts\/|live\/|embed\/|^)([\w-]{11})(?:[?&#]|$)/,
    )?.[1];

export default function Wall() {
  const [q, setQ] = useQueryStates({
    v: parseAsArrayOf(parseAsString).withDefault([]),
    sync: parseAsBoolean.withDefault(true),
    spot: parseAsString,
  });
  const videos = q.v.map((x) => {
    const [id, s] = x.split("@");
    return { id, start: Number(s) || 0 };
  });
  const latest = useRef(videos);
  latest.current = videos;
  const players = useRef(new Map<string, YT.Player>());
  const clock = useRef({ playing: false, base: 0, since: 0 });
  const report = useRef<(t: number, length: number) => void>(() => {});
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState<Record<string, boolean>>({});
  const [url, setUrl] = useState("");

  const pos = () => {
    const c = clock.current;
    // eslint-disable-next-line react-hooks/purity
    return c.base + (c.playing ? (performance.now() - c.since) / 1000 : 0);
  };

  function tick(force: boolean) {
    const t = pos();
    let length = 0;
    for (const { id, start } of latest.current) {
      const p = players.current.get(id);
      if (!p) continue;
      const duration = p.getDuration(),
        target = start + t,
        state = p.getPlayerState();
      if (duration) length = Math.max(length, duration - start);
      if (duration && target >= duration) {
        if (state === 1) p.pauseVideo();
        continue;
      }
      if (state === 3 && !force) continue;
      if (
        force ||
        (clock.current.playing && Math.abs(p.getCurrentTime() - target) > 0.35)
      )
        p.seekTo(target, true);
      if (clock.current.playing) {
        if (state !== 1) p.playVideo();
      } else if (force || state === 1) p.pauseVideo();
    }
    report.current(t, length);
  }
  useEffect(() => {
    if (!q.sync) return;
    const timer = setInterval(() => tick(false), 500);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q.sync]);

  function run(play: boolean, at = pos()) {
    clock.current = { playing: play, base: at, since: performance.now() };
    setPlaying(play);
    tick(true);
  }
  function toggleSync() {
    clock.current = { playing: false, base: 0, since: 0 };
    setPlaying(false);
    if (!q.sync) tick(true);
    setQ({ sync: !q.sync });
  }
  function add(e: FormEvent) {
    e.preventDefault();
    const id = videoId(url);
    if (!id || videos.length >= 5 || videos.some((v) => v.id === id)) return;
    setMuted((m) => ({ ...m, [id]: videos.length > 0 }));
    setQ({ v: [...q.v, `${id}@0`] });
    setUrl("");
  }
  const spot = videos.some((v) => v.id === q.spot) ? q.spot : null;

  return (
    <main className="flex h-dvh flex-col bg-background text-foreground">
      <div
        style={{ "--rest": Math.max(videos.length - 1, 1) } as CSSProperties}
        className={`grid min-h-0 flex-1 gap-1 overflow-auto p-1 ${
          spot
            ? "auto-rows-[minmax(230px,1fr)] grid-cols-[repeat(var(--rest),minmax(220px,1fr))] grid-rows-[minmax(300px,3fr)]"
            : "auto-rows-[minmax(230px,1fr)] grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))]"
        }`}
      >
        {!videos.length && (
          <p className="place-self-center text-muted-foreground">
            Add a video below
          </p>
        )}
        {videos.map((v, i) => {
          const isMuted = muted[v.id] ?? i > 0;
          const actions: [string, () => void][] = [
            [
              spot === v.id ? "Remove spotlight" : "Activate spotlight",
              () => setQ({ spot: spot === v.id ? null : v.id }),
            ],
            [
              "Current position as start",
              () => {
                const t = players.current.get(v.id)?.getCurrentTime();
                if (t != null)
                  setQ({
                    v: q.v.map((x, j) =>
                      j === i ? `${v.id}@${t.toFixed(1)}` : x,
                    ),
                  });
              },
            ],
            [
              isMuted ? "Unmute" : "Mute",
              () => {
                const p = players.current.get(v.id);
                if (isMuted) p?.unMute();
                else p?.mute();
                setMuted((m) => ({ ...m, [v.id]: !isMuted }));
              },
            ],
            ["Remove", () => setQ({ v: q.v.filter((_, j) => j !== i) })],
          ];
          return (
            <section
              key={v.id}
              className={`flex min-w-0 flex-col overflow-hidden rounded-md border bg-card ${v.id === spot ? "order-first col-span-full" : ""}`}
            >
              <ContextMenu>
                <ContextMenuTrigger className="flex items-center justify-between px-2 text-sm">
                  <span>
                    Video #{i + 1}, Start {fmt(v.start)}
                  </span>
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      aria-label="Videomenü"
                      className={buttonVariants({
                        variant: "ghost",
                        size: "sm",
                      })}
                    >
                      ⋮
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-60">
                      {actions.map(([name, fn]) => (
                        <DropdownMenuItem key={name} onClick={fn}>
                          {name}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </ContextMenuTrigger>
                <ContextMenuContent className="w-60">
                  {actions.map(([name, fn]) => (
                    <ContextMenuItem key={name} onClick={fn}>
                      {name}
                    </ContextMenuItem>
                  ))}
                </ContextMenuContent>
              </ContextMenu>
              <Player
                id={v.id}
                start={v.start}
                muted={isMuted}
                players={players}
              />
            </section>
          );
        })}
      </div>
      <footer className="flex flex-wrap items-center gap-3 border-t bg-card p-2">
        <Transport
          sync={q.sync}
          playing={playing}
          report={report}
          onSync={toggleSync}
          onPlay={() => run(!playing)}
          onSeek={(t) => run(playing, t)}
        />
        <form onSubmit={add} className="flex gap-2">
          <Input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="YouTube-URL"
            aria-label="YouTube-URL"
          />
          <Button type="submit" disabled={videos.length >= 5}>
            Add video
          </Button>
        </form>
      </footer>
    </main>
  );
}
