'use client';
import { useEffect, useState, type RefObject } from 'react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';

export const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

type Props = {
  sync: boolean; playing: boolean;
  report: RefObject<(t: number, length: number) => void>;
  onSync: () => void; onPlay: () => void; onSeek: (t: number) => void;
};

// Nur diese Leiste rendert beim Zeit-Tick neu, die Videos nicht
export function Transport({ sync, playing, report, onSync, onPlay, onSeek }: Props) {
  const [[t, length], setTime] = useState([0, 0]);
  useEffect(() => { report.current = (a, b) => setTime([Math.min(a, b || a), b]); }, [report]);
  return (
    <div className="flex min-w-72 flex-1 flex-wrap items-center gap-3">
      <label className="flex items-center gap-2 text-sm"><Switch checked={sync} onCheckedChange={onSync} />Sync</label>
      <Button disabled={!sync} onClick={onPlay}>{playing ? 'Pause' : 'Abspielen'}</Button>
      <Button variant="secondary" disabled={!sync} onClick={() => onSeek(0)}>Zum Start</Button>
      <Slider className="min-w-40 flex-1" aria-label="Gemeinsame Position" disabled={!sync}
        value={[t]} max={length || 1} step={0.1}
        onValueChange={(v: number | readonly number[]) => onSeek(typeof v === 'number' ? v : v[0])} />
      <output className="text-sm tabular-nums">{fmt(t)} / {fmt(length)}</output>
    </div>
  );
}
