import { UNCATEGORIZED } from '../data/aisleDictionary.js'
import { CheckIcon } from './Icons.jsx'
import ItemRow from './ItemRow.jsx'

/** One stop on the walk through the store. The line behind the checkboxes is the route. */
export default function AisleSection({ aisle, stop, onToggle, onMove }) {
  const isUnknown = aisle.id === UNCATEGORIZED
  const isDone = aisle.items.every((item) => item.checked)
  // Array sort is stable, so items keep their order apart from checked ones sinking.
  const items = [...aisle.items].sort((a, b) => Number(a.checked) - Number(b.checked))

  const marker = isUnknown
    ? 'bg-tag text-on-tag'
    : isDone
      ? 'bg-done text-paper'
      : 'bg-ink text-paper'

  return (
    <section aria-labelledby={`aisle-${aisle.id}`} className="relative pb-4">
      {!isUnknown && (
        <div
          aria-hidden="true"
          className={`absolute ${stop === 1 ? 'top-5' : 'top-0'} bottom-0 left-[19px] w-0.5 ${isDone ? 'bg-done' : 'bg-line'}`}
        />
      )}

      <div className="relative flex items-center gap-3 py-1">
        <span className={`grid size-10 shrink-0 place-items-center rounded-full text-lg font-extrabold ${marker}`}>
          {isUnknown ? '?' : isDone ? <CheckIcon className="size-6" /> : stop}
        </span>
        <div className="min-w-0">
          <h2 id={`aisle-${aisle.id}`} className="text-lg leading-tight font-extrabold tracking-tight">
            {aisle.en}
          </h2>
          <p lang="de" className="text-sm text-muted">
            {aisle.de}
          </p>
        </div>
      </div>

      <ul className="relative">
        {items.map((item) => (
          <ItemRow key={item.id} item={item} onToggle={onToggle} onMove={onMove} />
        ))}
      </ul>
    </section>
  )
}
