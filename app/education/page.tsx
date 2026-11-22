"use client";

import { useEffect, useState } from 'react';

interface EducationItem {
    degree: string;
    institution: string;
    cgpa: number;
    details: string;
}

export default function Education() {
    const [education, setEducation] = useState<EducationItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;
        fetch('/api/education')
            .then(res => res.json())
            .then(data => {
                if (isMounted) {
                    setEducation(data);
                    setLoading(false);
                }
            })
            .catch(console.error);
        return () => { isMounted = false; };
    }, []);

    return (
        <div className="p-8 max-w-4xl font-sans min-h-full">
            <div className="flex items-center gap-2 mb-8 border-b border-ide-border pb-4">
                <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                    Education
                </h1>
            </div>

            <div className="prose dark:prose-invert max-w-none space-y-10">
                {loading ? (
                    <p className="text-ide-text-muted italic animate-pulse">Loading education data...</p>
                ) : (
                    education.map((item, index) => (
                        <div key={index} className={`relative pl-6 border-l-[3px] ${index % 2 === 0 ? 'border-ide-primary before:bg-ide-primary' : 'border-ide-border before:bg-ide-border'} before:content-[''] before:absolute before:w-3 before:h-3 before:rounded-full before:-left-[8px] before:top-2 hover:bg-ide-hover/50 p-4 rounded-r-lg transition-colors`}>
                            <h2 className="text-2xl font-semibold text-ide-text mb-2 tracking-tight">{item.degree}</h2>
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between text-ide-text-muted mb-3 gap-2">
                                <span className="font-medium text-lg">{item.institution}</span>
                                <span className="font-mono bg-ide-tabbed/80 px-2.5 py-1 rounded text-sm border border-ide-border shadow-sm text-green-600 dark:text-green-400 font-bold">CGPA: {item.cgpa}</span>
                            </div>
                            {item.details && (
                                <p className="text-ide-text mt-2 italic text-sm">
                                    {item.details}
                                </p>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
