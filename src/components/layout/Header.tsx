"use client";

import { useTabStore } from "@/store/tabStore";
import { useSettingsStore } from "@/store/settingsStore";
import { TerminalSquare, LayoutPanelLeft } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";

export function Header() {
    const { toggleTerminal, isTerminalOpen, activeSidebarMode, setActiveSidebarMode, cycleNextTab, cyclePrevTab } = useTabStore();
    const { fontFamily, setFontFamily, toggleClassicView } = useSettingsStore();
    const router = useRouter();

    const [openMenu, setOpenMenu] = useState<string | null>(null);
    const headerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
                setOpenMenu(null);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const toggleMenu = (menu: string) => {
        setOpenMenu(openMenu === menu ? null : menu);
    };

    const handleAction = (action: () => void) => {
        action();
        setOpenMenu(null);
    };

    return (
        <div ref={headerRef} className="h-[35px] w-full bg-ide-bg border-b border-ide-border flex items-center justify-between px-3 select-none flex-shrink-0 z-50">

            {/* Left side: Application Name / Menus */}
            <div className="flex items-center gap-4 h-full">
                <div className="font-bold text-ide-text tracking-widest text-sm flex items-center gap-2">
                    <div className="w-4 h-4 rounded-sm bg-ide-primary flex items-center justify-center">
                        <span className="text-[10px] text-white font-black leading-none mt-[1px]">IP</span>
                    </div>
                    PORTFOLIO
                </div>

                <nav className="hidden md:flex items-center text-[13px] h-full text-ide-text mt-[2px]">

                    {/* File Menu */}
                    <div className="relative h-full flex items-center">
                        <div onClick={() => toggleMenu('File')} className={`h-full flex items-center px-2.5 hover:bg-ide-hover cursor-pointer rounded-md transition-colors ${openMenu === 'File' ? 'bg-ide-hover' : ''}`}>File</div>
                        {openMenu === 'File' && (
                            <div className="absolute top-full left-0 mt-1 w-48 bg-ide-tabbed border border-ide-border shadow-xl rounded-md overflow-hidden p-1 z-50">
                                <div className="px-3 py-1.5 hover:bg-ide-primary hover:text-white rounded-sm text-sm cursor-pointer" onClick={() => handleAction(() => navigator.clipboard.writeText(window.location.href).then(() => alert('Copied to clipboard!')))}>Share (Copy URL)</div>
                            </div>
                        )}
                    </div>

                    {/* Edit Menu */}
                    <div className="relative h-full flex items-center">
                        <div onClick={() => toggleMenu('Edit')} className={`h-full flex items-center px-2.5 hover:bg-ide-hover cursor-pointer rounded-md transition-colors ${openMenu === 'Edit' ? 'bg-ide-hover' : ''}`}>Edit</div>
                        {openMenu === 'Edit' && (
                            <div className="absolute top-full left-0 mt-1 w-48 bg-ide-tabbed border border-ide-border shadow-xl rounded-md overflow-hidden p-1 z-50">
                                <div className="px-3 py-1.5 hover:bg-ide-primary hover:text-white rounded-sm text-sm cursor-pointer flex justify-between" onClick={() => handleAction(() => window.dispatchEvent(new CustomEvent('open-command-palette')))}>
                                    <span>Find</span>
                                    <span className="opacity-50 text-xs">Cmd+K</span>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* View Menu */}
                    <div className="relative h-full flex items-center">
                        <div onClick={() => toggleMenu('View')} className={`h-full flex items-center px-2.5 hover:bg-ide-hover cursor-pointer rounded-md transition-colors ${openMenu === 'View' ? 'bg-ide-hover' : ''}`}>View</div>
                        {openMenu === 'View' && (
                            <div className="absolute top-full left-0 mt-1 w-56 bg-ide-tabbed border border-ide-border shadow-xl rounded-md overflow-hidden p-1 z-50">
                                <div className="px-3 py-1.5 hover:bg-ide-primary hover:text-white rounded-sm text-sm cursor-pointer" onClick={() => handleAction(() => setActiveSidebarMode(activeSidebarMode === 'explorer' ? 'search' : 'explorer'))}>Toggle Sidebar</div>
                                <div className="px-3 py-1.5 hover:bg-ide-primary hover:text-white rounded-sm text-sm cursor-pointer flex justify-between" onClick={() => handleAction(() => toggleTerminal())}>
                                    <span>Toggle Terminal</span>
                                    <span className="opacity-50 text-xs text-right">Ctrl+`</span>
                                </div>
                                <div className="h-px bg-ide-border my-1" />
                                <div className="px-3 py-1.5 hover:bg-ide-primary hover:text-white rounded-sm text-sm cursor-pointer" onClick={() => handleAction(() => setFontFamily('font-fira-code'))}>Font: Fira Code {fontFamily === 'font-fira-code' && '✓'}</div>
                                <div className="px-3 py-1.5 hover:bg-ide-primary hover:text-white rounded-sm text-sm cursor-pointer" onClick={() => handleAction(() => setFontFamily('font-jetbrains-mono'))}>Font: JetBrains Mono {fontFamily === 'font-jetbrains-mono' && '✓'}</div>
                                <div className="px-3 py-1.5 hover:bg-ide-primary hover:text-white rounded-sm text-sm cursor-pointer" onClick={() => handleAction(() => setFontFamily('font-consolas'))}>Font: Consolas {fontFamily === 'font-consolas' && '✓'}</div>
                                <div className="h-px bg-ide-border my-1" />
                                <div className="px-3 py-1.5 hover:bg-ide-primary hover:text-white rounded-sm text-sm cursor-pointer text-ide-primary" onClick={() => handleAction(() => toggleClassicView())}>Switch to Classic View</div>
                            </div>
                        )}
                    </div>

                    {/* Go Menu */}
                    <div className="relative h-full flex items-center">
                        <div onClick={() => toggleMenu('Go')} className={`h-full flex items-center px-2.5 hover:bg-ide-hover cursor-pointer rounded-md transition-colors ${openMenu === 'Go' ? 'bg-ide-hover' : ''}`}>Go</div>
                        {openMenu === 'Go' && (
                            <div className="absolute top-full left-0 mt-1 w-48 bg-ide-tabbed border border-ide-border shadow-xl rounded-md overflow-hidden p-1 z-50">
                                <div className="px-3 py-1.5 hover:bg-ide-primary hover:text-white rounded-sm text-sm cursor-pointer" onClick={() => handleAction(() => cycleNextTab())}>Next Tab</div>
                                <div className="px-3 py-1.5 hover:bg-ide-primary hover:text-white rounded-sm text-sm cursor-pointer" onClick={() => handleAction(() => cyclePrevTab())}>Previous Tab</div>
                                <div className="h-px bg-ide-border my-1" />
                                <div className="px-3 py-1.5 hover:bg-ide-primary hover:text-white rounded-sm text-sm cursor-pointer" onClick={() => handleAction(() => router.push('/'))}>Home</div>
                            </div>
                        )}
                    </div>

                    {/* Terminal Menu */}
                    <div className="relative h-full flex items-center">
                        <div onClick={() => toggleMenu('Terminal')} className={`h-full flex items-center px-2.5 hover:bg-ide-hover cursor-pointer rounded-md transition-colors ${openMenu === 'Terminal' ? 'bg-ide-hover' : ''}`}>Terminal</div>
                        {openMenu === 'Terminal' && (
                            <div className="absolute top-full left-0 mt-1 w-56 bg-ide-tabbed border border-ide-border shadow-xl rounded-md overflow-hidden p-1 z-50">
                                <div className="px-3 py-1.5 hover:bg-ide-primary hover:text-white rounded-sm text-sm cursor-pointer flex justify-between" onClick={() => handleAction(() => { if (!isTerminalOpen) toggleTerminal(); })}>
                                    <span>New Terminal</span>
                                    <span className="opacity-50 text-xs">Ctrl+`</span>
                                </div>
                                <div className="px-3 py-1.5 hover:bg-ide-primary hover:text-white rounded-sm text-sm cursor-pointer text-red-400" onClick={() => handleAction(() => window.dispatchEvent(new CustomEvent('clear-terminal')))}>Clear Terminal Logs</div>
                            </div>
                        )}
                    </div>

                    {/* Help Menu */}
                    <div className="relative h-full flex items-center">
                        <div onClick={() => toggleMenu('Help')} className={`h-full flex items-center px-2.5 hover:bg-ide-hover cursor-pointer rounded-md transition-colors ${openMenu === 'Help' ? 'bg-ide-hover' : ''}`}>Help</div>
                        {openMenu === 'Help' && (
                            <div className="absolute top-full left-0 mt-1 w-48 bg-ide-tabbed border border-ide-border shadow-xl rounded-md overflow-hidden p-1 z-50">
                                <div className="px-3 py-1.5 hover:bg-ide-primary hover:text-white rounded-sm text-sm cursor-pointer" onClick={() => handleAction(() => window.location.href = 'mailto:hello@example.com')}>Contact Us</div>
                                <div className="px-3 py-1.5 hover:bg-ide-primary hover:text-white rounded-sm text-sm cursor-pointer" onClick={() => handleAction(() => alert('Resume download will be available soon!'))}>Download Resume</div>
                            </div>
                        )}
                    </div>
                </nav>
            </div>

            {/* Center: Search / Command Bar */}
            <div className="absolute left-1/2 top-[17px] -translate-x-1/2 -translate-y-1/2 w-full max-w-md hidden lg:flex pointer-events-none">
                <div onClick={() => window.dispatchEvent(new CustomEvent('open-command-palette'))} className="pointer-events-auto bg-ide-sidebar border border-ide-border rounded-md px-3 py-1 text-xs text-ide-text-muted flex items-center justify-center gap-2 w-full cursor-pointer hover:border-ide-text-muted transition-colors shadow-inner mx-4">
                    <span>Illavenil Prabhakaran&apos;s Portfolio</span>
                    <div className="flex gap-1">
                        <span className="bg-ide-bg px-1.5 py-0.5 rounded border border-ide-border">Cmd</span>
                        <span className="bg-ide-bg px-1.5 py-0.5 rounded border border-ide-border">K</span>
                    </div>
                </div>
            </div>

            {/* Right side: Window / Layout controls */}
            <div className="flex items-center gap-2 h-full text-ide-text-muted">
                <div onClick={() => setActiveSidebarMode('explorer')} className="h-full flex items-center px-2 hover:bg-ide-hover hover:text-ide-text cursor-pointer rounded-md transition-colors" title="Toggle Sidebar">
                    <LayoutPanelLeft size={16} />
                </div>
                <div
                    className={`h-full flex items-center px-2 hover:bg-ide-hover hover:text-ide-text cursor-pointer rounded-md transition-colors ${isTerminalOpen ? 'text-ide-primary' : ''}`}
                    title="Toggle Terminal"
                    onClick={() => toggleTerminal()}
                >
                    <TerminalSquare size={16} />
                </div>
            </div>

        </div>
    );
}
