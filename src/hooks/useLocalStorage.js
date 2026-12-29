import { useEffect, useState } from 'react'

/**
 * useState that survives a reload. `isValid` rejects damaged or outdated data, so a bad
 * entry falls back to `initialValue` instead of crashing the app.
 */
export function useLocalStorage(key, initialValue, isValid = () => true) {
  const [value, setValue] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(key))
      return stored !== null && isValid(stored) ? stored : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage is full or blocked (private mode). The app still works for this visit.
    }
  }, [key, value])

  return [value, setValue]
}
