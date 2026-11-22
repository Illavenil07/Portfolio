export default function Home() {
  return (
    <div className="p-8 max-w-4xl font-sans min-h-full">
      <h1 className="text-4xl font-bold mb-6 pb-4 border-b border-ide-border">
        Illavenil Prabhakaran
      </h1>

      <div className="prose dark:prose-invert max-w-none">
        <p className="text-lg leading-relaxed text-ide-text-muted mb-8">
          <strong className="text-ide-text font-semibold">Senior Software Engineer</strong> with 3+ years of experience developing high-concurrency systems and distributed data pipelines. Expert in building scalable Go, C#, and Java-based backends, alongside performant Node.js and React ecosystems.
        </p>

        <div className="bg-ide-tabbed rounded-lg border border-ide-border overflow-hidden">
          <div className="bg-ide-sidebar border-b border-ide-border px-4 py-2 flex items-center">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
            </div>
            <span className="ml-4 text-xs font-mono text-ide-text-muted">README.md</span>
          </div>
          <div className="p-6">
            <h2 className="text-xl font-semibold text-ide-text mb-4">About This Portfolio</h2>
            <p className="text-ide-text-muted mb-4">
              Welcome to my interactive portfolio! I&apos;ve designed this experience to mimic a modern IDE (like VS Code or Cursor).
            </p>
            <ul className="list-disc list-inside text-ide-text-muted space-y-3 mt-4 marker:text-ide-primary">
              <li>Use the <strong className="text-ide-text">Sidebar</strong> to navigate between different &quot;files&quot; containing my details.</li>
              <li>Press <kbd className="bg-ide-sidebar px-2 py-1 rounded border border-ide-border text-xs mx-1 font-mono text-ide-text shadow-sm">Cmd/Ctrl + K</kbd> to open the Command Palette.</li>
              <li>Click the tabs above to switch files or close them.</li>
              <li>Toggle Dark/Light theme in the bottom right corner of the Status Bar.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
