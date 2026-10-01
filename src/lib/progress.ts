import { create } from "zustand";
import { persist } from "zustand/middleware";

type ProgressState = {
  passed: Record<string, true>;
  markPassed: (id: string) => void;
  reset: () => void;
};

export const useProgress = create<ProgressState>()(
  persist(
    (set) => ({
      passed: {},
      markPassed: (id) =>
        set((state) => ({ passed: { ...state.passed, [id]: true } })),
      reset: () => set({ passed: {} }),
    }),
    { name: "lumen-progress-v1", skipHydration: true },
  ),
);

export function usePassedCount() {
  return useProgress((state) => Object.keys(state.passed).length);
}
