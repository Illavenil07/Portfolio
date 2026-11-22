"use client";

import { useTabStore } from "@/store/tabStore";
import { Files, Search, PlaySquare, Settings } from "lucide-react";

export function ActivityBar() {
    const { activeSidebarMode, setActiveSidebarMode } = useTabStore();

    const MODE_ICONS = [
        { mode: 'explorer', icon: Files, title: 'Explorer' },
        { mode: 'search', icon: Search, title: 'Search' },
        { mode: 'debug', icon: PlaySquare, title: 'Run & Debug APIs' },
    ];

    return (
        <div className="w-[48px] bg-ide-sidebar border-r border-ide-border flex flex-col items-center py-4 flex-shrink-0 z-10 justify-between h-full">
            <div className="flex flex-col gap-4 w-full items-center">
                {MODE_ICONS.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeSidebarMode === item.mode;

                    return (
                        <div
                            key={item.mode}
                            title={item.title}
                            onClick={() => setActiveSidebarMode(item.mode as 'explorer' | 'search' | 'debug')}
                            className={`w-full flex justify-center py-2 cursor-pointer relative ${isActive ? 'text-ide-text' : 'text-ide-text-muted hover:text-ide-text'}`}
                        >
                            {isActive && (
                                <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-ide-primary" />
                            )}
                            <Icon size={24} strokeWidth={isActive ? 2 : 1.5} />
                        </div>
                    );
                })}
            </div>

            <div className="flex flex-col gap-4 w-full items-center mb-2">
                <div className="w-full flex justify-center py-2 cursor-pointer text-ide-text-muted hover:text-ide-text">
                    <Settings size={24} strokeWidth={1.5} />
                </div>
            </div>
        </div >
    );
}
