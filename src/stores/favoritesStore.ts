import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface FavoritesState {
  favoriteTeams: number[];
  favoriteLeagues: string[];

  // Actions
  toggleFavoriteTeam: (teamId: number) => void;
  toggleFavoriteLeague: (leagueCode: string) => void;
  isFavoriteTeam: (teamId: number) => boolean;
  isFavoriteLeague: (leagueCode: string) => boolean;
  clearFavorites: () => void;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favoriteTeams: [],
      favoriteLeagues: [],

      toggleFavoriteTeam: (teamId) => {
        const { favoriteTeams } = get();
        if (favoriteTeams.includes(teamId)) {
          set({ favoriteTeams: favoriteTeams.filter((id) => id !== teamId) });
        } else {
          set({ favoriteTeams: [...favoriteTeams, teamId] });
        }
      },

      toggleFavoriteLeague: (leagueCode) => {
        const { favoriteLeagues } = get();
        if (favoriteLeagues.includes(leagueCode)) {
          set({ favoriteLeagues: favoriteLeagues.filter((code) => code !== leagueCode) });
        } else {
          set({ favoriteLeagues: [...favoriteLeagues, leagueCode] });
        }
      },

      isFavoriteTeam: (teamId) => get().favoriteTeams.includes(teamId),
      isFavoriteLeague: (leagueCode) => get().favoriteLeagues.includes(leagueCode),

      clearFavorites: () => set({ favoriteTeams: [], favoriteLeagues: [] }),
    }),
    {
      name: 'favorites-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
