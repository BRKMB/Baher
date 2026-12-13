import { useState, type ReactNode } from 'react'
import { Snowflake } from 'lucide-react'
import { useI18n } from '../i18n/LanguageContext'

const STORAGE_KEY = 'salute21-christmas'

function readPreference() {
  try {
    return localStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

function ChristmasTree() {
  return (
    <svg width="36" height="36" viewBox="0 0 40 40" aria-hidden>
      <path fill="#e9bd6d" d="M18 30h4v7h-4z" />
      <path fill="#499975" stroke="#afe0b6" strokeLinejoin="round"
        d="M20 7 11 19l4-1-7 9 5-1-7 8q14-3 28 0l-7-8 5 1-7-9 4 1z" />
      <path fill="none" stroke="#ffe195" strokeWidth="1.4" d="M14 17q3 4 12 4m-15 5q8 3 17-1" />
      <path fill="#ffdf87" d="m20 0 1.8 4 4.2.4-3.2 2.8.9 4.2L20 9l-3.7 2.4.9-4.2L14 4.4l4.2-.4z" />
      <g fill="#d83d40" stroke="#ffb498" strokeWidth=".6">
        <circle cx="22" cy="16" r="2" />
        <circle cx="16" cy="23" r="2" />
        <circle cx="25" cy="29" r="2" />
      </g>
    </svg>
  )
}

function Ornaments() {
  return (
    <svg viewBox="0 0 160 198" className="christmas-ornaments" fill="none">
      <defs>
        <radialGradient id="ruby" cx="32%" cy="25%" r="76%">
          <stop stopColor="#ffad90" />
          <stop offset=".35" stopColor="#d33837" />
          <stop offset=".9" stopColor="#760f22" />
          <stop offset="1" stopColor="#b13f39" />
        </radialGradient>
        <radialGradient id="champagne" cx="32%" cy="25%" r="76%">
          <stop stopColor="#fffbeb" />
          <stop offset=".55" stopColor="#f0cd82" />
          <stop offset="1" stopColor="#986327" />
        </radialGradient>
      </defs>
      <g stroke="#e3c481">
        <path d="M30 0v74m49-74v133m53-133v67" />
        <path fill="#e3c481" d="M26 74h8v5h-8zm47 59h12v7H73z" />
        <circle cx="30" cy="96" r="18" fill="url(#champagne)" />
        <circle cx="79" cy="166" r="27" fill="url(#ruby)" />
        <path d="M53 160q26 9 52 0m-52 11q26 9 52 0" />
      </g>
      <path fill="#ffe2a0" d="m132 63 4 17 15 4-15 4-4 17-4-17-15-4 15-4z" />
    </svg>
  )
}

export function ChristmasSeason({ children }: { children: ReactNode }) {
  const { t } = useI18n()
  const [enabled, setEnabled] = useState(readPreference)
  const label = t(enabled ? 'christmasToggleOff' : 'christmasToggleOn')

  function toggle() {
    setEnabled(!enabled)
    try {
      localStorage.setItem(STORAGE_KEY, enabled ? '0' : '1')
    } catch {
      // The toggle still works when browser storage is disabled.
    }
  }

  return (
    <div className={`relative min-h-screen ${enabled ? 'salute-christmas' : ''}`}>
      {enabled && (
        <>
          <div className="christmas-banner" role="status">
            <Snowflake aria-hidden size={16} />
            {t('christmasBanner')}
            <Snowflake aria-hidden size={16} />
          </div>
          <div className="christmas-decor" aria-hidden>
            <Ornaments />
            {Array.from({ length: 24 }, (_, i) => (
              <span
                key={i}
                style={{
                  left: `${2 + i * 4}%`,
                  top: `${(i * 37) % 100}%`,
                  animationDelay: `${-i * 1.3}s`,
                  animationDuration: `${8 + (i % 5)}s`,
                }}
              />
            ))}
          </div>
        </>
      )}
      <button
        type="button"
        className="christmas-toggle"
        onClick={toggle}
        aria-pressed={enabled}
        aria-label={label}
        title={label}
      >
        <ChristmasTree />
      </button>
      {children}
    </div>
  )
}
