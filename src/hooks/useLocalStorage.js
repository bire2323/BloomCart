import { useEffect, useState } from 'react'

function useLocalStorage(key, initialValue, normalize) {
  // Read once on mount; fall back to initialValue when storage is missing/invalid.
  const [value, setValue] = useState(() => {
    if (typeof window === 'undefined') return initialValue
    try {
      const stored = window.localStorage.getItem(key)
      if (stored === null) return initialValue
      const parsed = JSON.parse(stored)
      return typeof normalize === 'function' ? normalize(parsed) : parsed
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Ignore write errors (e.g. private mode quota); the app still works in-memory.
    }
  }, [key, value])

  return [value, setValue]
}

export default useLocalStorage
