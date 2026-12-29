import { useLayoutEffect, useState } from 'react'

const KEY = 'korb:theme' // also read by the inline script in index.html

/** Follows the phone's setting until the user picks a theme, then remembers the choice. */
export function useTheme() {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'))

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    const paper = getComputedStyle(document.documentElement).getPropertyValue('--color-paper').trim()
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', paper)
  }, [isDark])

  const toggleTheme = () => {
    const next = !isDark
    setIsDark(next)
    try {
      localStorage.setItem(KEY, next ? 'dark' : 'light')
    } catch {
      // Not saved, but the switch still works for this visit.
    }
  }

  return [isDark, toggleTheme]
}
