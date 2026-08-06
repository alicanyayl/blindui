import { useReducedMotion } from 'motion/react'
import { usePreferencesStore } from '@/app/stores/preferences'

/**
 * Combined motion preference hook.
 * Respects both the OS-level `prefers-reduced-motion` setting
 * and the user's in-app preference from the preferences store.
 *
 * @returns true if motion should be reduced
 */
export function usePrefersReducedMotion(): boolean {
  const osPreference = useReducedMotion() ?? false
  const userPreference = usePreferencesStore(
    (state) => state.prefersReducedMotion,
  )
  return osPreference || userPreference
}
