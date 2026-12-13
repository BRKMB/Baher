import { useState, type ReactNode } from 'react'
import { useI18n } from '../i18n/LanguageContext'

const LIGHTS = 12
const COLORS = ['red', 'gold', 'green', 'blue'] as const

function wireDrop(index: number) {
  const t = (index + 0.5) / LIGHTS
  const y = (1 - t) ** 2 * 4 + 2 * (1 - t) * t * 22 + t ** 2 * 4
  return `${(y / 28) * 100}%`
}

const STORAGE_KEY = 'salute21-christmas'

function readPreference() {
  try {
    return localStorage.getItem(STORAGE_KEY) !== '0'
  } catch {
    return true
  }
}

function ChristmasTree() {
  return (
    <svg width="36" height="36" viewBox="0 0 40 40" aria-hidden>
      <path fill="#e9bd6d" d="M18 30h4v7h-4z" />
      <path
        fill="#499975"
        stroke="#afe0b6"
        strokeLinejoin="round"
        d="M20 7 11 19l4-1-7 9 5-1-7 8q14-3 28 0l-7-8 5 1-7-9 4 1z"
      />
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

function Lights() {
  return (
    <div className="christmas-lights" aria-hidden>
      <svg viewBox="0 0 1000 28" preserveAspectRatio="none">
        <path
          d="M0 5 Q 500 22 1000 5"
          fill="none"
          stroke="#7a6a4a"
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {Array.from({ length: LIGHTS }, (_, i) => (
        <span
          key={i}
          data-tone={COLORS[i % COLORS.length]}
          style={{
            left: `${((i + 0.5) / LIGHTS) * 100}%`,
            top: wireDrop(i),
            animationDelay: `${i * 0.55}s`,
          }}
        />
      ))}
    </div>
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
        <div className="christmas-banner" role="status">
          <span>{t('christmasBanner')}</span>
          <Lights />
        </div>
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
