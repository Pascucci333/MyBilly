import { create } from 'zustand';
import type { UserProfile } from '../types';
import { USERS } from '../utils/constants';

interface UserState {
  currentUser: UserProfile | null;
  setUser: (userId: string) => void;
  clearUser: () => void;
}

export const useUserStore = create<UserState>((set) => {
  const savedUserId = localStorage.getItem('mybilly_user');
  const savedUser = savedUserId ? USERS.find((u) => u.id === savedUserId) ?? null : null;

  return {
    currentUser: savedUser,
    setUser: (userId: string) => {
      const user = USERS.find((u) => u.id === userId) ?? null;
      if (user) {
        localStorage.setItem('mybilly_user', user.id);
      }
      set({ currentUser: user });
    },
    clearUser: () => {
      localStorage.removeItem('mybilly_user');
      set({ currentUser: null });
    },
  };
});
