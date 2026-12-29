const PLACEHOLDER = `2x Milch
200g butter
Vollkornbrot, eggs, Tomaten
1,5 l Cola`

export default function ListInput({ draft, onDraftChange, onSort, onCancel }) {
  const isEmpty = draft.trim() === ''

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!isEmpty) onSort()
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-1 flex-col px-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
    >
      <label htmlFor="list" className="mt-2 text-2xl font-extrabold tracking-tight">
        What do you need?
      </label>
      <p id="list-help" className="mt-1 text-muted">
        One item per line, or separated by commas. English and German both work.
      </p>

      <textarea
        id="list"
        aria-describedby="list-help"
        value={draft}
        onChange={(event) => onDraftChange(event.target.value)}
        placeholder={PLACEHOLDER}
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck="false"
        className="mt-4 min-h-56 flex-1 resize-none rounded-2xl border-2 border-line bg-paper p-4 text-lg leading-relaxed placeholder:text-muted/70 focus:border-ink focus:outline-none"
      />

      <div className="mt-4 flex gap-3">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="min-h-14 rounded-2xl px-5 text-lg font-semibold active:bg-tint"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={isEmpty}
          className="min-h-14 flex-1 rounded-2xl bg-ink text-lg font-bold text-paper active:opacity-80 disabled:bg-tint disabled:text-muted"
        >
          Sort List
        </button>
      </div>
    </form>
  )
}
