"use client";

import * as Tone from 'tone';
import type { TaskCategory } from '@/lib/types';

let synth: Tone.Synth | null = null;

const getSynth = () => {
  if (typeof window !== 'undefined') {
    if (!synth || synth.disposed) {
      synth = new Tone.Synth({
        oscillator: { type: 'sine' },
        envelope: { attack: 0.005, decay: 0.1, sustain: 0.3, release: 1 }
      }).toDestination();
    }
    return synth;
  }
  return null;
}

export const playCompletionSound = (category: TaskCategory) => {
    const s = getSynth();
    if (!s) return;

    try {
        Tone.start();
        const now = Tone.now();
        switch (category) {
            case 'work':
                s.triggerAttackRelease("C5", "8n", now);
                s.triggerAttackRelease("G5", "8n", now + 0.12);
                break;
            case 'personal':
                s.triggerAttackRelease("E5", "8n", now);
                s.triggerAttackRelease("B5", "8n", now + 0.12);
                break;
            case 'health':
                s.triggerAttackRelease("F#5", "8n", now);
                s.triggerAttackRelease("C#6", "8n", now + 0.12);
                break;
            default:
                s.triggerAttackRelease("C5", "8n", now);
                break;
        }
    } catch (error) {
        console.error("Could not play sound:", error);
        if (synth) {
            synth.dispose();
            synth = null;
        }
    }
};
