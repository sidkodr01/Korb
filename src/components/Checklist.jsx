import { UNCATEGORIZED } from '../data/aisleDictionary.js'
import { groupByAisle } from '../utils/parseAndSort.js'
import AisleSection from './AisleSection.jsx'
import QuickAdd from './QuickAdd.jsx'

export default function Checklist({ items, storeId, notice, onToggle, onMove, onAdd, onEdit, onClearChecked }) {
  const aisles = groupByAisle(items, storeId)
  const stops = aisles.filter((aisle) => aisle.id !== UNCATEGORIZED).map((aisle) => aisle.id)
  const checkedCount = items.filter((item) => item.checked).length

  return (
    <>
      <main className="flex-1 px-4 pb-6">
        <div className="mb-3 flex min-h-12 items-center justify-between gap-2 whitespace-nowrap">
          <p className="font-semibold" aria-live="polite">
            {items.length > 0 && `${checkedCount} of ${items.length}`}
            <span className="sr-only"> items in the cart</span>
          </p>
          <div className="-mr-3 flex">
            {checkedCount > 0 && (
              <button
                type="button"
                onClick={onClearChecked}
                className="min-h-12 rounded-xl px-3 font-semibold underline underline-offset-4 active:bg-tint"
              >
                Clear Checked
              </button>
            )}
            <button
              type="button"
              onClick={onEdit}
              className="min-h-12 rounded-xl px-3 font-semibold underline underline-offset-4 active:bg-tint"
            >
              Edit List
            </button>
          </div>
        </div>

        {items.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-xl font-extrabold tracking-tight">Your list is empty</p>
            <p className="mt-1 text-balance text-muted">Add an item below, or tap Edit List to paste a new one.</p>
          </div>
        )}

        {aisles.map((aisle) => (
          <AisleSection
            key={aisle.id}
            aisle={aisle}
            stop={stops.indexOf(aisle.id) + 1}
            onToggle={onToggle}
            onMove={onMove}
          />
        ))}
      </main>

      <footer className="sticky bottom-0 bg-paper px-4 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div role="status">
          {notice && (
            <div className="mb-2 flex min-h-12 items-center justify-between gap-3 rounded-2xl bg-tint pr-1 pl-4">
              <span className="min-w-0 py-2 leading-snug wrap-anywhere">{notice.text}</span>
              {notice.onUndo && (
                <button
                  type="button"
                  onClick={notice.onUndo}
                  className="min-h-12 shrink-0 rounded-xl px-3 font-bold underline underline-offset-4"
                >
                  Undo
                </button>
              )}
            </div>
          )}
        </div>
        <QuickAdd onAdd={onAdd} />
      </footer>
    </>
  )
}
