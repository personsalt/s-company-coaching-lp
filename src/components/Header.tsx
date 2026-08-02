import { useEffect, useState } from 'react'
import { siteConfig } from '../config'
import { navigation } from '../data/content'
import { ArrowUpRight, CloseIcon, MenuIcon } from './Icons'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (!isOpen) return

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [isOpen])

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="wordmark" href="#top" aria-label="S.COMPANY ページ先頭へ">
          S<span>.</span>COMPANY
        </a>

        <nav className="desktop-nav" aria-label="メインナビゲーション">
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="button button-small header-cta" href={siteConfig.consultationUrl}>
          <span>無料相談</span>
          <ArrowUpRight />
        </a>

        <button
          className="menu-button"
          type="button"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? 'メニューを閉じる' : 'メニューを開く'}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      <nav
        id="mobile-menu"
        className={`mobile-nav${isOpen ? ' is-open' : ''}`}
        aria-label="モバイルナビゲーション"
        hidden={!isOpen}
      >
        {navigation.map((item, index) => (
          <a key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
            <span>0{index + 1}</span>
            {item.label}
          </a>
        ))}
        <a className="button" href={siteConfig.consultationUrl} onClick={() => setIsOpen(false)}>
          無料相談を予約する
          <ArrowUpRight />
        </a>
      </nav>
    </header>
  )
}
