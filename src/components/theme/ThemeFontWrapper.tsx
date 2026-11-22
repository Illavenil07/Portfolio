"use client";

import { useSettingsStore } from "@/store/settingsStore";
import { ReactNode, useEffect, useState } from "react";

export function ThemeFontWrapper({ children }: { children: ReactNode }) {
    const { fontFamily } = useSettingsStore();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setMounted(true);
        }, 0);
        return () => clearTimeout(timer);
    }, []);

    // Prevent hydration mismatch
    const currentFont = mounted ? fontFamily : "font-fira-code";

    return (
        <div className={`flex flex-col flex-1 overflow-hidden h-full w-full ${currentFont}`}>
            {children}
        </div>
    );
}
