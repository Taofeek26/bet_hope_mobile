import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

type ThemeMode = 'light' | 'dark' | 'system';

interface SettingsState {
  theme: ThemeMode;
  notificationsEnabled: boolean;
  predictionNotifications: boolean;
  matchNotifications: boolean;

  // Actions
  setTheme: (theme: ThemeMode) => void;
  toggleNotifications: () => void;
  setPredictionNotifications: (enabled: boolean) => void;
  setMatchNotifications: (enabled: boolean) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set, get) => ({
      theme: 'dark',
      notificationsEnabled: true,
      predictionNotifications: true,
      matchNotifications: true,

      setTheme: (theme) => set({ theme }),

      toggleNotifications: () => {
        const { notificationsEnabled } = get();
        set({ notificationsEnabled: !notificationsEnabled });
      },

      setPredictionNotifications: (enabled) => set({ predictionNotifications: enabled }),
      setMatchNotifications: (enabled) => set({ matchNotifications: enabled }),
    }),
    {
      name: 'settings-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
