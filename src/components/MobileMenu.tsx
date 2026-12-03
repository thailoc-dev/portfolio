import { useEffect, useRef } from 'react';
import { ArrowUpRight, Check, Copy, Globe, Moon, Search, Sun } from 'lucide-react';
import { PROFILE, type Locale } from '../data/portfolio';
import type { ThemeMode } from './CommandPalette';

interface MobileMenuProps {
  open: boolean;
  locale: Locale;
  theme: ThemeMode;
  activeSection: string;
  copiedHandle: boolean;
  onClose: () => void;
  onToggleLocale: () => void;
  onToggleTheme: () => void;
  onCopyHandle: () => void;
  onOpenCommand: () => void;
}

const NAV_ITEMS = [
  { id: 'oss', num: '01', en: 'Open Source', vi: 'Mã nguồn mở' },
  { id: 'work', num: '02', en: 'Projects', vi: 'Dự án' },
  { id: 'capabilities', num: '03', en: 'Capabilities', vi: 'Chuyên môn' },
  { id: 'stack', num: '04', en: 'Stack', vi: 'Công nghệ' },
  { id: 'contact', num: '05', en: 'Contact', vi: 'Liên hệ' },
] as const;

export function MobileMenu({
  open,
  locale,
  theme,
  activeSection,
  copiedHandle,
  onClose,
  onToggleLocale,
  onToggleTheme,
  onCopyHandle,
  onOpenCommand,
}: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const focusTimer = window.setTimeout(() => {
      panelRef.current?.focus();
    }, 10);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="mobile-menu-backdrop" onClick={onClose}>
      <div
        ref={panelRef}
        id="mobile-nav-drawer"
        className="mobile-menu-panel"
        role="dialog"
        aria-modal="true"
        tabIndex={-1}
        aria-label={locale === 'en' ? 'Navigation menu' : 'Menu điều hướng'}
        onClick={(e) => e.stopPropagation()}
      >
        <nav aria-label={locale === 'en' ? 'Mobile navigation' : 'Điều hướng di động'}>
          <ul className="mobile-nav-list">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`mobile-nav-link ${isActive ? 'mobile-nav-link-active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={onClose}
                  >
                    <span className="mobile-nav-link-main">
                      <span className="mobile-nav-num">{item.num}</span>
                      <span className="mobile-nav-label">{item[locale]}</span>
                    </span>
                    <span className="mobile-nav-indicator" aria-hidden="true">
                      {isActive ? '●' : '↗'}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mobile-menu-utils">
          <button
            type="button"
            className="mobile-util-btn mobile-util-search"
            onClick={() => {
              onClose();
              onOpenCommand();
            }}
          >
            <Search size={15} />
            <span>{locale === 'en' ? 'Quick search & jump' : 'Tìm nhanh & điều hướng'}</span>
          </button>

          <div className="mobile-util-pair">
            <button type="button" className="mobile-util-btn" onClick={onToggleTheme}>
              {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
              <span>
                {theme === 'light'
                  ? locale === 'en'
                    ? 'Dark mode'
                    : 'Giao diện tối'
                  : locale === 'en'
                    ? 'Light mode'
                    : 'Giao diện sáng'}
              </span>
            </button>

            <button type="button" className="mobile-util-btn" onClick={onToggleLocale}>
              <Globe size={15} />
              <span>{locale === 'en' ? 'Tiếng Việt' : 'English'}</span>
            </button>
          </div>
        </div>

        <div className="mobile-menu-ctas">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-red mobile-cta-btn"
            onClick={onClose}
          >
            <span>{locale === 'en' ? 'Open GitHub' : 'Mở GitHub'}</span>
            <ArrowUpRight size={15} />
          </a>

          <button
            type="button"
            className="btn-outline mobile-cta-btn"
            onClick={onCopyHandle}
          >
            {copiedHandle ? <Check size={15} /> : <Copy size={15} />}
            <span>
              {copiedHandle
                ? locale === 'en'
                  ? 'Copied @thailoc-dev'
                  : 'Đã chép @thailoc-dev'
                : locale === 'en'
                  ? 'Copy @thailoc-dev'
                  : 'Sao chép @thailoc-dev'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
