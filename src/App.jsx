import { useEffect, useState } from 'react'
import AislePicker from './components/AislePicker.jsx'
import Checklist from './components/Checklist.jsx'
import Header from './components/Header.jsx'
import ListInput from './components/ListInput.jsx'
import { AISLES } from './data/aisleDictionary.js'
import { DEFAULT_STORE_ID, STORES } from './data/storeLayouts.js'
import { useLocalStorage } from './hooks/useLocalStorage.js'
import { useTheme } from './hooks/useTheme.js'
import { normalize, parseList } from './utils/parseAndSort.js'

const NOTICE_MS = 6000

const isItemList = (value) =>
  Array.isArray(value) && value.every((item) => item && typeof item.id === 'string' && typeof item.name === 'string')
const isPlainObject = (value) => typeof value === 'object' && !Array.isArray(value)

/** Re-parse the edited text, but keep checks and chosen aisles for lines that did not change. */
function mergeEdits(text, currentItems, overrides) {
  const remaining = [...currentItems]
  return parseList(text, overrides).map((parsed) => {
    const index = remaining.findIndex((item) => item.raw === parsed.raw)
    return index === -1 ? parsed : remaining.splice(index, 1)[0]
  })
}

export default function App() {
  const [items, setItems] = useLocalStorage('korb:items', [], isItemList)
  const [storeId, setStoreId] = useLocalStorage('korb:store', DEFAULT_STORE_ID, (id) => Object.hasOwn(STORES, id))
  const [overrides, setOverrides] = useLocalStorage('korb:overrides', {}, isPlainObject)
  const [draft, setDraft] = useLocalStorage('korb:draft', '', (value) => typeof value === 'string')
  const [isEditing, setIsEditing] = useLocalStorage('korb:editing', true, (value) => typeof value === 'boolean')
  const [isDark, toggleTheme] = useTheme()
  const [itemToMove, setItemToMove] = useState(null)
  const [notice, setNotice] = useState(null)

  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(null), NOTICE_MS)
    return () => clearTimeout(timer)
  }, [notice])

  const sortList = () => {
    setItems(mergeEdits(draft, items, overrides))
    setIsEditing(false)
    window.scrollTo(0, 0)
  }

  const editList = () => {
    setDraft(items.map((item) => item.raw).join('\n'))
    setNotice(null)
    setIsEditing(true)
    window.scrollTo(0, 0)
  }

  const toggleItem = (id) =>
    setItems((current) => current.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item)))

  const addItems = (text) => {
    const added = parseList(text, overrides)
    if (added.length === 0) return
    setItems((current) => [...current, ...added])
    setNotice({
      text: added.length === 1 ? `${added[0].name} added to ${AISLES[added[0].aisle].en}` : `${added.length} items added`,
    })
  }

  const moveItem = (item, aisle) => {
    setItems((current) => current.map((other) => (other.id === item.id ? { ...other, aisle } : other)))
    // Remember the choice, so the same item lands in the right aisle on the next list.
    const key = normalize(item.name)
    if (key) setOverrides((current) => ({ ...current, [key]: aisle }))
    setItemToMove(null)
    setNotice({ text: `${item.name} moved to ${AISLES[aisle].en}` })
  }

  const clearChecked = () => {
    const cleared = items.filter((item) => item.checked)
    setItems((current) => current.filter((item) => !item.checked))
    setNotice({
      text: `${cleared.length} ${cleared.length === 1 ? 'item' : 'items'} cleared`,
      onUndo: () => {
        setItems((current) => [...cleared, ...current])
        setNotice(null)
      },
    })
  }

  return (
    <div className="mx-auto flex min-h-dvh max-w-lg flex-col">
      <Header storeId={storeId} onStoreChange={setStoreId} isDark={isDark} onToggleTheme={toggleTheme} />

      {isEditing ? (
        <ListInput
          draft={draft}
          onDraftChange={setDraft}
          onSort={sortList}
          onCancel={items.length > 0 ? () => setIsEditing(false) : undefined}
        />
      ) : (
        <Checklist
          items={items}
          storeId={storeId}
          notice={notice}
          onToggle={toggleItem}
          onMove={setItemToMove}
          onAdd={addItems}
          onEdit={editList}
          onClearChecked={clearChecked}
        />
      )}

      {itemToMove && (
        <AislePicker item={itemToMove} storeId={storeId} onPick={moveItem} onClose={() => setItemToMove(null)} />
      )}
    </div>
  )
}
