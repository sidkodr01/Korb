import { useState } from 'react'
import { PlusIcon } from './Icons.jsx'

/** Stays at the bottom edge, within thumb reach. */
export default function QuickAdd({ onAdd }) {
  const [text, setText] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    if (text.trim() === '') return
    onAdd(text)
    setText('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        aria-label="Add an item"
        placeholder="Add an item"
        enterKeyHint="done"
        autoCapitalize="off"
        autoCorrect="off"
        className="min-h-14 min-w-0 flex-1 rounded-2xl border-2 border-line bg-paper px-4 text-lg placeholder:text-muted focus:border-ink focus:outline-none"
      />
      <button
        type="submit"
        aria-label="Add"
        className="grid size-14 shrink-0 place-items-center rounded-2xl bg-ink text-paper active:opacity-80"
      >
        <PlusIcon />
      </button>
    </form>
  )
}
