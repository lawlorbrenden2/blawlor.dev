export function EngineeringDrawer({ notes }: { notes: readonly string[] }) {
  return (
    <details className="mt-8 rounded-xl border border-line bg-surface">
      <summary className="cursor-pointer px-6 py-5 font-mono text-sm font-medium">How I Built This</summary>
      <ol className="space-y-4 border-t border-line px-6 py-6 text-sm leading-7 text-muted">
        {notes.map((note, index) => <li key={note}><span className="mr-3 font-mono text-accent">{String(index + 1).padStart(2, '0')}.</span>{note}</li>)}
      </ol>
    </details>
  )
}