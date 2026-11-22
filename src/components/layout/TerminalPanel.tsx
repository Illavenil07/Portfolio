"use client";

import { useTabStore } from "@/store/tabStore";
import { X, Trash2 } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function TerminalPanel() {
  const { isTerminalOpen, toggleTerminal } = useTabStore();
  const [logs, setLogs] = useState([
    { text: "Starting Antigravity Developer Portfolio...", type: "system", time: new Date().toLocaleTimeString() },
    { text: "Compiled /api/experience successfully", type: "success", time: new Date().toLocaleTimeString() },
    { text: "Ready in 1432ms", type: "system", time: new Date().toLocaleTimeString() },
  ]);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs, isTerminalOpen]);

  const handleCommand = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && input.trim()) {
      const newTime = new Date().toLocaleTimeString();
      setLogs(prev => [...prev, { text: `illav@portfolio ~$ ${input}`, type: "command", time: newTime }]);

      let response = "";
      const cmd = input.trim().toLowerCase();

      if (cmd === 'clear') {
        setLogs([]);
        setInput("");
        return;
      } else if (cmd === 'whoami') {
        response = "illavenil_prabhakaran - Senior Software Engineer";
      } else if (cmd === 'date') {
        response = new Date().toString();
      } else if (cmd === 'ls') {
        response = "README.md   education.md   experience.ts   skills.json   app/";
      } else if (cmd.startsWith('npm')) {
        response = "This is a simulated terminal. NPM bounds are scoped securely.";
      } else {
        response = `bash: ${cmd}: command not found`;
      }

      setLogs(prev => [...prev, { text: response, type: "output", time: newTime }]);
      setInput("");
    }
  };

  return (
    <AnimatePresence>
      {isTerminalOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 250, opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ type: "tween", duration: 0.2 }}
          className="border-t border-ide-border bg-ide-bg flex flex-col flex-shrink-0 z-30 font-mono w-full"
        >
          {/* Terminal Tabs / Actions */}
          <div className="h-[35px] flex items-center justify-between px-4 border-b border-ide-border select-none uppercase tracking-wider text-[11px] font-sans text-ide-text-muted">
            <div className="flex gap-4 h-full">
              <div className="h-full flex items-center border-b-[2px] border-transparent cursor-pointer hover:text-ide-text">PROBLEMS</div>
              <div className="h-full flex items-center border-b-[2px] border-transparent cursor-pointer hover:text-ide-text">OUTPUT</div>
              <div className="h-full flex items-center border-b-[2px] border-transparent cursor-pointer hover:text-ide-text">DEBUG CONSOLE</div>
              <div className="h-full flex items-center border-b-[2px] border-ide-primary text-ide-text cursor-pointer">TERMINAL</div>
              <div className="h-full flex items-center border-b-[2px] border-transparent cursor-pointer hover:text-ide-text">PORTS</div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => setLogs([])} className="hover:bg-ide-hover p-1 rounded transition-colors" title="Clear Terminal">
                <Trash2 size={14} />
              </button>
              <button onClick={toggleTerminal} className="hover:bg-ide-hover p-1 rounded transition-colors" title="Close Panel">
                <X size={14} />
              </button>
            </div>
          </div>

          {/* Terminal Content */}
          <div className="flex-1 overflow-y-auto p-4 text-[13px] leading-relaxed">
            {logs.map((log, i) => (
              <div key={i} className="mb-1 flex">
                <span className="text-ide-text-muted opacity-50 mr-3 hidden sm:inline-block">[{log.time}]</span>
                <span className={`
                  ${log.type === 'system' ? 'text-blue-400' : ''}
                  ${log.type === 'success' ? 'text-green-400' : ''}
                  ${log.type === 'command' ? 'text-yellow-400' : ''}
                  ${log.type === 'output' ? 'text-ide-text' : ''}
                `}>
                  {log.text}
                </span>
              </div>
            ))}

            <div className="flex items-center mt-2 group">
              <span className="text-green-400 mr-2 flex-shrink-0">illav@portfolio ~$</span>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleCommand}
                className="bg-transparent border-none outline-none text-ide-text flex-1 caret-ide-text"
                autoFocus
              />
            </div>
            <div ref={bottomRef} className="h-4" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
