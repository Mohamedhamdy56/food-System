import { create } from 'zustand'

/** Ephemeral UI state (mobile menu, modals). */
export const useUiStore = create((set) => ({
  mobileNavOpen: false,
  setMobileNavOpen: (open) => set({ mobileNavOpen: open }),
  toggleMobileNav: () =>
    set((s) => ({ mobileNavOpen: !s.mobileNavOpen })),
}))
