import { useCallback, useEffect, useRef, useState } from "react";

type BrowserAudioContext = typeof AudioContext;

function getAudioContext(): BrowserAudioContext | undefined {
  return window.AudioContext || window.webkitAudioContext;
}

export function useAmbientMusic() {
  const [musicOn, setMusicOn] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const intervalRef = useRef<number | null>(null);

  const stopMusic = useCallback(() => {
    if (intervalRef.current !== null) window.clearInterval(intervalRef.current);
    intervalRef.current = null;
    void audioCtxRef.current?.close();
    audioCtxRef.current = null;
    setMusicOn(false);
  }, []);

  useEffect(() => {
    return stopMusic;
  }, [stopMusic]);

  const startMusic = useCallback(async () => {
    if (musicOn) return;
    const AudioContext = getAudioContext();
    if (!AudioContext) return;
    const ctx = new AudioContext();
    if (ctx.state === "suspended") await ctx.resume();
    audioCtxRef.current = ctx;

    const master = ctx.createGain();
    master.gain.value = 0.09;
    master.connect(ctx.destination);

    const play = (freq: number, t: number, dur: number) => {
      if (!audioCtxRef.current) return;
      const o = audioCtxRef.current.createOscillator();
      const g = audioCtxRef.current.createGain();
      o.type = "sine";
      o.frequency.value = freq;
      o.connect(g);
      g.connect(master);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.06, t + 0.08);
      g.gain.linearRampToValueAtTime(0.01, t + dur - 0.08);
      g.gain.linearRampToValueAtTime(0, t + dur);
      o.start(t);
      o.stop(t + dur + 0.02);
    };

    const loop = () => {
      if (!audioCtxRef.current) return;
      const now = audioCtxRef.current.currentTime + 0.05;
      [523.25, 659.25, 587.33, 698.46, 523.25, 659.25].forEach((f, i) => play(f, now + i * 1.2, 1.1));
      play(392, now + 6 * 1.2, 1.4);
    };

    loop();
    intervalRef.current = window.setInterval(loop, 8500);
    setMusicOn(true);
  }, [musicOn]);

  const toggleMusic = useCallback(() => {
    if (musicOn) stopMusic();
    else void startMusic();
  }, [musicOn, startMusic, stopMusic]);

  return { musicOn, startMusic, stopMusic, toggleMusic };
}

export default useAmbientMusic;
