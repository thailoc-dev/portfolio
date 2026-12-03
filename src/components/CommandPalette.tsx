import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Copy,
  FolderGit2,
  GitPullRequest,
  Globe,
  Hash,
  Moon,
  Search,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import {
  BOILERPLATES,
  HOP_PROJECT,
  LEAD_PROJECT,
  OSS_CONTRIBUTION,
  PPTX_PROJECT,
  PROFILE,
  THEME_PROJECTS,
  UI_COPY,
  type Locale,
} from '../data/portfolio';
import type { LiveGitHubRepo } from '../hooks/useGitHubData';

export type ThemeMode = 'light' | 'dark';

interface CommandPaletteProps {
  open: boolean;
  locale: Locale;
  theme: ThemeMode;
  ossSummary?: { mergedCount: string | null; stars: string | null };
  extraRepos?: LiveGitHubRepo[];
  onClose: () => void;
  onToggleLocale: () => void;
  onToggleTheme: () => void;
  onCopyHandle: () => void;
}

interface CommandItem {
  id: string;
  group: 'sections' | 'projects' | 'actions';
  label: string;
  hint?: string;
  icon: 'hash' | 'repo' | 'pr' | 'cli' | 'globe' | 'theme' | 'copy' | 'external';
  run: () => void;
}

export function CommandPalette({
  open,
  locale,
  theme,
  ossSummary,
  extraRepos,
  onClose,
  onToggleLocale,
  onToggleTheme,
  onCopyHandle,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const items = useMemo<CommandItem[]>(() => {
    const jump = (id: string) => {
      onClose();
      document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
    };
    const openExternal = (url: string) => {
      onClose();
      window.open(url, '_blank', 'noopener,noreferrer');
    };

    return [
      {
        id: 'nav-oss',
        group: 'sections',
        label: locale === 'en' ? 'Open source (t8y2/dbx)' : 'Đóng góp mã nguồn mở (t8y2/dbx)',
        hint: '#oss',
        icon: 'hash',
        run: () => jump('#oss'),
      },
      {
        id: 'nav-work',
        group: 'sections',
        label: UI_COPY.nav.work[locale],
        hint: '#work',
        icon: 'hash',
        run: () => jump('#work'),
      },
      {
        id: 'nav-capabilities',
        group: 'sections',
        label: locale === 'en' ? 'Capabilities' : 'Chuyên môn',
        hint: '#capabilities',
        icon: 'hash',
        run: () => jump('#capabilities'),
      },
      {
        id: 'nav-stack',
        group: 'sections',
        label: UI_COPY.nav.stack[locale],
        hint: '#stack',
        icon: 'hash',
        run: () => jump('#stack'),
      },
      {
        id: 'nav-contact',
        group: 'sections',
        label: locale === 'en' ? 'Contact' : 'Liên hệ',
        hint: '#contact',
        icon: 'hash',
        run: () => jump('#contact'),
      },
      {
        id: 'proj-dbx',
        group: 'projects',
        label: `${OSS_CONTRIBUTION.repo} — ${ossSummary?.mergedCount ? `${ossSummary.mergedCount} merged PRs` : 'Merged PRs'}`,
        hint: ossSummary?.stars ? `${ossSummary.stars} ★` : 'GitHub',
        icon: 'pr',
        run: () => openExternal(OSS_CONTRIBUTION.mergedPrsUrl),
      },
      {
        id: 'proj-toolbox',
        group: 'projects',
        label: LEAD_PROJECT.name,
        hint: 'onorca.dev',
        icon: 'repo',
        run: () => openExternal(LEAD_PROJECT.liveUrl ?? LEAD_PROJECT.repoUrl),
      },
      {
        id: 'proj-pptx',
        group: 'projects',
        label: PPTX_PROJECT.name,
        hint: 'GitHub',
        icon: 'repo',
        run: () => openExternal(PPTX_PROJECT.repoUrl),
      },
      {
        id: 'proj-hop',
        group: 'projects',
        label: `${HOP_PROJECT.name} — Go SSH tunnels`,
        hint: 'GitHub',
        icon: 'cli',
        run: () => openExternal(HOP_PROJECT.repoUrl),
      },
      ...(extraRepos ?? []).map((repo) => ({
        id: `proj-extra-${repo.name}`,
        group: 'projects' as const,
        label: repo.name,
        hint: repo.language ?? 'GitHub',
        icon: 'repo' as const,
        run: () => openExternal(repo.htmlUrl),
      })),
      ...THEME_PROJECTS.map((t) => ({
        id: `proj-${t.id}`,
        group: 'projects' as const,
        label: t.name,
        hint: 'GitHub',
        icon: 'repo' as const,
        run: () => openExternal(t.repoUrl),
      })),
      ...BOILERPLATES.map((b) => ({
        id: `proj-${b.id}`,
        group: 'projects' as const,
        label: b.name,
        hint: 'GitHub',
        icon: 'repo' as const,
        run: () => openExternal(b.repoUrl),
      })),
      {
        id: 'act-theme',
        group: 'actions',
        label:
          theme === 'light'
            ? locale === 'en'
              ? 'Switch to dark mode'
              : 'Chuyển sang giao diện tối'
            : locale === 'en'
              ? 'Switch to light mode'
              : 'Chuyển sang giao diện sáng',
        hint: theme === 'light' ? 'Dark' : 'Light',
        icon: 'theme',
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'act-lang',
        group: 'actions',
        label: UI_COPY.cmd.switchLang[locale],
        hint: locale === 'en' ? 'VI' : 'EN',
        icon: 'globe',
        run: () => {
          onToggleLocale();
          onClose();
        },
      },
      {
        id: 'act-copy',
        group: 'actions',
        label: UI_COPY.closing.copyHandle[locale],
        hint: '@thailoc-dev',
        icon: 'copy',
        run: () => {
          onCopyHandle();
          onClose();
        },
      },
      {
        id: 'act-github',
        group: 'actions',
        label: UI_COPY.closing.openGithub[locale],
        hint: 'github.com',
        icon: 'external',
        run: () => openExternal(PROFILE.githubUrl),
      },
    ];
  }, [locale, theme, ossSummary, extraRepos, onClose, onCopyHandle, onToggleLocale, onToggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) || (item.hint?.toLowerCase().includes(q) ?? false),
    );
  }, [items, query]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActiveIndex(0);
    window.setTimeout(() => inputRef.current?.focus(), 10);
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const activeEl = listRef.current?.querySelector('.cmd-item-active');
    if (activeEl instanceof HTMLElement) {
      activeEl.scrollIntoView({ block: 'nearest' });
    }
  }, [activeIndex, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0,
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, activeIndex, onClose]);

  if (!open) return null;

  const renderIcon = (icon: CommandItem['icon']) => {
    switch (icon) {
      case 'hash':
        return <Hash size={14} />;
      case 'pr':
        return <GitPullRequest size={14} />;
      case 'cli':
        return <Terminal size={14} />;
      case 'globe':
        return <Globe size={14} />;
      case 'theme':
        return theme === 'light' ? <Moon size={14} /> : <Sun size={14} />;
      case 'copy':
        return <Copy size={14} />;
      case 'external':
        return <ArrowUpRight size={14} />;
      default:
        return <FolderGit2 size={14} />;
    }
  };

  const groups: CommandItem['group'][] = ['sections', 'projects', 'actions'];

  return (
    <div
      className="modal-backdrop modal-backdrop-cmd"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={onClose}
    >
      <div className="cmd-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-search">
          <Search size={15} className="cmd-search-icon" />
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={UI_COPY.cmd.placeholder[locale]}
            aria-label={UI_COPY.cmd.placeholder[locale]}
          />
          <button
            type="button"
            className="cmd-close"
            onClick={onClose}
            aria-label={UI_COPY.work.close[locale]}
          >
            <kbd className="kbd cmd-esc-kbd">ESC</kbd>
            <X size={16} className="cmd-close-icon" />
          </button>
        </div>

        <div ref={listRef} className="cmd-list" role="listbox">
          {filtered.length === 0 ? (
            <div className="cmd-empty">{UI_COPY.cmd.empty[locale]}</div>
          ) : (
            groups.map((groupKey) => {
              const groupItems = filtered.filter((item) => item.group === groupKey);
              if (groupItems.length === 0) return null;
              return (
                <div key={groupKey} className="cmd-group">
                  <div className="cmd-group-label">{UI_COPY.cmd[groupKey][locale]}</div>
                  {groupItems.map((item) => {
                    const globalIdx = filtered.indexOf(item);
                    const isSelected = globalIdx === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        className={`cmd-item ${isSelected ? 'cmd-item-active' : ''}`}
                        onMouseEnter={() => setActiveIndex(globalIdx)}
                        onClick={item.run}
                      >
                        <span className="cmd-item-left">
                          <span className="cmd-item-icon">{renderIcon(item.icon)}</span>
                          <span>{item.label}</span>
                        </span>
                        {item.hint ? <span className="cmd-item-hint">{item.hint}</span> : null}
                      </button>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
