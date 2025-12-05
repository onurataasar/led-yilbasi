import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { SECRET_MATCHES, REVEAL_DATE } from '@/core/config';

interface GameState {
  guesses: Record<string, string>; // Giver ID -> Receiver ID
  isSubmitted: boolean;
  score: number | null; // Null if not calculated/revealed
  
  // Actions
  makeGuess: (giverId: string, receiverId: string) => void;
  removeGuess: (giverId: string) => void;
  submitGuesses: () => void;
  editGuesses: () => void;
  reset: () => void;
  calculateScore: () => void;
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      guesses: {},
      isSubmitted: false,
      score: null,

      makeGuess: (giverId, receiverId) => {
        if (get().isSubmitted) return;
        set((state) => ({
          guesses: { ...state.guesses, [giverId]: receiverId },
        }));
      },

      removeGuess: (giverId) => {
        if (get().isSubmitted) return;
        set((state) => {
          const newGuesses = { ...state.guesses };
          delete newGuesses[giverId];
          return { guesses: newGuesses };
        });
      },

      submitGuesses: () => {
        set({ isSubmitted: true });
        get().calculateScore();
      },

      editGuesses: () => {
        set({ isSubmitted: false });
      },

      calculateScore: () => {
        const { guesses } = get();
        // Only calculate if it's past reveal date OR for testing purposes (we can hide the display in UI)
        // For now, we calculate it but the UI should decide whether to show it.
        
        let currentScore = 0;
        let correctCount = 0;
        
        Object.entries(guesses).forEach(([giverId, receiverId]) => {
            if (SECRET_MATCHES[giverId] === receiverId) {
                currentScore += 10; // 10 points per correct guess
                correctCount++;
            }
        });

        set({ score: currentScore });
      },

      reset: () => {
        set({ guesses: {}, isSubmitted: false, score: null });
      },
    }),
    {
      name: 'new-year-raffle-storage',
    }
  )
);
