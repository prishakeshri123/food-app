import { create } from "zustand";

type LocationState = {
  selectedCity: string | null;
  setSelectedCity: (city: string) => void;
  clearSelectedCity: () => void;
};

export const useLocationStore = create<LocationState>((set) => ({
  selectedCity: null,
  setSelectedCity: (city) => set({ selectedCity: city }),
  clearSelectedCity: () => set({ selectedCity: null }),
}));
