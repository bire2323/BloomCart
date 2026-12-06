import { createContext, useContext } from 'react'

// Shared store (cart, wishlist, search, category, cart drawer state).
// The state itself lives in App so there is a single source of truth.
export const StoreContext = createContext(null)

export function useStore() {
  const value = useContext(StoreContext)
  if (!value) {
    throw new Error('useStore must be used within a StoreContext provider')
  }
  return value
}
