"use client";

import { useEffect, useState } from 'react';
import { Command } from 'cmdk';
import { useRouter } from 'next/navigation';
import { useTabStore } from '@/store/tabStore';
import { FileCode2, FileJson, FileText, Info } from 'lucide-react';

const FILES = [
    { id: '/', name: 'README.md', icon: Info, color: 'text-blue-400' },
    { id: '/education', name: 'education.md', icon: FileText, color: 'text-gray-400' },
    { id: '/experience', name: 'experience.ts', icon: FileCode2, color: 'text-blue-500' },
    { id: '/skills', name: 'skills.json', icon: FileJson, color: 'text-yellow-400' },
];

export function CommandPalette() {
    const [open, setOpen] = useState(false);
    const router = useRouter();
    const addTab = useTabStore(state => state.addTab);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                setOpen((open) => !open);
            }
        };

        const handleCustomEvent = () => setOpen(true);

        document.addEventListener('keydown', handleKeyDown);
        window.addEventListener('open-command-palette', handleCustomEvent);

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('open-command-palette', handleCustomEvent);
        };
    }, []);

    const handleSelect = (file: typeof FILES[0]) => {
        setOpen(false);
        addTab({ id: file.id, name: file.name, icon: file.name.split('.')[1] || 'txt' });
        router.push(file.id);
    };

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-50 bg-black/40 flex items-start justify-center pt-[15vh]"
            onClick={() => setOpen(false)}
        >
            <div
                className="bg-ide-bg border border-ide-border rounded-lg shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col"
                onClick={(e) => e.stopPropagation()}
            >
                <Command label="Command Palette" className="flex flex-col h-full bg-ide-bg text-ide-text w-full">
                    <div className="flex items-center border-b border-ide-border px-4 py-1">
                        <Command.Input
                            autoFocus
                            placeholder="Search files by name..."
                            className="w-full bg-transparent border-none py-3 text-lg outline-none placeholder:text-ide-text-muted text-ide-text"
                            onKeyDown={(e) => {
                                if (e.key === 'Escape') setOpen(false);
                            }}
                        />
                    </div>
                    <Command.List className="max-h-[300px] overflow-y-auto p-2 cursor-pointer w-full">
                        <Command.Empty className="py-6 text-center text-sm text-ide-text-muted font-sans">No files found.</Command.Empty>

                        <Command.Group heading="Files" className="text-xs font-semibold text-ide-text-muted px-2 py-2 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1 [&_[cmdk-group-heading]]:mb-2 text-left font-sans">
                            {FILES.map((file) => {
                                const Icon = file.icon;
                                return (
                                    <Command.Item
                                        key={file.id}
                                        onSelect={() => handleSelect(file)}
                                        className="flex items-center px-4 py-3 text-sm rounded-md aria-selected:bg-ide-primary aria-selected:text-white group hover:bg-ide-hover hover:text-ide-text font-mono"
                                    >
                                        <Icon size={16} className={`mr-3 group-aria-selected:text-white ${file.color}`} />
                                        {file.name}
                                    </Command.Item>
                                );
                            })}
                        </Command.Group>
                    </Command.List>
                </Command>
            </div>
        </div>
    );
}
