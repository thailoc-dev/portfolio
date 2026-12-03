import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Activity,
  ArrowUp,
  ArrowUpRight,
  Check,
  Cloud,
  Command,
  Copy,
  Database,
  FolderGit2,
  GitBranch,
  GitPullRequest,
  Globe,
  Layers,
  LayoutGrid,
  Maximize2,
  Menu,
  Moon,
  RefreshCw,
  Search,
  Server,
  Star,
  Sun,
  Terminal,
  Wrench,
  X,
} from 'lucide-react';
import {
  BOILERPLATES,
  CAPABILITIES,
  ENGINEERING_INTERESTS,
  HOP_PROJECT,
  LEAD_PROJECT,
  OSS_CONTRIBUTION,
  PPTX_PROJECT,
  PROFILE,
  STACK_CATEGORIES,
  THEME_PROJECTS,
  UI_COPY,
  type Locale,
  type StackCategory,
} from './data/portfolio';
import { CommandPalette, type ThemeMode } from './components/CommandPalette';
import { ImageLightbox, type LightboxImage } from './components/ImageLightbox';
import { MobileMenu } from './components/MobileMenu';
import { TechIcon } from './components/TechIcon';
import { formatRelativeTime, useGitHubData } from './hooks/useGitHubData';

type WorkFilter = 'all' | 'tools' | 'themes' | 'boilerplates';

function renderStackIcon(id: StackCategory['id']) {
  switch (id) {
    case 'backend':
      return <Server size={15} />;
    case 'frontend':
      return <LayoutGrid size={15} />;
    case 'database':
      return <Database size={15} />;
    case 'cloud':
      return <Cloud size={15} />;
    case 'infrastructure':
      return <Layers size={15} />;
    case 'observability':
      return <Activity size={15} />;
    case 'tools':
      return <Wrench size={15} />;
    case 'cicd':
      return <GitBranch size={15} />;
  }
}

const TOTAL_STACK_ITEMS = STACK_CATEGORIES.reduce((sum, cat) => sum + cat.items.length, 0);

function GitHubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.59 2 12.253c0 4.53 2.865 8.374 6.839 9.73.5.095.683-.222.683-.492 0-.243-.009-.887-.014-1.741-2.782.62-3.369-1.375-3.369-1.375-.455-1.184-1.11-1.5-1.11-1.5-.908-.636.069-.623.069-.623 1.003.072 1.531 1.056 1.531 1.056.892 1.568 2.341 1.115 2.91.852.091-.662.35-1.115.636-1.371-2.221-.259-4.555-1.139-4.555-5.067 0-1.12.39-2.035 1.03-2.752-.104-.259-.446-1.303.098-2.715 0 0 .84-.276 2.75 1.051A9.38 9.38 0 0 1 12 6.844a9.39 9.39 0 0 1 2.504.345c1.909-1.327 2.748-1.051 2.748-1.051.546 1.412.203 2.456.1 2.715.64.717 1.028 1.632 1.028 2.752 0 3.938-2.338 4.805-4.566 5.059.359.317.679.943.679 1.901 0 1.373-.012 2.48-.012 2.817 0 .272.18.591.688.491C19.138 20.623 22 16.78 22 12.253 22 6.59 17.523 2 12 2Z" />
    </svg>
  );
}

function getInitialTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem('thailoc-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage errors
  }
  return 'light';
}

function getInitialLocale(): Locale {
  try {
    const saved = window.localStorage.getItem('thailoc-locale');
    if (saved === 'en' || saved === 'vi') return saved;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

export function App() {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const github = useGitHubData();
  const { oss, reposByName, extraRepos } = github;
  const [workFilter, setWorkFilter] = useState<WorkFilter>('all');
  const [activeHopState, setActiveHopState] =
    useState<(typeof HOP_PROJECT.states)[number]['id']>('active');
  const [copiedHandle, setCopiedHandle] = useState(false);
  const [copiedHop, setCopiedHop] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2400);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    metaTheme?.setAttribute('content', theme === 'dark' ? '#0b0b0d' : '#ffffff');
    try {
      window.localStorage.setItem('thailoc-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = locale;
    try {
      window.localStorage.setItem('thailoc-locale', locale);
    } catch {
      // ignore storage errors
    }
  }, [locale]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 901px)');
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileMenuOpen(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const shouldLock = cmdOpen || mobileMenuOpen || lightboxImage !== null;
    if (!shouldLock) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [cmdOpen, mobileMenuOpen, lightboxImage]);

  useEffect(() => {
    const sectionIds = ['oss', 'work', 'capabilities', 'stack', 'contact'] as const;
    const visibleSet = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleSet.add(entry.target.id);
          } else {
            visibleSet.delete(entry.target.id);
          }
        }
        if (window.scrollY < 160) {
          setActiveSection('');
          return;
        }
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
          setActiveSection('contact');
          return;
        }
        const firstVisible = sectionIds.find((id) => visibleSet.has(id));
        if (firstVisible) {
          setActiveSection(firstVisible);
        }
      },
      { rootMargin: '-20% 0px -65% 0px' },
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      const scrollable = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, y / scrollable));
      setScrollProgress(progress);
      setShowBackToTop(y > 520);
      if (y < 160) {
        setActiveSection('');
      } else if (window.innerHeight + y >= document.documentElement.scrollHeight - 40) {
        setActiveSection('contact');
      }
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setMobileMenuOpen(false);
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale((prev) => (prev === 'en' ? 'vi' : 'en'));
  }, []);

  const handleCopyHandle = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(`@${PROFILE.handle}`);
      setCopiedHandle(true);
      showToast(locale === 'en' ? 'Copied @thailoc-dev' : 'Đã sao chép @thailoc-dev');
      window.setTimeout(() => setCopiedHandle(false), 2000);
    } catch {
      window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer');
    }
  }, [locale, showToast]);

  const handleCopyHop = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(HOP_PROJECT.command);
      setCopiedHop(true);
      showToast(locale === 'en' ? 'Copied hop command' : 'Đã sao chép lệnh hop');
      window.setTimeout(() => setCopiedHop(false), 2000);
    } catch {
      // ignore
    }
  }, [locale, showToast]);

  const currentHop =
    HOP_PROJECT.states.find((s) => s.id === activeHopState) ?? HOP_PROJECT.states[0];

  const showTools = workFilter === 'all' || workFilter === 'tools';
  const showThemes = workFilter === 'all' || workFilter === 'themes';
  const showBoilerplates = workFilter === 'all' || workFilter === 'boilerplates';

  const getLiveStars = (repoId: string): number | undefined => reposByName[repoId]?.stars;

  const filterCounts: Record<WorkFilter, number> = {
    all: 3 + extraRepos.length + THEME_PROJECTS.length + BOILERPLATES.length,
    tools: 3 + extraRepos.length,
    themes: THEME_PROJECTS.length,
    boilerplates: BOILERPLATES.length,
  };

  return (
    <div className="swiss-page">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      {/* Swiss Sticky Header */}
      <header className="site-header">
        <div className="container header-inner">
          <a href="#" className="brand">
            <img src={PROFILE.logoUrl} alt="thailoc-dev logo" className="brand-logo" />
            <span className="brand-text">{PROFILE.handle}</span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            <a
              href="#oss"
              className={activeSection === 'oss' ? 'nav-link-active' : undefined}
              aria-current={activeSection === 'oss' ? 'location' : undefined}
            >
              {locale === 'en' ? 'Open Source' : 'Mã nguồn mở'}
            </a>
            <a
              href="#work"
              className={activeSection === 'work' ? 'nav-link-active' : undefined}
              aria-current={activeSection === 'work' ? 'location' : undefined}
            >
              {locale === 'en' ? 'Projects' : 'Dự án'}
            </a>
            <a
              href="#capabilities"
              className={activeSection === 'capabilities' ? 'nav-link-active' : undefined}
              aria-current={activeSection === 'capabilities' ? 'location' : undefined}
            >
              {locale === 'en' ? 'Capabilities' : 'Chuyên môn'}
            </a>
            <a
              href="#stack"
              className={activeSection === 'stack' ? 'nav-link-active' : undefined}
              aria-current={activeSection === 'stack' ? 'location' : undefined}
            >
              {locale === 'en' ? 'Stack' : 'Công nghệ'}
            </a>
            <a
              href="#contact"
              className={activeSection === 'contact' ? 'nav-link-active' : undefined}
              aria-current={activeSection === 'contact' ? 'location' : undefined}
            >
              {locale === 'en' ? 'Contact' : 'Liên hệ'}
            </a>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="hdr-btn hdr-cmd"
              onClick={() => {
                setMobileMenuOpen(false);
                setCmdOpen(true);
              }}
              aria-label="Open command menu"
              title="Command menu (⌘K)"
            >
              <Search size={14} className="hdr-cmd-search" />
              <span className="hdr-cmd-kbd">
                <Command size={12} />
                <span>K</span>
              </span>
            </button>

            <button
              type="button"
              className="hdr-btn"
              onClick={toggleTheme}
              aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              title={theme === 'light' ? 'Dark mode' : 'Light mode'}
            >
              {theme === 'light' ? <Moon size={14} /> : <Sun size={14} />}
            </button>

            <button
              type="button"
              className="hdr-btn hdr-lang"
              onClick={toggleLocale}
              aria-label="Switch language"
            >
              {locale === 'en' ? 'VI' : 'EN'}
            </button>

            <button
              type="button"
              className="hdr-btn hdr-menu-btn"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={
                mobileMenuOpen
                  ? locale === 'en'
                    ? 'Close navigation menu'
                    : 'Đóng menu điều hướng'
                  : locale === 'en'
                    ? 'Open navigation menu'
                    : 'Mở menu điều hướng'
              }
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        <div className="header-progress-track" aria-hidden="true">
          <div className="header-progress-bar" style={{ transform: `scaleX(${scrollProgress})` }} />
        </div>
      </header>

      <MobileMenu
        open={mobileMenuOpen}
        locale={locale}
        theme={theme}
        activeSection={activeSection}
        copiedHandle={copiedHandle}
        onClose={() => setMobileMenuOpen(false)}
        onToggleLocale={toggleLocale}
        onToggleTheme={toggleTheme}
        onCopyHandle={handleCopyHandle}
        onOpenCommand={() => setCmdOpen(true)}
      />

      <main id="main-content">
        {/* HERO — Bold Swiss White & Red Split */}
        <section className="hero-section">
          <div className="container">
            <div className="hero-meta-bar">
              <span className="hero-kicker">
                <span className="red-square" aria-hidden="true" />
                <span>
                  {locale === 'en'
                    ? 'Fullstack & Infrastructure Engineer'
                    : 'Kỹ sư Fullstack & Hạ tầng Cloud'}
                </span>
              </span>
              <span className="hero-coords">
                {PROFILE.location[locale]} / @{PROFILE.handle}
              </span>
            </div>

            <div className="hero-grid">
              <div className="hero-intro">
                <h1 className="hero-display">
                  {locale === 'en' ? 'Nguyen Thai Loc' : 'Nguyễn Thái Lộc'}
                  <span className="red-period" aria-hidden="true">
                    .
                  </span>
                </h1>

                <p className="hero-lead">
                  {locale === 'en'
                    ? 'Building web products end to end — engineered for backend reliability, multi-cloud infrastructure, observability, and fast offline developer tools.'
                    : 'Xây dựng sản phẩm web trọn vẹn từ đầu đến cuối — tập trung vào độ tin cậy backend, hạ tầng đa đám mây, giám sát hệ thống và các công cụ lập trình tốc độ cao.'}
                </p>

                <div className="hero-cta">
                  <a href="#work" className="btn-red">
                    <span>{locale === 'en' ? 'Explore Selected Work' : 'Xem Dự Án Tiêu Biểu'}</span>
                    <ArrowUpRight size={16} />
                  </a>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                  >
                    <GitHubIcon size={16} />
                    <span>GitHub</span>
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>

              <div className="hero-portrait">
                <figure className="portrait-frame">
                  <div className="portrait-img-wrap">
                    <img
                      src={PROFILE.avatarUrl}
                      alt={`${PROFILE.name} portrait`}
                      className="portrait-img"
                      fetchPriority="high"
                    />
                  </div>
                  <figcaption className="portrait-bar">
                    <div className="portrait-bar-left">
                      <span className="portrait-bar-name">{PROFILE.name}</span>
                      <span className="portrait-bar-role">{PROFILE.role[locale]}</span>
                    </div>
                    <span className="portrait-bar-tag">VN</span>
                  </figcaption>
                </figure>
              </div>

              <div className="hero-metrics">
                <div className="metric-cell">
                  {oss.mergedCountDisplay ? (
                    <span className="metric-num metric-num-red">{oss.mergedCountDisplay}</span>
                  ) : github.isLoading ? (
                    <span className="skeleton-inline skeleton-metric" aria-busy="true" />
                  ) : (
                    <span className="metric-num metric-num-red">GitHub</span>
                  )}
                  <span className="metric-label">
                    {oss.starsDisplay
                      ? locale === 'en'
                        ? `Merged PRs in t8y2/dbx (${oss.starsDisplay}★)`
                        : `PR đã merge vào t8y2/dbx (${oss.starsDisplay}★)`
                      : locale === 'en'
                        ? 'Merged PRs in t8y2/dbx'
                        : 'PR đã merge vào t8y2/dbx'}
                  </span>
                </div>
                <div className="metric-cell">
                  <span className="metric-num">49</span>
                  <span className="metric-label">
                    {locale === 'en'
                      ? 'Offline dev tools shipped'
                      : 'Tiện ích offline đã phát hành'}
                  </span>
                </div>
                <div className="metric-cell">
                  <span className="metric-num">3</span>
                  <span className="metric-label">
                    {locale === 'en'
                      ? 'Clouds: AWS, Azure & GCP'
                      : 'Nền tảng: AWS, Azure & GCP'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 1 — OPEN SOURCE SPOTLIGHT (t8y2/dbx) */}
        <section id="oss" className="band">
          <div className="container">
            <div className="band-header">
              <div className="band-title-group">
                <span className="band-index">01</span>
                <h2 className="band-title">
                  {locale === 'en' ? 'Open Source Contributions' : 'Đóng Góp Mã Nguồn Mở'}
                </h2>
              </div>
              <span className="band-meta">
                {[
                  OSS_CONTRIBUTION.repo,
                  oss.starsDisplay ? `${oss.starsDisplay} ★` : null,
                  oss.mergedCountDisplay ? `${oss.mergedCountDisplay} merged` : null,
                ]
                  .filter(Boolean)
                  .join(' · ')}
              </span>
            </div>

            <div className="oss-panel">
              <div className="oss-info">
                <div className="oss-badges">
                  {oss.mergedCountDisplay ? (
                    <span className="badge-red">
                      <GitPullRequest size={12} />
                      <span>{oss.mergedCountDisplay} Merged PRs</span>
                    </span>
                  ) : github.isLoading ? (
                    <span className="skeleton-inline skeleton-pill" aria-busy="true" />
                  ) : null}

                  {oss.starsDisplay ? (
                    <span className="badge-neutral">
                      <Star size={12} fill="currentColor" />
                      <span>{oss.starsDisplay} Stars</span>
                    </span>
                  ) : github.isLoading ? (
                    <span className="skeleton-inline skeleton-pill" aria-busy="true" />
                  ) : null}

                  {github.isLoading || github.source === 'live' || github.source === 'cache' ? (
                    <span
                      className="badge-live"
                      title={
                        github.fetchedAt
                          ? `${locale === 'en' ? 'Synced from GitHub API' : 'Đồng bộ từ GitHub API'}: ${new Date(github.fetchedAt).toLocaleTimeString(locale === 'vi' ? 'vi-VN' : 'en-US')}`
                          : undefined
                      }
                    >
                      <span
                        className={`live-dot ${
                          github.isLoading
                            ? 'live-dot-syncing'
                            : github.source === 'cache' && github.error
                              ? 'live-dot-warn'
                              : ''
                        }`}
                        aria-hidden="true"
                      />
                      <span>
                        {github.isLoading
                          ? locale === 'en'
                            ? 'Syncing...'
                            : 'Đang đồng bộ...'
                          : github.source === 'live'
                            ? locale === 'en'
                              ? 'Live · GitHub API'
                              : 'Trực tiếp · GitHub API'
                            : locale === 'en'
                              ? 'Cached'
                              : 'Dữ liệu đã lưu'}
                      </span>
                    </span>
                  ) : null}
                </div>

                <h3 className="oss-repo-name">{OSS_CONTRIBUTION.repo}</h3>
                <p className="prose">{OSS_CONTRIBUTION.summary[locale]}</p>
                <p className="prose prose-muted">
                  {OSS_CONTRIBUTION.formatRoleDetail(oss.mergedCountDisplay, locale)}
                </p>

                <div className="chip-row">
                  {OSS_CONTRIBUTION.tech.map((t) => (
                    <span key={t} className="spec-chip">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="btn-row">
                  <a
                    href={OSS_CONTRIBUTION.mergedPrsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-red btn-sm"
                  >
                    <GitPullRequest size={14} />
                    <span>{OSS_CONTRIBUTION.formatCtaAllPrs(oss.mergedCountDisplay, locale)}</span>
                    <ArrowUpRight size={14} />
                  </a>
                  <a
                    href={OSS_CONTRIBUTION.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline btn-sm"
                  >
                    <Globe size={14} />
                    <span>dbxio.com</span>
                  </a>
                </div>
              </div>

              <div className="oss-ledger">
                <div className="oss-ledger-head">
                  <span>{OSS_CONTRIBUTION.recentLabel[locale]}</span>
                  <span className="oss-ledger-meta">
                    <span className="mono-muted">author:@thailoc-dev</span>
                    <button
                      type="button"
                      className="oss-refresh-btn"
                      onClick={github.refresh}
                      disabled={github.isLoading}
                      aria-label={
                        locale === 'en'
                          ? 'Refresh GitHub contributions'
                          : 'Làm mới dữ liệu GitHub'
                      }
                      title={
                        github.error === 'rate_limit'
                          ? locale === 'en'
                            ? 'GitHub API rate limit reached — showing cached data'
                            : 'Đạt giới hạn GitHub API — đang hiển thị dữ liệu đã lưu'
                          : locale === 'en'
                            ? 'Sync latest PRs from GitHub'
                            : 'Đồng bộ PR mới nhất từ GitHub'
                      }
                    >
                      <RefreshCw size={12} className={github.isLoading ? 'icon-spin' : undefined} />
                    </button>
                  </span>
                </div>

                {oss.prs.length > 0 ? (
                  <ul className="pr-ledger-list">
                    {oss.prs.map((pr) => (
                      <li key={pr.number}>
                        <a
                          href={pr.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pr-ledger-row"
                        >
                          <span className="pr-merge-dot" aria-hidden="true">
                            <GitPullRequest size={14} />
                          </span>
                          <div className="pr-ledger-body">
                            <div className="pr-ledger-top">
                              <span className={`pr-tag pr-tag-${pr.type}`}>
                                {pr.scope ? `${pr.type}(${pr.scope})` : pr.type}
                              </span>
                              <span className="mono-muted">#{pr.number}</span>
                              {pr.mergedAt ? (
                                <time dateTime={pr.mergedAt} className="pr-merged-time">
                                  {formatRelativeTime(pr.mergedAt, locale)}
                                </time>
                              ) : null}
                            </div>
                            <span className="pr-ledger-title">{pr.title}</span>
                          </div>
                          <ArrowUpRight size={14} className="pr-ledger-arrow" />
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : github.isLoading ? (
                  <ul className="pr-ledger-list" aria-busy="true" aria-label="Loading pull requests">
                    {[0, 1, 2, 3, 4].map((idx) => (
                      <li key={idx} className="pr-skeleton-row">
                        <span className="skeleton-inline pr-skeleton-top" />
                        <span className="skeleton-inline pr-skeleton-title" />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="oss-error-box">
                    <p className="prose prose-muted">
                      {github.error === 'rate_limit'
                        ? locale === 'en'
                          ? 'GitHub API rate limit reached for this network. You can retry shortly or view all merged PRs directly on GitHub.'
                          : 'GitHub API tạm thời đạt giới hạn truy cập từ mạng hiện tại. Hãy thử lại sau hoặc xem trực tiếp trên GitHub.'
                        : locale === 'en'
                          ? 'Could not reach GitHub API right now. Retry or inspect the live PR list on GitHub.'
                          : 'Không thể kết nối GitHub API lúc này. Bạn có thể thử lại hoặc mở danh sách PR trên GitHub.'}
                    </p>
                    <div className="oss-error-actions">
                      <button type="button" className="btn-outline btn-sm" onClick={github.refresh}>
                        <RefreshCw size={13} />
                        <span>{locale === 'en' ? 'Retry' : 'Thử lại'}</span>
                      </button>
                      <a
                        href={OSS_CONTRIBUTION.mergedPrsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-red-link"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight size={14} />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2 — SELECTED WORK */}
        <section id="work" className="band">
          <div className="container">
            <div className="band-header band-header-wrap">
              <div className="band-title-group">
                <span className="band-index">02</span>
                <h2 className="band-title">
                  {locale === 'en' ? 'Selected Projects' : 'Dự Án Tiêu Biểu'}
                </h2>
              </div>

              <div className="filter-tabs" role="tablist" aria-label="Filter projects">
                {(['all', 'tools', 'themes', 'boilerplates'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={workFilter === tab}
                    className="filter-tab"
                    onClick={() => setWorkFilter(tab)}
                  >
                    <span>{UI_COPY.work.filters[tab][locale]}</span>
                    <span className="filter-tab-count">{filterCounts[tab]}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="work-stack">
              {showTools ? (
                <>
                  {/* Lead Feature: Dev Toolbox */}
                  <article className="lead-project-grid">
                    <div className="media-mat">
                      <button
                        type="button"
                        className="media-btn"
                        onClick={() =>
                          setLightboxImage({
                            src: LEAD_PROJECT.image!,
                            alt: LEAD_PROJECT.imageAlt![locale],
                            title: LEAD_PROJECT.name,
                          })
                        }
                      >
                        <img
                          src={LEAD_PROJECT.image}
                          alt={LEAD_PROJECT.imageAlt![locale]}
                          loading="lazy"
                          decoding="async"
                        />
                        <span className="zoom-tag">
                          <Maximize2 size={12} />
                          <span>{locale === 'en' ? 'Expand' : 'Phóng to'}</span>
                        </span>
                      </button>
                    </div>

                    <div className="lead-project-info">
                      <div className="item-meta">
                        <span className="badge-red">{LEAD_PROJECT.category[locale]}</span>
                        {typeof getLiveStars(LEAD_PROJECT.id) === 'number' ? (
                          <span className="badge-neutral">
                            <Star size={12} fill="currentColor" />
                            <span>{getLiveStars(LEAD_PROJECT.id)}</span>
                          </span>
                        ) : null}
                      </div>

                      <h3 className="project-heading">{LEAD_PROJECT.name}</h3>
                      <p className="prose">{LEAD_PROJECT.summary[locale]}</p>
                      <p className="prose prose-muted">{LEAD_PROJECT.details[locale]}</p>

                      <ul className="red-bullet-list">
                        {LEAD_PROJECT.highlights[locale].map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>

                      <div className="chip-row">
                        {LEAD_PROJECT.tech.map((t) => (
                          <span key={t} className="spec-chip">
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="btn-row">
                        {LEAD_PROJECT.liveUrl && LEAD_PROJECT.liveLabel ? (
                          <a
                            href={LEAD_PROJECT.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-red btn-sm"
                          >
                            <span>{LEAD_PROJECT.liveLabel[locale]}</span>
                            <ArrowUpRight size={14} />
                          </a>
                        ) : null}
                        <a
                          href={LEAD_PROJECT.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-outline btn-sm"
                        >
                          <GitHubIcon size={14} />
                          <span>GitHub</span>
                        </a>
                      </div>
                    </div>
                  </article>

                  {/* Equal-height Pair: Presentation Viewer + hop CLI */}
                  <div className="two-col-grid two-col-feature">
                    <article className="work-box">
                      <div>
                        <div className="media-mat media-mat-flush">
                          <button
                            type="button"
                            className="media-btn"
                            onClick={() =>
                              setLightboxImage({
                                src: PPTX_PROJECT.image!,
                                alt: PPTX_PROJECT.imageAlt![locale],
                                title: PPTX_PROJECT.name,
                              })
                            }
                          >
                            <img
                              src={PPTX_PROJECT.image}
                              alt={PPTX_PROJECT.imageAlt![locale]}
                              loading="lazy"
                              decoding="async"
                            />
                            <span className="zoom-tag">
                              <Maximize2 size={12} />
                              <span>{locale === 'en' ? 'Expand' : 'Phóng to'}</span>
                            </span>
                          </button>
                        </div>

                        <div className="work-box-body">
                          <div className="item-meta">
                            <span className="mono-red">{PPTX_PROJECT.category[locale]}</span>
                            {typeof getLiveStars(PPTX_PROJECT.id) === 'number' ? (
                              <span className="mono-muted">★ {getLiveStars(PPTX_PROJECT.id)}</span>
                            ) : null}
                          </div>
                          <h3 className="box-heading">{PPTX_PROJECT.name}</h3>
                          <p className="prose prose-muted">{PPTX_PROJECT.summary[locale]}</p>
                        </div>
                      </div>

                      <div className="work-box-foot">
                        <div className="chip-row chip-row-tight">
                          {PPTX_PROJECT.tech.map((t) => (
                            <span key={t} className="spec-chip">
                              {t}
                            </span>
                          ))}
                        </div>
                        <a
                          href={PPTX_PROJECT.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-red-link"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight size={14} />
                        </a>
                      </div>
                    </article>

                    {/* High-contrast dark ink CLI card for hop */}
                    <article className="hop-box">
                      <div>
                        <div className="item-meta">
                          <span className="hop-kicker">
                            <Terminal size={13} />
                            <span>{HOP_PROJECT.category[locale]}</span>
                          </span>
                          <span className="hop-live">
                            <span className="hop-live-dot" aria-hidden="true" />
                            <span>{locale === 'en' ? 'Auto-healing' : 'Tự khôi phục'}</span>
                          </span>
                        </div>

                        <h3 className="hop-heading">{HOP_PROJECT.name}</h3>
                        <p className="hop-summary">{HOP_PROJECT.summary[locale]}</p>

                        <div className="hop-console">
                          <div className="hop-console-top">
                            <div className="hop-tabs" role="tablist" aria-label="hop scenarios">
                              {HOP_PROJECT.states.map((s) => (
                                <button
                                  key={s.id}
                                  type="button"
                                  role="tab"
                                  aria-selected={s.id === currentHop.id}
                                  className="hop-tab"
                                  onClick={() => setActiveHopState(s.id)}
                                >
                                  {s.label[locale]}
                                </button>
                              ))}
                            </div>
                            <button
                              type="button"
                              className="hop-copy"
                              onClick={handleCopyHop}
                              aria-label="Copy hop command"
                            >
                              {copiedHop ? <Check size={12} /> : <Copy size={12} />}
                              <span>
                                {copiedHop ? (locale === 'en' ? 'Copied' : 'Đã chép') : 'Copy'}
                              </span>
                            </button>
                          </div>

                          <div className="hop-console-body" role="tabpanel" aria-live="polite">
                            {currentHop.lines.map((line, i) => (
                              <div key={`${currentHop.id}-${i}`} className={`term-l term-${line.type}`}>
                                {line.text}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="hop-foot">
                        <div className="chip-row chip-row-tight">
                          {HOP_PROJECT.tech.map((t) => (
                            <span key={t} className="hop-chip">
                              {t}
                            </span>
                          ))}
                          {typeof getLiveStars(HOP_PROJECT.id) === 'number' &&
                          (getLiveStars(HOP_PROJECT.id) ?? 0) > 0 ? (
                            <span className="hop-chip">★ {getLiveStars(HOP_PROJECT.id)}</span>
                          ) : null}
                        </div>
                        <a
                          href={HOP_PROJECT.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hop-link"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight size={14} />
                        </a>
                      </div>
                    </article>
                  </div>

                  {extraRepos.length > 0 ? (
                    <div className="repo-auto-grid">
                      {extraRepos.map((repo) => (
                        <a
                          key={repo.name}
                          href={repo.htmlUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="repo-box"
                        >
                          <div className="repo-box-head">
                            <span className="repo-box-title">
                              <FolderGit2 size={16} className="repo-box-icon" />
                              <span>{repo.name}</span>
                            </span>
                            <span className="repo-box-meta">
                              {repo.stars > 0 ? (
                                <span className="mono-muted">★ {repo.stars}</span>
                              ) : null}
                              {repo.pushedAt ? (
                                <time dateTime={repo.pushedAt} className="mono-muted">
                                  {formatRelativeTime(repo.pushedAt, locale)}
                                </time>
                              ) : null}
                            </span>
                          </div>

                          <p className="prose prose-muted">{repo.description}</p>

                          <div className="work-box-foot">
                            <div className="chip-row chip-row-tight">
                              {repo.language ? (
                                <span className="spec-chip spec-chip-red">{repo.language}</span>
                              ) : null}
                              {repo.topics.slice(0, 3).map((topic) => (
                                <span key={topic} className="spec-chip">
                                  {topic}
                                </span>
                              ))}
                            </div>
                            <ArrowUpRight size={15} className="repo-box-arrow" />
                          </div>
                        </a>
                      ))}
                    </div>
                  ) : null}
                </>
              ) : null}

              {showThemes ? (
                <div className="two-col-grid two-col-cards">
                  {THEME_PROJECTS.map((themeItem) => (
                    <article key={themeItem.id} className="work-box">
                      <div>
                        <div className="media-mat media-mat-flush">
                          <button
                            type="button"
                            className="media-btn"
                            onClick={() =>
                              setLightboxImage({
                                src: themeItem.image!,
                                alt: themeItem.imageAlt![locale],
                                title: themeItem.name,
                              })
                            }
                          >
                            <img
                              src={themeItem.image}
                              alt={themeItem.imageAlt![locale]}
                              loading="lazy"
                              decoding="async"
                            />
                            <span className="zoom-tag">
                              <Maximize2 size={12} />
                              <span>{locale === 'en' ? 'Expand' : 'Phóng to'}</span>
                            </span>
                          </button>
                        </div>

                        <div className="work-box-body">
                          <div className="item-meta">
                            <span className="mono-red">{themeItem.category[locale]}</span>
                            {typeof getLiveStars(themeItem.id) === 'number' ? (
                              <span className="mono-muted">★ {getLiveStars(themeItem.id)}</span>
                            ) : null}
                          </div>
                          <h3 className="box-heading">{themeItem.name}</h3>
                          <p className="prose prose-muted">{themeItem.summary[locale]}</p>
                        </div>
                      </div>

                      <div className="work-box-foot">
                        <div className="chip-row chip-row-tight">
                          {themeItem.tech.map((t) => (
                            <span key={t} className="spec-chip">
                              {t}
                            </span>
                          ))}
                        </div>
                        <a
                          href={themeItem.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-red-link"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight size={14} />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              ) : null}

              {showBoilerplates ? (
                <div className="two-col-grid two-col-cards">
                  {BOILERPLATES.map((repo) => (
                    <a
                      key={repo.id}
                      href={repo.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="repo-box"
                    >
                      <div className="repo-box-head">
                        <span className="repo-box-title">
                          <FolderGit2 size={16} className="repo-box-icon" />
                          <span>{repo.name}</span>
                        </span>
                        {typeof getLiveStars(repo.id) === 'number' ? (
                          <span className="mono-muted">★ {getLiveStars(repo.id)}</span>
                        ) : null}
                      </div>

                      <p className="prose prose-muted">{repo.summary[locale]}</p>

                      <div className="work-box-foot">
                        <div className="chip-row chip-row-tight">
                          <span className="spec-chip spec-chip-red">{repo.language}</span>
                          {repo.stack.slice(0, 3).map((s) => (
                            <span key={s} className="spec-chip">
                              {s}
                            </span>
                          ))}
                        </div>
                        <ArrowUpRight size={15} className="repo-box-arrow" />
                      </div>
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </section>

        {/* SECTION 3 — CAPABILITIES (Swiss Numbered Ledger) */}
        <section id="capabilities" className="band">
          <div className="container">
            <div className="band-header">
              <div className="band-title-group">
                <span className="band-index">03</span>
                <h2 className="band-title">
                  {locale === 'en' ? 'What I Do' : 'Lĩnh Vực Chuyên Môn'}
                </h2>
              </div>
              <span className="band-meta">End-to-end delivery</span>
            </div>

            <div className="swiss-ledger">
              {CAPABILITIES.map((cap, idx) => (
                <div key={cap.id} className="ledger-item">
                  <span className="ledger-num">{String(idx + 1).padStart(2, '0')}</span>
                  <h3 className="ledger-title">{cap.title[locale]}</h3>
                  <p className="ledger-desc">{cap.description[locale]}</p>
                  <div className="ledger-tags">
                    {cap.tags.map((t) => (
                      <span key={t} className="spec-chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4 — TECH STACK BENTO */}
        <section id="stack" className="band">
          <div className="container">
            <div className="band-header">
              <div className="band-title-group">
                <span className="band-index">04</span>
                <h2 className="band-title">
                  {locale === 'en' ? 'Tech Stack' : 'Hệ Sinh Thái Công Nghệ'}
                </h2>
              </div>
              <span className="band-meta">
                {locale === 'en'
                  ? `${STACK_CATEGORIES.length} layers · ${TOTAL_STACK_ITEMS} technologies`
                  : `${STACK_CATEGORIES.length} nhóm · ${TOTAL_STACK_ITEMS} công nghệ`}
              </span>
            </div>

            <div className="stack-bento">
              {STACK_CATEGORIES.map((cat) => {
                const isPrimary = cat.id === 'backend';
                return (
                  <article
                    key={cat.id}
                    className={`stack-card stack-card-${cat.id} ${isPrimary ? 'stack-card-primary' : ''}`}
                  >
                    <div className="stack-card-head">
                      <div className="stack-card-title-group">
                        <span className="stack-card-icon" aria-hidden="true">
                          {renderStackIcon(cat.id)}
                        </span>
                        <h3 className="stack-card-title">{cat.label[locale]}</h3>
                      </div>
                      <span className="stack-card-count">
                        {String(cat.items.length).padStart(2, '0')}
                      </span>
                    </div>

                    <ul className="stack-pill-list">
                      {cat.items.map((item) => (
                        <li key={item.name} className="stack-pill">
                          <span className="stack-pill-icon" aria-hidden="true">
                            <TechIcon name={item.name} color={item.color} size={15} />
                          </span>
                          <span>{item.name}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 5 — INTERESTS & CONTACT */}
        <section id="contact" className="band">
          <div className="container">
            <div className="closing-split">
              <div className="interests-col">
                <div className="band-title-group">
                  <span className="band-index">05</span>
                  <h2 className="band-title">
                    {locale === 'en' ? 'Engineering Interests' : 'Mối Quan Tâm Kỹ Thuật'}
                  </h2>
                </div>

                <ul className="interests-swiss-list">
                  {ENGINEERING_INTERESTS.map((interest) => (
                    <li key={interest.en}>
                      <span className="red-square" aria-hidden="true" />
                      <span>{interest[locale]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="contact-banner">
                <span className="contact-kicker">@{PROFILE.handle}</span>
                <h2 className="contact-title">
                  {locale === 'en'
                    ? 'Let’s build systems that stay fast and observable.'
                    : 'Cùng xây dựng hệ thống nhanh, bền và dễ quan sát.'}
                </h2>
                <p className="contact-desc">
                  {locale === 'en'
                    ? 'Open to discussing backend architecture, distributed systems, multi-cloud infrastructure, and developer tooling.'
                    : 'Sẵn sàng trao đổi về kiến trúc backend, hệ thống phân tán, hạ tầng đa cloud và công cụ cho lập trình viên.'}
                </p>

                <div className="contact-btns">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-red"
                  >
                    <GitHubIcon size={16} />
                    <span>{locale === 'en' ? 'Open GitHub Profile' : 'Mở Trang GitHub'}</span>
                    <ArrowUpRight size={15} />
                  </a>
                  <button type="button" className="btn-banner-outline" onClick={handleCopyHandle}>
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
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-left">
            <img src={PROFILE.logoUrl} alt="" className="brand-logo brand-logo-sm" aria-hidden="true" />
            <span>
              © {new Date().getFullYear()} {PROFILE.name}
            </span>
          </div>

          <div className="footer-right">
            <button type="button" className="footer-cmd" onClick={() => setCmdOpen(true)}>
              <Search size={13} className="footer-cmd-icon" />
              <kbd className="kbd footer-cmd-kbd">⌘K</kbd>
              <span>{locale === 'en' ? 'Quick menu' : 'Lệnh nhanh'}</span>
            </button>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-red-link"
            >
              <span>github.com/thailoc-dev</span>
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </footer>

      <button
        type="button"
        className={`back-to-top ${showBackToTop ? 'back-to-top-visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label={locale === 'en' ? 'Back to top' : 'Lên đầu trang'}
        aria-hidden={!showBackToTop}
        tabIndex={showBackToTop ? 0 : -1}
      >
        <ArrowUp size={17} />
      </button>

      {toastMessage ? (
        <div className="toast-pill" role="status" aria-live="polite">
          <Check size={14} className="toast-icon" />
          <span>{toastMessage}</span>
        </div>
      ) : null}

      <CommandPalette
        open={cmdOpen}
        locale={locale}
        theme={theme}
        ossSummary={{ mergedCount: oss.mergedCountDisplay, stars: oss.starsDisplay }}
        extraRepos={extraRepos}
        onClose={() => setCmdOpen(false)}
        onToggleLocale={toggleLocale}
        onToggleTheme={toggleTheme}
        onCopyHandle={handleCopyHandle}
      />

      <ImageLightbox
        image={lightboxImage}
        locale={locale}
        onClose={() => setLightboxImage(null)}
      />
    </div>
  );
}

export default App;
