"use client";

import { PrismLight as SyntaxHighlighter } from 'react-syntax-highlighter';
import json from 'react-syntax-highlighter/dist/esm/languages/prism/json';
import { vs, vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

SyntaxHighlighter.registerLanguage('json', json);

export default function Skills() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [jsonString, setJsonString] = useState<string>('{ "status": "Loading skills data..." }');

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);

    let isMounted = true;
    fetch('/api/skills')
      .then(res => res.json())
      .then(data => {
        if (isMounted) {
          setJsonString(JSON.stringify(data, null, 2));
        }
      })
      .catch(console.error);

    return () => {
      clearTimeout(timer);
      isMounted = false;
    };
  }, []);

  const highlightStyle = mounted && theme === 'light' ? vs : vscDarkPlus;
  const bgClass = mounted && theme === 'light' ? "bg-white text-black" : "bg-[#1e1e1e] text-white";

  return (
    <div className={`flex flex-col w-full h-full min-h-full ${bgClass} transition-colors`}>
      <div className="w-full text-base flex-1 overflow-auto">
        {mounted && (
          <SyntaxHighlighter
            language="json"
            style={highlightStyle}
            customStyle={{
              margin: 0,
              padding: '2rem 1rem',
              background: 'transparent',
              fontSize: '14px',
              fontFamily: 'inherit',
            }}
            showLineNumbers={true}
            lineNumberStyle={{ minWidth: '3em', paddingRight: '1em', color: mounted && theme === 'light' ? '#237893' : '#858585', textAlign: 'right' }}
          >
            {jsonString}
          </SyntaxHighlighter>
        )}
      </div>
    </div>
  );
}
