import { useCallback, useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Command,
  Copy,
  FolderGit2,
  GitPullRequest,
  Globe,
  Maximize2,
  Moon,
  Star,
  Sun,
  Terminal,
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
} from './data/portfolio';
import { CommandPalette, type ThemeMode } from './components/CommandPalette';
import { ImageLightbox, type LightboxImage } from './components/ImageLightbox';

type WorkFilter = 'all' | 'tools' | 'themes' | 'boilerplates';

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

export function App() {
  const [locale, setLocale] = useState<Locale>('en');
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [workFilter, setWorkFilter] = useState<WorkFilter>('all');
  const [activeHopState, setActiveHopState] =
    useState<(typeof HOP_PROJECT.states)[number]['id']>('active');
  const [copiedHandle, setCopiedHandle] = useState(false);
  const [copiedHop, setCopiedHop] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null);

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
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const handleCopyHandle = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(`@${PROFILE.handle}`);
      setCopiedHandle(true);
      window.setTimeout(() => setCopiedHandle(false), 2000);
    } catch {
      window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer');
    }
  }, []);

  const handleCopyHop = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(HOP_PROJECT.command);
      setCopiedHop(true);
      window.setTimeout(() => setCopiedHop(false), 2000);
    } catch {
      // ignore
    }
  }, []);

  const currentHop =
    HOP_PROJECT.states.find((s) => s.id === activeHopState) ?? HOP_PROJECT.states[0];

  const showTools = workFilter === 'all' || workFilter === 'tools';
  const showThemes = workFilter === 'all' || workFilter === 'themes';
  const showBoilerplates = workFilter === 'all' || workFilter === 'boilerplates';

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
            <a href="#oss">{locale === 'en' ? 'Open Source' : 'Mã nguồn mở'}</a>
            <a href="#work">{locale === 'en' ? 'Projects' : 'Dự án'}</a>
            <a href="#capabilities">{locale === 'en' ? 'Capabilities' : 'Chuyên môn'}</a>
            <a href="#stack">{locale === 'en' ? 'Stack' : 'Công nghệ'}</a>
            <a href="#contact">{locale === 'en' ? 'Contact' : 'Liên hệ'}</a>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="hdr-btn hdr-cmd"
              onClick={() => setCmdOpen(true)}
              aria-label="Open command menu"
              title="Command menu (⌘K)"
            >
              <Command size={13} />
              <span>K</span>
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
              onClick={() => setLocale((prev) => (prev === 'en' ? 'vi' : 'en'))}
              aria-label="Switch language"
            >
              {locale === 'en' ? 'VI' : 'EN'}
            </button>
          </div>
        </div>
      </header>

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
              <div className="hero-left">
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

                <div className="hero-metrics">
                  <div className="metric-cell">
                    <span className="metric-num metric-num-red">111+</span>
                    <span className="metric-label">
                      {locale === 'en'
                        ? 'Merged PRs in t8y2/dbx (31.8k★)'
                        : 'PR đã merge vào t8y2/dbx (31.8k★)'}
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

              <div className="hero-right">
                <figure className="portrait-frame">
                  <div className="portrait-img-wrap">
                    <img
                      src={PROFILE.avatarUrl}
                      alt={`${PROFILE.name} portrait`}
                      className="portrait-img"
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
              <span className="band-meta">t8y2/dbx · 31.8k ★ · 111+ merged</span>
            </div>

            <div className="oss-panel">
              <div className="oss-info">
                <div className="oss-badges">
                  <span className="badge-red">
                    <GitPullRequest size={12} />
                    <span>111+ Merged PRs</span>
                  </span>
                  <span className="badge-neutral">
                    <Star size={12} fill="currentColor" />
                    <span>31.8k Stars</span>
                  </span>
                </div>

                <h3 className="oss-repo-name">{OSS_CONTRIBUTION.repo}</h3>
                <p className="prose">{OSS_CONTRIBUTION.summary[locale]}</p>
                <p className="prose prose-muted">{OSS_CONTRIBUTION.roleDetail[locale]}</p>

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
                    <span>{OSS_CONTRIBUTION.ctaAllPrs[locale]}</span>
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
                  <span className="mono-muted">author:@thailoc-dev</span>
                </div>

                <ul className="pr-ledger-list">
                  {OSS_CONTRIBUTION.prs.map((pr) => (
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
                              {pr.type}({pr.scope})
                            </span>
                            <span className="mono-muted">#{pr.number}</span>
                          </div>
                          <span className="pr-ledger-title">{pr.title}</span>
                        </div>
                        <ArrowUpRight size={14} className="pr-ledger-arrow" />
                      </a>
                    </li>
                  ))}
                </ul>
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
                    {UI_COPY.work.filters[tab][locale]}
                  </button>
                ))}
              </div>
            </div>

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
                      <img src={LEAD_PROJECT.image} alt={LEAD_PROJECT.imageAlt![locale]} />
                      <span className="zoom-tag">
                        <Maximize2 size={12} />
                        <span>{locale === 'en' ? 'Expand' : 'Phóng to'}</span>
                      </span>
                    </button>
                  </div>

                  <div className="lead-project-info">
                    <div className="item-meta">
                      <span className="badge-red">{LEAD_PROJECT.category[locale]}</span>
                      <span className="badge-neutral">
                        <Star size={12} fill="currentColor" />
                        <span>{LEAD_PROJECT.stars}</span>
                      </span>
                    </div>

                    <h3 className="project-heading">{LEAD_PROJECT.name}</h3>
                    <p className="prose">{LEAD_PROJECT.summary[locale]}</p>
                    <p className="prose prose-muted">{LEAD_PROJECT.details[locale]}</p>

                    <ul className="red-bullet-list">
                      {LEAD_PROJECT.highlights[locale].map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>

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
                <div className="two-col-grid">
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
                          <img src={PPTX_PROJECT.image} alt={PPTX_PROJECT.imageAlt![locale]} />
                          <span className="zoom-tag">
                            <Maximize2 size={12} />
                            <span>{locale === 'en' ? 'Expand' : 'Phóng to'}</span>
                          </span>
                        </button>
                      </div>

                      <div className="work-box-body">
                        <div className="item-meta">
                          <span className="mono-red">{PPTX_PROJECT.category[locale]}</span>
                          <span className="mono-muted">★ {PPTX_PROJECT.stars}</span>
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
              </>
            ) : null}

            {showThemes ? (
              <div className="two-col-grid">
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
                          <img src={themeItem.image} alt={themeItem.imageAlt![locale]} />
                          <span className="zoom-tag">
                            <Maximize2 size={12} />
                            <span>{locale === 'en' ? 'Expand' : 'Phóng to'}</span>
                          </span>
                        </button>
                      </div>

                      <div className="work-box-body">
                        <div className="item-meta">
                          <span className="mono-red">{themeItem.category[locale]}</span>
                          <span className="mono-muted">★ {themeItem.stars}</span>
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
              <div className="two-col-grid">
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
                      <span className="mono-muted">★ {repo.stars}</span>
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

        {/* SECTION 4 — TECH STACK SPEC TABLE */}
        <section id="stack" className="band">
          <div className="container">
            <div className="band-header">
              <div className="band-title-group">
                <span className="band-index">04</span>
                <h2 className="band-title">
                  {locale === 'en' ? 'Tech Stack' : 'Hệ Sinh Thái Công Nghệ'}
                </h2>
              </div>
              <span className="band-meta">github.com/thailoc-dev</span>
            </div>

            <div className="spec-matrix">
              {STACK_CATEGORIES.map((cat) => (
                <div key={cat.id} className="spec-cell">
                  <div className="spec-cell-head">
                    <h3 className="spec-cell-title">{cat.label[locale]}</h3>
                    <span className="spec-cell-count">{String(cat.items.length).padStart(2, '0')}</span>
                  </div>
                  <div className="spec-cell-items">
                    {cat.items.map((item) => (
                      <span key={item.name} className="spec-pill">
                        {item.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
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
              <kbd className="kbd">⌘K</kbd>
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

      <CommandPalette
        open={cmdOpen}
        locale={locale}
        theme={theme}
        onClose={() => setCmdOpen(false)}
        onToggleLocale={() => setLocale((prev) => (prev === 'en' ? 'vi' : 'en'))}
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
