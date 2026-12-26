/// <reference types="youtube" />
"use client";
import { useEffect, useRef, type RefObject } from "react";

export type Players = RefObject<Map<string, YT.Player>>;
let api: Promise<typeof YT> | undefined;
const loadApi = () =>
  (api ||= new Promise<typeof YT>((resolve) => {
    (
      window as Window & { onYouTubeIframeAPIReady?: () => void }
    ).onYouTubeIframeAPIReady = () => resolve(YT);
    document.head.append(
      Object.assign(document.createElement("script"), {
        src: "https://www.youtube.com/iframe_api",
      }),
    );
  }));

export function Player({
  id,
  start,
  muted,
  players,
}: {
  id: string;
  start: number;
  muted: boolean;
  players: Players;
}) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let player: YT.Player | undefined,
      dead = false;
    loadApi().then((yt) => {
      if (dead || !host.current) return;
      const el = host.current.appendChild(document.createElement("div"));
      player = new yt.Player(el, {
        videoId: id,
        width: "100%",
        height: "100%",
        playerVars: { start: Math.floor(start), playsinline: 1, rel: 0 },
        events: {
          onReady: () => {
            if (muted) player!.mute();
            players.current.set(id, player!);
          },
        },
      });
    });
    return () => {
      dead = true;
      // eslint-disable-next-line react-hooks/exhaustive-deps
      players.current.delete(id);
      player?.destroy();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]); // Startpunkt/Ton ändern darf den Player nicht neu laden
  return (
    <div
      ref={host}
      className="relative min-h-50 flex-1 [&>iframe]:absolute [&>iframe]:inset-0 [&>iframe]:size-full"
    />
  );
}
