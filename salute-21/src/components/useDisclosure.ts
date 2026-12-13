import { useEffect, useId, useRef, useState } from 'react'

/** A button and a panel of ordinary links, with native Tab navigation. */
export function useDisclosure() {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const id = useId()

  useEffect(() => {
    if (!open) return
    const dismissOutside = (event: Event) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      buttonRef.current?.focus()
    }
    document.addEventListener('pointerdown', dismissOutside)
    document.addEventListener('focusin', dismissOutside)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', dismissOutside)
      document.removeEventListener('focusin', dismissOutside)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return {
    rootRef,
    open,
    close: () => setOpen(false),
    id,
    trigger: {
      ref: buttonRef,
      'aria-expanded': open,
      'aria-controls': open ? id : undefined,
      onClick: () => setOpen((value) => !value),
    },
  }
}
