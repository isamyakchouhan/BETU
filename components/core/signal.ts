import type { CoreState } from "@/lib/types";

/**
 * A tiny mutable bus that lets the voice engine and DOM drive the
 * 3D AI Core without forcing React re-renders on every audio frame.
 * The 3D components read this directly inside useFrame.
 */
export interface CoreSignal {
  state: CoreState;
  /** 0..1 — live microphone input amplitude (while listening). */
  energy: number;
  /** 0..1 — speech output amplitude (while speaking). */
  speakLevel: number;
  name: string;
  reduced: boolean;
}

export const coreSignal: CoreSignal = {
  state: "idle",
  energy: 0,
  speakLevel: 0,
  name: "BETU",
  reduced: false,
};

export function setCoreState(state: CoreState) {
  coreSignal.state = state;
}

export function setCoreEnergy(v: number) {
  coreSignal.energy = v;
}

export function setCoreSpeak(v: number) {
  coreSignal.speakLevel = v;
}

export function setCoreName(name: string) {
  coreSignal.name = name || "BETU";
}

export function setCoreReduced(reduced: boolean) {
  coreSignal.reduced = reduced;
}