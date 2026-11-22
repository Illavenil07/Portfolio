import { create } from 'zustand';

export type FontFamily = 'font-fira-code' | 'font-jetbrains-mono' | 'font-consolas';

interface SettingsState {
    fontFamily: FontFamily;
    isClassicView: boolean;
    setFontFamily: (font: FontFamily) => void;
    toggleClassicView: () => void;
}

export const useSettingsStore = create<SettingsState>((set) => ({
    fontFamily: 'font-fira-code',
    isClassicView: false,
    setFontFamily: (font) => set({ fontFamily: font }),
    toggleClassicView: () => set((state) => ({ isClassicView: !state.isClassicView })),
}));
