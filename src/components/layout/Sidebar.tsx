"use client";

import { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { ChevronRight, ChevronDown, FileJson, FileText, FileCode2, Info } from 'lucide-react';
import { useTabStore } from '@/store/tabStore';
import { useSettingsStore } from '@/store/settingsStore';

const cn = (...classes: (string | undefined | null | false)[]) => classes.filter(Boolean).join(' ');

const NAV_ITEMS = [
    { path: '/', name: 'README.md', icon: Info, color: 'text-blue-400' },
    { path: '/education', name: 'education.md', icon: FileText, color: 'text-gray-400' },
    { path: '/experience', name: 'experience.ts', icon: FileCode2, color: 'text-blue-500' },
    { path: '/skills', name: 'skills.json', icon: FileJson, color: 'text-yellow-400' },
];

export function Sidebar() {
    const [isOpen, setIsOpen] = useState(true);
    const pathname = usePathname();
    const router = useRouter();
    const { addTab, activeSidebarMode, isTerminalOpen, toggleTerminal } = useTabStore();
    const { toggleClassicView } = useSettingsStore();

    const handleNavigate = (path: string, name: string, iconStr: string) => {
        addTab({ id: path, name, icon: iconStr });
        router.push(path);
    };

    return (
        <div className="w-64 bg-ide-sidebar flex flex-col h-full flex-shrink-0 select-none">
            <div className="px-4 py-3 text-[11px] font-semibold text-ide-text-muted uppercase tracking-wider">
                {activeSidebarMode === 'explorer' && "Explorer"}
                {activeSidebarMode === 'search' && "Search"}
                {activeSidebarMode === 'debug' && "Run & Debug"}
            </div>

            <div className="flex-1 overflow-y-auto">

                {/* EXPLORER MODE */}
                {activeSidebarMode === 'explorer' && (
                    <div className="mb-2">
                        <button
                            className="w-full flex items-center px-1 py-1 text-sm hover:bg-ide-hover text-ide-text font-bold"
                            onClick={() => setIsOpen(!isOpen)}
                        >
                            {isOpen ? <ChevronDown size={16} className="mr-1" /> : <ChevronRight size={16} className="mr-1" />}
                            <span className="uppercase text-[12px] tracking-wide">PORTFOLIO</span>
                        </button>

                        {isOpen && (
                            <div className="mt-1">
                                {NAV_ITEMS.map((item) => {
                                    const isActive = pathname === item.path;
                                    const Icon = item.icon;
                                    return (
                                        <button
                                            key={item.path}
                                            onClick={() => handleNavigate(item.path, item.name, item.name.split('.')[1] || 'txt')}
                                            className={cn(
                                                "w-full flex items-center px-6 py-1.5 text-[13px] hover:bg-ide-hover",
                                                isActive ? "bg-ide-hover text-ide-text font-medium" : "text-ide-text-muted"
                                            )}
                                        >
                                            <Icon size={14} className={cn("mr-2", item.color)} />
                                            {item.name}
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                )}

                {/* SEARCH MODE */}
                {activeSidebarMode === 'search' && (
                    <div className="px-4 py-2">
                        <div className="bg-ide-bg border border-ide-border rounded flex items-center px-2 py-1 mb-4">
                            <input type="text" placeholder="Search" className="bg-transparent border-none outline-none text-sm text-ide-text w-full placeholder:text-ide-text-muted" />
                        </div>
                        <p className="text-xs text-ide-text-muted leading-relaxed">
                            Press <span className="text-ide-text font-mono bg-ide-bg px-1 rounded shadow-sm">Cmd+K</span> to quickly search for available files.
                        </p>
                    </div>
                )}

                {/* DEBUG MODE */}
                {activeSidebarMode === 'debug' && (
                    <div className="px-4 py-2 flex flex-col gap-4">
                        <button
                            onClick={() => handleNavigate('/api-docs', 'swagger.json', 'json')}
                            className="bg-[#007acc] hover:bg-[#005999] text-white text-sm py-2 px-4 rounded transition-colors w-full font-medium"
                        >
                            Debug API Endpoints
                        </button>
                        <p className="text-xs text-ide-text-muted leading-relaxed">
                            Clicking the above starts a secure Swagger UI session to test the underlying Next.js API Routes backing this portfolio.
                        </p>
                        <button
                            onClick={() => {
                                if (!isTerminalOpen) toggleTerminal();
                            }}
                            className="bg-ide-bg hover:bg-ide-hover border border-ide-border text-ide-text text-sm py-2 px-4 rounded transition-colors w-full flex items-center justify-center gap-2 mt-4"
                        >
                            Open Terminal Logs
                        </button>
                        <button
                            onClick={() => toggleClassicView()}
                            className="bg-green-600 hover:bg-green-700 text-white text-sm py-2 px-4 rounded transition-colors w-full flex items-center justify-center gap-2 mt-2 font-medium"
                        >
                            View Classic Portfolio
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
