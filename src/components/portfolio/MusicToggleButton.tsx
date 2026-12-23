"use client";

import React, { useSyncExternalStore } from "react";
import { Music, VolumeX } from "lucide-react";
import { audioManager, AudioPlaybackState } from "@/lib/audioManager";

const defaultState: AudioPlaybackState = {
  isPlaying: false,
  isMuted: false,
  volume: 0.25,
  hasError: false,
  errorMessage: null,
};

const emptySubscribe = () => () => {};

export function MusicToggleButton() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const audioState = useSyncExternalStore<AudioPlaybackState>(
    (callback) => {
      if (typeof window === "undefined" || !audioManager) return () => {};
      return audioManager.subscribe(callback);
    },
    () => {
      if (typeof window === "undefined" || !audioManager) return defaultState;
      return audioManager.getState();
    },
    () => defaultState
  );

  if (!isClient) return null;

  const isPlaying = audioState.isPlaying;

  const handleToggle = () => {
    if (typeof window === "undefined" || !audioManager) return;
    audioManager.togglePlay();
  };

  return (
    <aside
      aria-label="Background Music Controller"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 select-none animate-in fade-in duration-300"
    >
      <button
        onClick={handleToggle}
        type="button"
        aria-label={isPlaying ? "Turn music off" : "Turn music on"}
        title={isPlaying ? "Turn music off" : "Turn music on"}
        className={`relative w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 active:scale-95 ${
          isPlaying
            ? "dark:bg-purple-950/80 bg-purple-100 border border-purple-500/50 dark:text-purple-300 text-purple-700 shadow-[0_0_20px_rgba(168,85,247,0.35)] backdrop-blur-xl"
            : "dark:bg-slate-950/80 bg-white/90 border dark:border-white/10 border-slate-200 dark:text-slate-400 text-slate-600 hover:dark:text-slate-200 hover:text-slate-900 hover:border-slate-300 backdrop-blur-xl shadow-lg"
        }`}
      >
        {isPlaying ? (
          <>
            {/* Soft pulsing aura animation */}
            <span className="absolute inset-0 rounded-full bg-purple-500/20 animate-ping opacity-35 pointer-events-none" />
            <Music className="w-5 h-5 text-purple-300 transition-transform duration-300 animate-[pulse_2s_ease-in-out_infinite]" />
          </>
        ) : (
          <VolumeX className="w-5 h-5 text-slate-400 transition-colors" />
        )}
      </button>
    </aside>
  );
}
