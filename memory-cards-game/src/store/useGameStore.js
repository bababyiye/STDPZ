import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { createSettingsSlice } from './slices/settingsSlice';
import { createGameSlice } from './slices/gameSlice';
import { createResultsSlice } from './slices/resultsSlice';

export const useGameStore = create(
  persist(
    (...a) => ({
      ...createSettingsSlice(...a),
      ...createGameSlice(...a),
      ...createResultsSlice(...a),
    }),
    {
      name: 'memory-game-storage',
      partialize: (state) => ({ settings: state.settings, results: state.results }),
    }
  )
);
