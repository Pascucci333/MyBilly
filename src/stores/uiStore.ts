import { create } from 'zustand';
import type { ViewMode, SortOption } from '../types';

type Theme = 'light' | 'dark';

interface UiState {
  theme: Theme;
  viewMode: ViewMode;
  sortOption: SortOption;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  setViewMode: (mode: ViewMode) => void;
  setSortOption: (option: SortOption) => void;
}

function getInitialTheme(): Theme {
  const saved = localStorage.getItem('mybilly_theme');
  if (saved === 'light' || saved === 'dark') return saved;
  if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
  return 'light';
}

export const useUiStore = create<UiState>((set) => ({
  theme: getInitialTheme(),
<<<<<<< HEAD
  viewMode: (localStorage.getItem('mybilly_view') as ViewMode) || 'grid',
=======
  viewMode: (localStorage.getItem('mybilly_view') as ViewMode) || 'list',
>>>>>>> master
  sortOption: (localStorage.getItem('mybilly_sort') as SortOption) || 'addedAt',
  setTheme: (theme) => {
    localStorage.setItem('mybilly_theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
    set({ theme });
  },
  toggleTheme: () => {
    set((state) => {
      const next = state.theme === 'light' ? 'dark' : 'light';
      localStorage.setItem('mybilly_theme', next);
      document.documentElement.classList.toggle('dark', next === 'dark');
      return { theme: next };
    });
  },
  setViewMode: (mode) => {
    localStorage.setItem('mybilly_view', mode);
    set({ viewMode: mode });
  },
  setSortOption: (option) => {
    localStorage.setItem('mybilly_sort', option);
    set({ sortOption: option });
  },
}));
