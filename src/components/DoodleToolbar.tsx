import type { DoodleTool } from '../lib/doodleCanvas'

interface DoodleToolbarProps {
  tool: DoodleTool
  onSelectTool: (tool: DoodleTool) => void
  onClear: () => void
}

export function DoodleToolbar({ tool, onSelectTool, onClear }: DoodleToolbarProps) {
  return (
    <div role="group" aria-label="Drawing tools" className="pointer-events-auto fixed bottom-5 right-5 z-20 flex gap-1 rounded-full border border-line bg-surface p-1 font-mono text-xs shadow-sm">
      {(['pencil', 'eraser'] as const).map((option) => (
        <button
          key={option}
          type="button"
          aria-label={option === 'pencil' ? 'Pencil' : 'Eraser'}
          aria-pressed={tool === option}
          onClick={() => onSelectTool(option)}
          className={`min-h-11 rounded-full px-3 transition-colors hover:text-accent ${tool === option ? 'bg-background text-accent' : 'text-muted'}`}
        >
          {option === 'pencil' ? 'Pencil' : 'Eraser'}
        </button>
      ))}
      <button type="button" aria-label="Clear drawing" onClick={onClear} className="min-h-11 rounded-full px-3 text-muted transition-colors hover:text-accent">Clear</button>
    </div>
  )
}