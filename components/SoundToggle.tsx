"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export default function SoundToggle() {
  const [on, setOn] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const ambientRef = useRef<{
    gain: GainNode;
    oscs: OscillatorNode[];
  } | null>(null);

  const stop = useCallback(() => {
    const ambient = ambientRef.current;
    const ctx = ctxRef.current;
    if (ambient && ctx) {
      ambient.gain.gain.cancelScheduledValues(ctx.currentTime);
      ambient.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.4);
      window.setTimeout(() => {
        ambient.oscs.forEach((o) => {
          try {
            o.stop();
          } catch {
            /* already stopped */
          }
        });
        ambientRef.current = null;
      }, 2200);
    }
    if (ctx) {
      window.setTimeout(() => {
        ctxRef.current = null;
        void ctx.close().catch(() => undefined);
      }, 2400);
    }
    setOn(false);
  }, []);

  const start = useCallback(() => {
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    const master = ctx.createGain();
    master.gain.value = 0.9;
    master.connect(ctx.destination);
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 340;
    filter.connect(master);
    const gain = ctx.createGain();
    gain.gain.value = 0;
    gain.connect(filter);
    const lfo = ctx.createOscillator();
    lfo.type = "sine";
    lfo.frequency.value = 0.06;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.018;
    lfo.connect(lfoGain);
    lfoGain.connect(gain.gain);
    lfo.start();
    const o1 = ctx.createOscillator();
    o1.type = "sine";
    o1.frequency.value = 55;
    o1.connect(gain);
    o1.start();
    const o2 = ctx.createOscillator();
    o2.type = "sine";
    o2.frequency.value = 82.41;
    o2.connect(gain);
    o2.start();
    ambientRef.current = { gain, oscs: [o1, o2, lfo] };
    masterRef.current = master;
    ctxRef.current = ctx;
    const t = ctx.currentTime;
    gain.gain.cancelScheduledValues(t);
    gain.gain.setTargetAtTime(0.035, t, 2.2);
    setOn(true);
  }, []);

  const toggle = useCallback(() => {
    if (on) stop();
    else start();
  }, [on, start, stop]);

  useEffect(
    () => () => {
      const ambient = ambientRef.current;
      const ctx = ctxRef.current;
      if (ambient && ctx) {
        ambient.gain.gain.cancelScheduledValues(ctx.currentTime);
        ambient.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.3);
      }
      if (ctx) window.setTimeout(() => void ctx.close().catch(() => undefined), 1500);
    },
    []
  );

  return (
    <button
      type="button"
      className={`sound-toggle ${on ? "is-on" : ""}`}
      onClick={toggle}
      aria-label={on ? "Mute ambient sound" : "Enable ambient sound"}
      aria-pressed={on}
      title={on ? "Mute" : "Sound"}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {on ? (
          <path d="M12 5v14M5 12h14" />
        ) : (
          <>
            <path d="M11 5 6 9H2v6h4l5 4V5z" />
            <path d="M15.5 8.5a5 5 0 0 1 0 7" />
          </>
        )}
      </svg>
    </button>
  );
}
