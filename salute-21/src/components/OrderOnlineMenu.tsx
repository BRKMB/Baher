import { ChevronDown, ShoppingBag } from 'lucide-react'
import { brand } from '../data/content'
import { useI18n } from '../i18n/LanguageContext'
import { useDisclosure } from './useDisclosure'

type Variant = 'header' | 'menu' | 'footer' | 'contact' | 'mobile'

const partners = [
  {
    key: 'uberEats' as const,
    labelKey: 'orderUberEats' as const,
    href: () => brand.orderOnline.uberEats,
    logo: '/images/delivery/uber-eats.png',
  },
  {
    key: 'glovo' as const,
    labelKey: 'orderGlovo' as const,
    href: () => brand.orderOnline.glovo,
    logo: '/images/delivery/glovo.jpg',
  },
]

export function OrderOnlineMenu({
  variant = 'header',
  onNavigate,
}: {
  variant?: Variant
  onNavigate?: () => void
}) {
  const { t } = useI18n()
  const { rootRef, open, close, id, trigger } = useDisclosure()

  const triggerClass =
    variant === 'header'
      ? 'inline-flex items-center gap-1.5 rounded-full border border-white/35 bg-white/10 px-3 py-2 text-xs font-semibold tracking-wide text-white transition hover:border-white hover:bg-white/18 sm:px-3.5 sm:text-sm'
      : variant === 'menu'
        ? 'flex h-10 items-center justify-center gap-1.5 rounded-full border border-gold/45 px-3 text-xs font-medium text-champagne transition hover:border-gold aria-expanded:bg-gold/10 max-[390px]:gap-1 max-[390px]:px-2'
        : variant === 'footer'
          ? 'inline-flex items-center gap-2 transition hover:text-gold'
          : variant === 'contact'
            ? 'inline-flex items-center gap-3 transition hover:text-gold'
            : 'inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white'

  const panelClass =
    variant === 'footer' || variant === 'contact'
      ? 'absolute bottom-full left-0 z-50 mb-2 min-w-[12.5rem] overflow-hidden rounded-xl border border-white/15 bg-[#1a1612] py-1 shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
      : variant === 'mobile'
        ? 'mt-2 w-full overflow-hidden rounded-xl border border-white/15 bg-white/5 py-1'
        : variant === 'menu'
          ? 'menu-order-panel'
          : 'absolute right-0 top-full z-50 mt-2 w-48 overflow-hidden rounded-xl border border-white/15 bg-[#1a1612] py-1 shadow-[0_12px_40px_rgba(0,0,0,0.45)]'

  const linkClass = `flex w-full items-center text-left text-sm font-medium text-white/90 transition hover:bg-white/10 hover:text-white ${
    variant === 'menu' ? 'sm:gap-3 sm:px-3.5 sm:py-2.5' : 'gap-3 px-3.5 py-2.5'
  }`

  const partnerLinks = partners.map((p) => (
    <a
      key={p.key}
      href={p.href()}
      target="_blank"
      rel="noreferrer"
      className={linkClass}
      onClick={() => {
        close()
        onNavigate?.()
      }}
    >
      <img
        src={p.logo}
        alt=""
        width={28}
        height={28}
        className="size-7 shrink-0 rounded-[7px] object-cover shadow-[0_1px_2px_rgba(0,0,0,0.25)]"
        aria-hidden
      />
      {t(p.labelKey)}
    </a>
  ))

  return (
    <div ref={rootRef} className={variant === 'menu' ? 'sm:relative' : variant === 'mobile' ? 'w-full' : 'relative'}>
      <button
        type="button"
        className={triggerClass}
        aria-label={t('orderOnline')}
        {...trigger}
      >
        {(variant === 'header' || variant === 'menu' || variant === 'mobile') && (
          <ShoppingBag className={variant === 'menu' ? 'size-4 text-gold' : 'size-4'} strokeWidth={1.75} />
        )}
        {(variant === 'footer' || variant === 'contact') && (
          <ShoppingBag className={variant === 'contact' ? 'size-5 shrink-0 text-gold' : 'size-4'} strokeWidth={1.75} />
        )}
        {variant === 'menu' && <span className="max-[375px]:hidden sm:hidden">{t('orderShort')}</span>}
        <span className={variant === 'menu' ? 'hidden sm:inline' : undefined}>{t('orderOnline')}</span>
        <ChevronDown
          className={`size-3.5 opacity-80 transition ${open ? 'rotate-180' : ''} ${variant === 'menu' ? 'size-3' : ''}`}
          strokeWidth={2}
        />
      </button>

      {open && <div id={id} className={panelClass}>{partnerLinks}</div>}
    </div>
  )
}
