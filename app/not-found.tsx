'use client'

import { useEffect } from 'react'

export default function NotFound() {
  useEffect(() => {
    const path = window.location.pathname.replace(/^\//, '') || 'inicio'
    window.location.replace('/#/' + path)
  }, [])

  return (
    <div className="flex min-h-dvh items-center justify-center">
      <p>Volviendo a Teoric...</p>
    </div>
  )
}
