import { create } from 'zustand'
import { persist } from 'zustand/middleware'
export const usePostStore = create(
  persist(
    (set) => ({
      posts: [],
      publish: (post) =>
        set((s) => ({
          posts: [
            {
              ...post,
              id: crypto.randomUUID(),
              publishedAt: new Date().toISOString(),
            },
            ...s.posts,
          ],
        })),
      update: (id, patch) =>
        set((s) => ({
          posts: s.posts.map((p) => (p.id === id ? { ...p, ...patch } : p)),
        })),
      remove: (id) =>
        set((s) => ({ posts: s.posts.filter((p) => p.id !== id) })),
    }),
    { name: 'posts', partialize: (state) => ({ posts: state.posts }) },
  ),
) // persist：自动存 localStorage
