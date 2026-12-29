import { useEffect, useRef } from 'react'
import { AISLES, UNCATEGORIZED } from '../data/aisleDictionary.js'
import { getAisleOrder } from '../data/storeLayouts.js'

/** Bottom sheet. A native <dialog> handles focus, Escape and the Android back gesture. */
export default function AislePicker({ item, storeId, onPick, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog.open) dialog.showModal()
  }, [])

  const aisles = getAisleOrder(storeId)
    .filter((id) => id !== UNCATEGORIZED)
    .map((id) => AISLES[id])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="picker-title"
      onClose={onClose}
      onClick={(event) => event.target === dialogRef.current && dialogRef.current.close()}
      className="mx-auto mt-auto mb-0 max-h-[85dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-paper text-ink backdrop:bg-black/60"
    >
      <div className="p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <h2 id="picker-title" className="px-1 text-xl font-extrabold tracking-tight wrap-anywhere">
          Where is {item.name}?
        </h2>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {aisles.map((aisle) => {
            const isCurrent = aisle.id === item.aisle
            return (
              <button
                key={aisle.id}
                type="button"
                aria-pressed={isCurrent}
                onClick={() => onPick(item, aisle.id)}
                className={`flex min-h-16 items-center gap-3 rounded-2xl px-3 text-left leading-tight font-semibold active:opacity-80 ${
                  isCurrent ? 'bg-ink text-paper' : 'bg-tint'
                }`}
              >
                <span aria-hidden="true" className="text-2xl">
                  {aisle.emoji}
                </span>
                {aisle.en}
              </button>
            )
          })}
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current.close()}
          className="mt-2 min-h-14 w-full rounded-2xl text-lg font-semibold active:bg-tint"
        >
          Cancel
        </button>
      </div>
    </dialog>
  )
}
