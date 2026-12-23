/**
 * Global Audio Manager for Background Music
 * Termius — Full Stack Developer Portfolio
 *
 * Selected Track: Deep Space Cosmic Ambient (bundled royalty-free synthesized drone)
 * Expected Audio Path: /audio/space-explorer-ambient.wav
 *
 * Guarantees:
 * - Single audio element singleton (no overlapping tracks)
 * - Single track used across all pages
 * - Seamless continuous playback during internal navigation (no restarts)
 * - Default volume: 25% (0.25)
 * - Loop: continuous
 * - Automatic playback attempt on site open
 * - Fallback to playback on first user interaction if autoplay blocked
 * - Respects explicit user OFF preference persisted in localStorage
 * - Safe exit cleanup on tab close / navigation away
 */

export interface AudioPlaybackState {
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  hasError: boolean;
  errorMessage: string | null;
}

type AudioListener = (state: AudioPlaybackState) => void;

export const AUDIO_TRACK_SRC = "/audio/space-explorer-ambient.wav";
const STORAGE_KEY = "portfolio_music_enabled";

class AudioManager {
  private static instance: AudioManager | null = null;
  private audio: HTMLAudioElement | null = null;
  private isIntentionallyStopped = false;
  private hasRegisteredFirstInteraction = false;

  private state: AudioPlaybackState = {
    isPlaying: false,
    isMuted: false,
    volume: 0.25, // Default strictly 25%
    hasError: false,
    errorMessage: null,
  };

  private listeners: Set<AudioListener> = new Set();

  private constructor() {
    if (typeof window !== "undefined") {
      window.addEventListener("beforeunload", () => this.stop());
      window.addEventListener("pagehide", () => this.stop());
      (window as unknown as { __audioManager?: AudioManager }).__audioManager = this;

      // Attempt automatic playback on startup if user has not explicitly disabled it
      const savedPref = this.getUserPreference();
      if (savedPref !== "false") {
        this.attemptAutoPlay();
      }
    }
  }

  public static getInstance(): AudioManager {
    if (!AudioManager.instance) {
      AudioManager.instance = new AudioManager();
    }
    return AudioManager.instance;
  }

  public getAudioElement(): HTMLAudioElement | null {
    return this.audio;
  }

  private getUserPreference(): string | null {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  }

  private setUserPreference(val: "true" | "false"): void {
    try {
      localStorage.setItem(STORAGE_KEY, val);
    } catch {
      // Ignored if local storage disabled
    }
  }

  private initAudioElement(): HTMLAudioElement {
    if (!this.audio) {
      this.audio = new Audio();
      this.audio.src = AUDIO_TRACK_SRC;
      this.audio.loop = true;
      this.audio.volume = this.state.volume;
      this.audio.preload = "auto";

      this.audio.addEventListener("play", () => {
        this.updateState({ isPlaying: true, hasError: false, errorMessage: null });
      });

      this.audio.addEventListener("pause", () => {
        this.updateState({ isPlaying: false });
      });

      this.audio.addEventListener("error", (e) => {
        if (this.isIntentionallyStopped) return;
        const currentSrc = (e.target as HTMLAudioElement)?.currentSrc || (e.target as HTMLAudioElement)?.src;
        if (!currentSrc || currentSrc.endsWith("/") || currentSrc === window.location.href) {
          return;
        }

        const error = (e.target as HTMLAudioElement)?.error;
        const msg = error
          ? `Audio asset unavailable (${AUDIO_TRACK_SRC})`
          : "Audio file pending or failed to load";
        
        // Log clean informational message instead of unhandled error
        console.info(`[AudioManager] Note: ${msg}`);
        this.updateState({
          isPlaying: false,
          hasError: true,
          errorMessage: msg,
        });
      });
    }
    return this.audio;
  }

  private updateState(partial: Partial<AudioPlaybackState>) {
    this.state = { ...this.state, ...partial };
    this.notify();
  }

  private notify() {
    for (const listener of this.listeners) {
      listener(this.state);
    }
  }

  public getState(): AudioPlaybackState {
    return this.state;
  }

  public subscribe(listener: AudioListener): () => void {
    this.listeners.add(listener);
    listener(this.state);
    return () => {
      this.listeners.delete(listener);
    };
  }

  /**
   * Attempts automatic playback.
   * If blocked by the browser autoplay policy, waits for the user's first interaction.
   */
  public async attemptAutoPlay(): Promise<boolean> {
    if (this.getUserPreference() === "false") {
      return false;
    }

    const audio = this.initAudioElement();
    this.isIntentionallyStopped = false;

    try {
      await audio.play();
      this.updateState({ isPlaying: true, hasError: false, errorMessage: null });
      return true;
    } catch {
      // Browser autoplay policy prevented initial playback
      this.updateState({ isPlaying: false });
      this.registerFirstInteractionFallback();
      return false;
    }
  }

  /**
   * Listens for first user gesture (click or tap) to initiate music playback
   */
  private registerFirstInteractionFallback(): void {
    if (this.hasRegisteredFirstInteraction || typeof window === "undefined") {
      return;
    }
    this.hasRegisteredFirstInteraction = true;

    const startOnInteraction = () => {
      window.removeEventListener("click", startOnInteraction);
      window.removeEventListener("pointerdown", startOnInteraction);
      window.removeEventListener("keydown", startOnInteraction);

      if (this.getUserPreference() !== "false" && !this.state.isPlaying) {
        this.play().catch(() => {});
      }
    };

    window.addEventListener("click", startOnInteraction, { once: true, passive: true });
    window.addEventListener("pointerdown", startOnInteraction, { once: true, passive: true });
    window.addEventListener("keydown", startOnInteraction, { once: true, passive: true });
  }

  public async play(): Promise<boolean> {
    const audio = this.initAudioElement();
    this.isIntentionallyStopped = false;
    this.setUserPreference("true");

    try {
      await audio.play();
      this.updateState({ isPlaying: true, hasError: false, errorMessage: null });
      return true;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Playback blocked";
      this.updateState({ isPlaying: false, hasError: true, errorMessage: msg });
      return false;
    }
  }

  public pause(): void {
    this.setUserPreference("false");
    if (this.audio && !this.audio.paused) {
      this.audio.pause();
    }
    this.updateState({ isPlaying: false });
  }

  public togglePlay(): void {
    if (this.state.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  public setVolume(volume: number): void {
    const clamped = Math.max(0, Math.min(1, volume));
    if (this.audio) {
      this.audio.volume = clamped;
    }
    this.updateState({ volume: clamped, isMuted: clamped === 0 });
  }

  public stop(): void {
    this.isIntentionallyStopped = true;
    if (this.audio) {
      this.audio.pause();
      this.audio.currentTime = 0;
    }
    this.updateState({ isPlaying: false });
  }
}

export const audioManager = typeof window !== "undefined"
  ? AudioManager.getInstance()
  : (null as unknown as AudioManager);
