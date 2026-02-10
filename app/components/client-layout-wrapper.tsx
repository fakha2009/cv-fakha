'use client'

import { useEffect } from 'react'
import { PWAInstall } from './pwa-install'

export function ClientLayoutWrapper({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
          .then((registration) => {
            console.log('SW registered: ', registration)
          })
          .catch((registrationError) => {
            console.log('SW registration failed: ', registrationError)
          })
      })
    }
  }, [])

  return (
    <>
      <PWAInstall />
      {children}
    </>
  )
}
