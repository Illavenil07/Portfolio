"use client";

import { useTheme } from "next-themes";
import { GitBranch, Check, MapPin, Moon, Sun } from 'lucide-react';
import { useEffect, useState } from "react";

export function StatusBar() {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setMounted(true), 0);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="h-[22px] bg-[#007acc] dark:bg-ide-sidebar dark:border-t dark:border-ide-border text-white dark:text-ide-text-muted flex items-center justify-between px-3 text-[11px] font-sans select-none flex-shrink-0">
            <div className="flex items-center gap-4 h-full">
                <div className="flex items-center gap-1.5 h-full hover:bg-white/20 dark:hover:bg-ide-hover cursor-pointer px-1.5 transition-colors">
                    <GitBranch size={12} />
                    <span>main*</span>
                </div>

                <div className="flex items-center gap-1.5 h-full hover:bg-white/20 dark:hover:bg-ide-hover cursor-pointer px-1.5 transition-colors">
                    <Check size={12} />
                    <span>0</span>
                </div>

                <div className="flex items-center gap-1.5 h-full hover:bg-white/20 dark:hover:bg-ide-hover cursor-pointer px-1.5 transition-colors">
                    <MapPin size={12} />
                    <span>New York City, NY</span>
                </div>
            </div>

            <div className="flex items-center gap-4 h-full">
                <div className="flex items-center gap-1.5 h-full px-1.5">
                    <span>UTF-8</span>
                </div>

                <div className="flex items-center gap-1.5 h-full hover:bg-white/20 dark:hover:bg-ide-hover cursor-pointer px-1.5 transition-colors">
                    <Check size={12} className="text-green-400 dark:text-green-500" />
                    <span>Prettier</span>
                </div>

                <div className="flex items-center gap-1.5 h-full hover:bg-white/20 dark:hover:bg-ide-hover cursor-pointer px-1.5 transition-colors">
                    <span>TypeScript React</span>
                </div>

                {mounted ? (
                    <button
                        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                        className="flex items-center gap-1.5 h-full hover:bg-white/20 dark:hover:bg-ide-hover px-1.5 transition-colors"
                    >
                        {theme === 'dark' ? <Moon size={12} /> : <Sun size={12} />}
                        <span className="capitalize">{theme}</span>
                    </button>
                ) : (
                    <div className="w-[50px] h-full" />
                )}
            </div>
        </div>
    );
}
