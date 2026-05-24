export const createSettingsSlice = (set) => ({
  settings: {
    pairsCount: 6,
    playerName: 'Гравець 1',
  },
  setSettings: (newSettings) => set({ settings: newSettings }),
});
