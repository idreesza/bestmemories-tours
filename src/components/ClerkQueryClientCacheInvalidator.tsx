import { useClerk } from '@clerk/react'
import { useQueryClient } from '@tanstack/react-query'
import { useEffect, useRef } from 'react'

export function ClerkQueryClientCacheInvalidator() {
  const { addListener } = useClerk()
  const queryClient = useQueryClient()
  const previousUserId = useRef<string | null | undefined>(undefined)

  useEffect(() => {
    const unsubscribe = addListener(({ user }) => {
      const userId = user?.id ?? null
      if (
        previousUserId.current !== undefined &&
        previousUserId.current !== userId
      ) {
        queryClient.clear()
      }
      previousUserId.current = userId
    })
    return unsubscribe
  }, [addListener, queryClient])

  return null
}