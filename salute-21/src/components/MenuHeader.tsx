import { ArrowLeft, Menu, QrCode, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { brand } from '../data/content'
import { useI18n } from '../i18n/LanguageContext'
import { BrandLogo } from './BrandLogo'
import { InstagramIcon } from './icons'
import { LanguageFlagToggle } from './LanguageFlagToggle'
import { OrderOnlineMenu } from './OrderOnlineMenu'
import { useDisclosure } from './useDisclosure'

export function MenuHeader({ onShowQr }: { onShowQr: () => void }) {
  const { t } = useI18n()
  const tools = useDisclosure()

  return (
    <header className="menu-header relative z-40 flex shrink-0 items-center bg-[#14110e]">
      <Link
        to="/"
        className="mr-auto inline-flex items-center gap-2 text-champagne transition hover:text-gold sm:gap-4"
        aria-label={t('backHome')}
      >
        <ArrowLeft className="size-5" strokeWidth={1.5} />
        <BrandLogo tone="light" className="text-[clamp(1.4rem,6.6vw,2rem)]" />
      </Link>

      <OrderOnlineMenu variant="menu" />
      <Link
        to="/reserve"
        className="inline-flex h-10 items-center whitespace-nowrap rounded-full bg-champagne px-4 text-xs font-semibold text-ink transition hover:bg-gold max-[390px]:px-3 sm:px-5"
      >
        <span className="max-[440px]:hidden">{t('reserveCta')}</span>
        <span className="min-[440px]:hidden">{t('reserveShort')}</span>
      </Link>
      <div ref={tools.rootRef} className="relative">
        <button
          type="button"
          className="flex size-10 items-center justify-center text-champagne sm:hidden"
          aria-label={t('menuTools')}
          {...tools.trigger}
        >
          {tools.open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
        <div
          id={tools.id}
          className={`menu-header__tools ${tools.open ? 'flex' : 'hidden'} sm:flex`}
          onClick={tools.close}
        >
          <LanguageFlagToggle solid={false} showLabel />
          <a
            href={brand.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label={`Instagram ${brand.instagramHandle}`}
          >
            <InstagramIcon className="size-5" />
            <span className="sm:hidden">Instagram</span>
          </a>
          <button type="button" onClick={onShowQr} aria-label={t('menuQrTitle')}>
            <QrCode className="size-5" />
            <span className="sm:hidden">{t('menuQrTitle')}</span>
          </button>
        </div>
      </div>
    </header>
  )
}
