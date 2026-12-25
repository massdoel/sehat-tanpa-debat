'use client'

import { useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('light')

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('theme')
    const initialTheme: Theme = savedTheme === 'dark' ? 'dark' : 'light'

    document.documentElement.dataset.theme = initialTheme

    const updateTimer = window.setTimeout(() => {
      setTheme(initialTheme)
    }, 0)

    return () => window.clearTimeout(updateTimer)
  }, [])

  function toggleTheme() {
    const nextTheme: Theme = theme === 'light' ? 'dark' : 'light'

    setTheme(nextTheme)
    document.documentElement.dataset.theme = nextTheme
    window.localStorage.setItem('theme', nextTheme)
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Aktifkan mode ${theme === 'light' ? 'gelap' : 'terang'}`}
      aria-pressed={theme === 'dark'}
      title={`Mode ${theme === 'light' ? 'Light' : 'Dark'} aktif`}
      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md border border-[#e8cbc5] bg-white px-3 py-2 text-xs font-semibold text-[#5b3933] transition-colors hover:bg-[#fff0f0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#850018]"
    >
      {theme === 'light' ? (
        <>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
            <path strokeLinecap="round" d="M12 3v2m0 14v2M3 12h2m14 0h2M5.64 5.64l1.42 1.42m9.88 9.88 1.42 1.42m0-12.72-1.42 1.42m-9.88 9.88-1.42 1.42" />
            <circle cx="12" cy="12" r="4" />
          </svg>
          <span>Light</span>
        </>
      ) : (
        <>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z" />
          </svg>
          <span>Dark</span>
        </>
      )}
    </button>
  )
}
