"use client";

import { usePathname, useRouter } from 'next/navigation';
import { useTabStore } from '@/store/tabStore';
import { X, Info, FileText, FileCode2, FileJson } from 'lucide-react';
import { motion } from 'framer-motion';

const getFileIcon = (name: string) => {
    if (name.endsWith('.md')) {
        if (name === 'README.md') return <Info size={14} className="text-blue-400" />;
        return <FileText size={14} className="text-gray-400" />;
    }
    if (name.endsWith('.ts')) return <FileCode2 size={14} className="text-blue-500" />;
    if (name.endsWith('.json')) return <FileJson size={14} className="text-yellow-400" />;
    return <FileText size={14} className="text-gray-400" />;
};

export function EditorTabs() {
    const { tabs, removeTab, activeTabId, setActiveTab } = useTabStore();
    const router = useRouter();
    const pathname = usePathname();

    const handleClose = (e: React.MouseEvent, id: string) => {
        e.stopPropagation();
        const newPath = removeTab(id, pathname);
        if (newPath) {
            router.push(newPath);
        }
    };

    const handleClick = (id: string) => {
        setActiveTab(id);
        router.push(id);
    };

    return (
        <div className="flex flex-row bg-ide-tabbed overflow-x-auto h-[35px] flex-shrink-0 no-scrollbar select-none">
            {tabs.map((tab) => {
                const isActive = activeTabId === tab.id || pathname === tab.id;

                return (
                    <div
                        key={tab.id}
                        onClick={() => handleClick(tab.id)}
                        className={`
              group relative flex items-center h-full px-4 min-w-[120px] max-w-[200px] cursor-pointer border-r border-ide-border
              ${isActive ? 'bg-ide-active-tab text-ide-text' : 'bg-transparent text-ide-text-muted hover:bg-ide-hover'}
            `}
                    >
                        {isActive && (
                            <motion.div
                                layoutId="activeTabBadge"
                                className="absolute top-0 left-0 w-full h-[2px] bg-ide-primary"
                                initial={false}
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            />
                        )}
                        <div className="mr-2 opacity-80">{getFileIcon(tab.name)}</div>
                        <span className="text-[13px] mr-2 truncate font-sans">
                            {tab.name}
                        </span>
                        <button
                            onClick={(e) => handleClose(e, tab.id)}
                            className={`ml-auto p-[2px] rounded-md opacity-0 group-hover:opacity-100 hover:bg-black/10 dark:hover:bg-white/10 ${isActive ? 'opacity-100' : ''}`}
                        >
                            <X size={14} />
                        </button>
                    </div>
                );
            })}
        </div>
    );
}
