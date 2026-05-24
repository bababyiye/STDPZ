export const createGameSlice = (set, get) => ({
  gameStatus: 'idle',
  startTime: null,
  moves: 0,

  startGame: (settings) => {
    set({
      settings,
      gameStatus: 'playing',
      startTime: new Date(),
      moves: 0,
    });
  },

  incrementMoves: () => set((state) => ({ moves: state.moves + 1 })),

  finishGame: (status = 'won') => {
    set((state) => {
      if (state.gameStatus !== 'playing') return {};

      const endTime = new Date();
      const newResult = {
        id: Date.now(),
        playerName: state.settings.playerName,
        pairsCount: state.settings.pairsCount,
        time: (endTime - state.startTime) / 1000,
        moves: state.moves,
        status, 
      };

      return {
        gameStatus: 'finished',
        results: [newResult, ...state.results],
      };
    });
  },

  quitGame: () => get().finishGame('quit'),
});
