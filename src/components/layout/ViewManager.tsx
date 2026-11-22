"use client";

import { useSettingsStore } from "@/store/settingsStore";
import { ClassicView } from "./ClassicView";
import { Header } from "./Header";
import { ActivityBar } from "./ActivityBar";
import { Sidebar } from "./Sidebar";
import { EditorTabs } from "./EditorTabs";
import { TerminalPanel } from "./TerminalPanel";
import { StatusBar } from "./StatusBar";
import { CommandPalette } from "./CommandPalette";
import { ReactNode } from "react";
import { ThemeFontWrapper } from "../theme/ThemeFontWrapper";

export function ViewManager({ children }: { children: ReactNode }) {
    const { isClassicView } = useSettingsStore();

    if (isClassicView) {
        return <ClassicView />;
    }

    return (
        <ThemeFontWrapper>
            <Header />
            <div className="flex flex-1 overflow-hidden">
                <ActivityBar />
                <Sidebar />
                <div className="flex flex-1 flex-col overflow-hidden bg-ide-bg border-l border-ide-border relative">
                    <EditorTabs />
                    <div className="flex-1 flex flex-col min-h-0 overflow-hidden relative">
                        <main className="flex-1 overflow-auto bg-ide-bg text-ide-text min-h-0 relative z-10 w-full h-full">
                            {children}
                        </main>
                    </div>
                    <TerminalPanel />
                </div>
            </div>
            <StatusBar />
            <CommandPalette />
        </ThemeFontWrapper>
    );
}
