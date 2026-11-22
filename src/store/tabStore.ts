import { create } from 'zustand';

export interface Tab {
    id: string; // The route path
    name: string; // The literal file name
    icon?: string;
}

interface TabState {
    tabs: Tab[];
    activeTabId: string;
    isTerminalOpen: boolean;
    activeSidebarMode: 'explorer' | 'search' | 'debug';
    addTab: (tab: Tab) => void;
    removeTab: (id: string, currentPathname: string) => string | null;
    setActiveTab: (id: string) => void;
    toggleTerminal: () => void;
    setActiveSidebarMode: (mode: 'explorer' | 'search' | 'debug') => void;
    cycleNextTab: () => void;
    cyclePrevTab: () => void;
}

export const useTabStore = create<TabState>((set) => ({
    tabs: [
        { id: '/', name: 'README.md', icon: 'markdown' },
    ],
    activeTabId: '/',
    isTerminalOpen: false,
    activeSidebarMode: 'explorer',
    addTab: (tab) => set((state) => {
        if (!state.tabs.find(t => t.id === tab.id)) {
            return { tabs: [...state.tabs, tab], activeTabId: tab.id };
        }
        return { activeTabId: tab.id };
    }),
    removeTab: (id, currentPathname) => {
        let newPathId: string | null = null;
        set((state) => {
            const newTabs = state.tabs.filter(t => t.id !== id);
            if (newTabs.length === 0) {
                newPathId = '/';
                return { tabs: [{ id: '/', name: 'README.md', icon: 'markdown' }], activeTabId: '/' };
            }

            let newActiveTabId = state.activeTabId;
            if (id === currentPathname) {
                newActiveTabId = newTabs[newTabs.length - 1].id;
                newPathId = newActiveTabId;
            }
            return { tabs: newTabs, activeTabId: newActiveTabId };
        });
        return newPathId;
    },
    setActiveTab: (id) => set({ activeTabId: id }),
    toggleTerminal: () => set((state) => ({ isTerminalOpen: !state.isTerminalOpen })),
    setActiveSidebarMode: (mode) => set({ activeSidebarMode: mode }),
    cycleNextTab: () => set((state) => {
        if (state.tabs.length <= 1) return state;
        const currentIndex = state.tabs.findIndex(t => t.id === state.activeTabId);
        const nextIndex = (currentIndex + 1) % state.tabs.length;
        return { activeTabId: state.tabs[nextIndex].id };
    }),
    cyclePrevTab: () => set((state) => {
        if (state.tabs.length <= 1) return state;
        const currentIndex = state.tabs.findIndex(t => t.id === state.activeTabId);
        const prevIndex = (currentIndex - 1 + state.tabs.length) % state.tabs.length;
        return { activeTabId: state.tabs[prevIndex].id };
    }),
}));
