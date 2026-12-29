import { UNCATEGORIZED } from '../data/aisleDictionary.js'
import { CheckIcon, MoveIcon } from './Icons.jsx'

/** Tapping the row checks the item. The button on the right moves it to another aisle. */
export default function ItemRow({ item, onToggle, onMove }) {
  const needsAisle = item.aisle === UNCATEGORIZED && !item.checked

  return (
    <li className="flex items-center">
      <label className="flex min-h-15 min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-2xl py-2 pr-2 active:bg-tint">
        <span className="relative grid w-10 shrink-0 place-items-center">
          <input
            type="checkbox"
            checked={item.checked}
            onChange={() => onToggle(item.id)}
            className="peer size-7 cursor-pointer appearance-none rounded-full border-2 border-ink bg-paper checked:border-done checked:bg-done"
          />
          <CheckIcon className="pointer-events-none absolute hidden size-5 text-paper peer-checked:block" />
        </span>
        <span
          className={`min-w-0 flex-1 text-lg leading-snug font-medium wrap-anywhere ${
            item.checked ? 'text-muted line-through opacity-75' : ''
          }`}
        >
          {item.name}
          {item.quantity && (
            <>
              {' '}
              <span className="text-base font-normal whitespace-nowrap text-muted">{item.quantity}</span>
            </>
          )}
        </span>
      </label>

      <button
        type="button"
        onClick={() => onMove(item)}
        aria-label={`Move ${item.name} to another aisle`}
        className={
          needsAisle
            ? 'min-h-12 shrink-0 rounded-xl bg-tag px-3 font-semibold text-on-tag active:opacity-80'
            : '-mr-2 grid size-12 shrink-0 place-items-center rounded-full text-muted active:bg-tint'
        }
      >
        {needsAisle ? 'Pick aisle' : <MoveIcon className="size-5" />}
      </button>
    </li>
  )
}
