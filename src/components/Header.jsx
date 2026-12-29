import { STORE_LIST } from '../data/storeLayouts.js'
import { MoonIcon, SunIcon } from './Icons.jsx'

export default function Header({ storeId, onStoreChange, isDark, onToggleTheme }) {
  return (
    <header className="sticky top-0 z-10 bg-paper px-4 pt-[max(0.5rem,env(safe-area-inset-top))] pb-3">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-extrabold tracking-tight">Korb</h1>
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          className="-mr-2 grid size-12 place-items-center rounded-full active:bg-tint"
        >
          {isDark ? <SunIcon /> : <MoonIcon />}
        </button>
      </div>

      <fieldset className="mt-1 flex rounded-2xl bg-tint p-1">
        <legend className="sr-only">Store</legend>
        {STORE_LIST.map((store) => (
          <label
            key={store.id}
            className="flex min-h-12 flex-1 cursor-pointer items-center justify-center rounded-xl font-semibold text-muted has-checked:bg-ink has-checked:text-paper has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink"
          >
            <input
              type="radio"
              name="store"
              value={store.id}
              checked={store.id === storeId}
              onChange={() => onStoreChange(store.id)}
              className="sr-only"
            />
            {store.name}
          </label>
        ))}
      </fieldset>
    </header>
  )
}
