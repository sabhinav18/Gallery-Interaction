import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { getRandomColor, getRandomName } from '../lib/utils';

export const useUserStore = create(
  persist(
    (set) => ({
      user: {
        id: crypto.randomUUID(),
        name: getRandomName(),
        color: getRandomColor(),
      },
      updateUser: (updates) => set((state) => ({ user: { ...state.user, ...updates } })),
    }),
    {
      name: 'user-storage',
    }
  )
);
