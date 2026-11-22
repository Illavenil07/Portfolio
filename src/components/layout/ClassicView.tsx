"use client";

import { useSettingsStore } from "@/store/settingsStore";
import { ArrowLeft, Github, Linkedin, Mail } from "lucide-react";

export function ClassicView() {
    const { toggleClassicView } = useSettingsStore();

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans overflow-auto selection:bg-blue-200 dark:selection:bg-blue-900/50 flex flex-col">

            {/* Header / Nav */}
            <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
                <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="font-bold text-xl tracking-tight flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white text-sm">IP</div>
                        Illavenil Prabhakaran
                    </div>
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => toggleClassicView()}
                            className="text-sm font-medium flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                        >
                            <ArrowLeft size={16} />
                            Return to IDE View
                        </button>
                    </div>
                </div>
            </header>

            <main className="flex-1 flex flex-col items-center">

                {/* Hero Section */}
                <section className="w-full max-w-5xl mx-auto px-6 py-24 md:py-32 flex flex-col-reverse md:flex-row items-center gap-12">
                    <div className="flex-1 flex flex-col gap-6">
                        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
                            Senior <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Software Engineer</span>
                        </h1>
                        <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
                            Passionate about architecting highly scalable backend systems and crafting immersive full-stack web experiences.
                            Currently building the future of video infrastructure at TikTok.
                        </p>
                        <div className="flex items-center gap-4 pt-4">
                            <a href="mailto:hello@example.com" className="flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 text-white font-medium hover:bg-blue-700 transition-transform hover:scale-105 active:scale-95">
                                <Mail size={18} />
                                Get in touch
                            </a>
                            <a href="#" className="p-3 rounded-full bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors">
                                <Github size={20} />
                            </a>
                            <a href="#" className="p-3 rounded-full bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors">
                                <Linkedin size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Image Placeholder */}
                    <div className="w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-white dark:border-slate-800 shadow-2xl overflow-hidden bg-slate-200 dark:bg-slate-800 flex items-center justify-center relative flex-shrink-0">
                        <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-cyan-400/20 mix-blend-overlay"></div>
                        <span className="text-slate-400 dark:text-slate-500 text-sm font-semibold tracking-widest uppercase">Profile Avatar</span>
                    </div>
                </section>

                {/* Divider */}
                <div className="w-full max-w-5xl px-6">
                    <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-200 dark:via-slate-800 to-transparent"></div>
                </div>

                {/* Experience Section */}
                <section className="w-full max-w-5xl mx-auto px-6 py-24">
                    <h2 className="text-3xl font-bold mb-12 flex items-center gap-4">
                        <span className="w-8 h-1 bg-blue-600 rounded-full"></span>
                        Work Experience
                    </h2>

                    <div className="flex flex-col gap-12 relative before:absolute before:inset-0 before:ml-2.5 md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-blue-600 before:via-blue-400 before:to-transparent">

                        {/* TikTok */}
                        <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                            <div className="flex items-center justify-center w-6 h-6 rounded-full border-4 border-slate-50 dark:border-slate-950 bg-blue-600 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 absolute left-0 md:left-1/2 transform -translate-x-2"></div>
                            <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)] ml-12 md:ml-0 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
                                    <h3 className="text-xl font-bold">TikTok</h3>
                                    <span className="text-sm font-medium px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full w-fit">2022 - Present</span>
                                </div>
                                <h4 className="text-lg font-medium text-slate-700 dark:text-slate-300 mb-4">Senior Software Engineer</h4>
                                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                                    Architecting core infrastructure and scalable backend services handling massive video traffic.
                                </p>
                            </div>
                        </div>

                        {/* Mouser */}
                        <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                            <div className="flex items-center justify-center w-6 h-6 rounded-full border-4 border-slate-50 dark:border-slate-950 bg-slate-300 dark:bg-slate-700 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 absolute left-0 md:left-1/2 transform -translate-x-2"></div>
                            <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)] ml-12 md:ml-0 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
                                    <h3 className="text-xl font-bold">Mouser Electronics</h3>
                                    <span className="text-sm font-medium px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-full w-fit">2020 - 2022</span>
                                </div>
                                <h4 className="text-lg font-medium text-slate-700 dark:text-slate-300 mb-4">Software Engineer II</h4>
                                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                                    Developed seamless full-stack web experiences for the global e-commerce electronics platform.
                                </p>
                            </div>
                        </div>

                    </div>
                </section>

            </main>

            {/* Footer */}
            <footer className="w-full py-8 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 mt-auto">
                <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500 dark:text-slate-400">
                    <p>© {new Date().getFullYear()} Illavenil Prabhakaran. All rights reserved.</p>
                    <p className="flex items-center gap-1">Designed by <span className="font-medium text-slate-700 dark:text-slate-300">Antigravity</span></p>
                </div>
            </footer>
        </div>
    );
}
