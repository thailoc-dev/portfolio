export type Locale = 'en' | 'vi';

const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export interface LocalizedText {
  en: string;
  vi: string;
}

export interface TechItem {
  name: string;
  color: string;
}

export interface StackCategory {
  id: 'frontend' | 'backend' | 'database' | 'cloud' | 'infrastructure' | 'cicd' | 'observability' | 'tools';
  label: LocalizedText;
  items: TechItem[];
}

export interface ProjectItem {
  id: string;
  name: string;
  repo: string;
  repoUrl: string;
  liveUrl?: string;
  liveLabel?: LocalizedText;
  image?: string;
  imageAlt?: LocalizedText;
  group: 'tools' | 'themes' | 'boilerplates';
  category: LocalizedText;
  summary: LocalizedText;
  details: LocalizedText;
  highlights: { en: string[]; vi: string[] };
  tech: string[];
  stars?: number;
}

export interface BoilerplateItem {
  id: string;
  name: string;
  repoUrl: string;
  language: string;
  languageColor: string;
  stars: number;
  summary: LocalizedText;
  stack: string[];
}

export interface CapabilityTile {
  id: 'fullstack' | 'backend' | 'cloud' | 'observability' | 'tooling';
  title: LocalizedText;
  description: LocalizedText;
  tags: string[];
}

export const PROFILE = {
  name: 'Nguyen Thai Loc',
  handle: 'thailoc-dev',
  githubUrl: 'https://github.com/thailoc-dev',
  avatarUrl: asset('images/avatar.jpg'),
  logoUrl: asset('images/logo.png'),
  role: {
    en: 'Fullstack Developer',
    vi: 'Lập trình viên Fullstack',
  },
  badge: {
    en: 'Backend · Cloud Infrastructure · Developer Tooling',
    vi: 'Backend · Hạ tầng Cloud · Công cụ Lập trình',
  },
  headline: {
    en: 'Building web products end to end, engineered to stay observable.',
    vi: 'Xây dựng sản phẩm web trọn vẹn, tối ưu hạ tầng và vận hành tin cậy.',
  },
  lead: {
    en: 'I’m Nguyen Thai Loc — a fullstack developer with a strong bias toward backend systems, multi-cloud infrastructure, observability pipelines, and fast offline developer tools.',
    vi: 'Tôi là Nguyễn Thái Lộc — lập trình viên fullstack thiên về kiến trúc backend, hạ tầng đa đám mây, hệ thống giám sát và các công cụ tối ưu quy trình phát triển.',
  },
  location: {
    en: 'Vietnam',
    vi: 'Việt Nam',
  },
  quickStats: [
    {
      value: '111+ PRs',
      label: { en: 'Merged into t8y2/dbx (31.8k★)', vi: 'PR đã merge vào t8y2/dbx (31.8k★)' },
    },
    {
      value: '49+ Tools',
      label: { en: 'Offline dev tools shipped', vi: 'Tiện ích offline đã phát hành' },
    },
    {
      value: '3 Clouds',
      label: { en: 'AWS, Azure & GCP', vi: 'AWS, Azure & GCP' },
    },
  ],
} as const;

export const UI_COPY = {
  nav: {
    work: { en: 'Projects', vi: 'Dự án' },
    stack: { en: 'Stack', vi: 'Công nghệ' },
    focus: { en: 'Capabilities', vi: 'Chuyên môn' },
    contact: { en: 'Contact', vi: 'Liên hệ' },
  },
  hero: {
    ctaWork: { en: 'View Projects', vi: 'Xem Dự Án' },
    ctaGithub: { en: 'GitHub', vi: 'GitHub' },
    cmdHint: { en: 'Press ⌘K to jump anywhere', vi: 'Nhấn ⌘K để điều hướng nhanh' },
  },
  work: {
    title: { en: 'Selected Work', vi: 'Dự Án Tiêu Biểu' },
    subtitle: {
      en: 'Shipped plugins, resilient Go CLI tooling, color themes, and production boilerplates maintained on GitHub.',
      vi: 'Các plugin, tiện ích CLI viết bằng Go, bộ giao diện và khung dự án production đang được duy trì trên GitHub.',
    },
    filters: {
      all: { en: 'All work', vi: 'Tất cả' },
      oss: { en: 'Open Source', vi: 'Đóng góp OSS' },
      tools: { en: 'Tools & CLI', vi: 'Công cụ & CLI' },
      themes: { en: 'Themes', vi: 'Giao diện' },
      boilerplates: { en: 'Boilerplates', vi: 'Boilerplates' },
    },
    source: { en: 'GitHub', vi: 'Mã nguồn' },
    expand: { en: 'Expand', vi: 'Phóng to' },
    close: { en: 'Close', vi: 'Đóng' },
  },
  stack: {
    title: { en: 'Engineering Stack', vi: 'Hệ Sinh Thái Công Nghệ' },
    subtitle: {
      en: 'From React & Next.js interfaces to Node.js, Go, containers, multi-cloud IaC, and full-stack observability.',
      vi: 'Từ giao diện React & Next.js tới dịch vụ Node.js, Go, container, hạ tầng đa cloud và giám sát toàn diện.',
    },
    allFilter: { en: 'All layers', vi: 'Tất cả' },
  },
  focus: {
    title: { en: 'What I Do', vi: 'Lĩnh Vực Chuyên Môn' },
    subtitle: {
      en: 'Full ownership across product delivery, backend reliability, deployment automation, and developer experience.',
      vi: 'Làm chủ trọn vẹn chu trình phát triển: từ thiết kế API, độ ổn định backend, tự động hóa CI/CD đến trải nghiệm lập trình viên.',
    },
  },
  closing: {
    interestsTitle: { en: 'Engineering Interests', vi: 'Mối Quan Tâm Kỹ Thuật' },
    contactTitle: { en: 'Let’s build something reliable.', vi: 'Cùng xây dựng hệ thống tin cậy.' },
    contactBody: {
      en: 'Interested in backend architecture, distributed workflows, cloud infrastructure, or developer tooling? Reach out via GitHub.',
      vi: 'Quan tâm đến kiến trúc backend, hệ thống phân tán, hạ tầng cloud hay công cụ lập trình? Hãy kết nối qua GitHub nhé.',
    },
    openGithub: { en: 'Open GitHub Profile', vi: 'Mở Trang GitHub' },
    copyHandle: { en: 'Copy @thailoc-dev', vi: 'Sao chép @thailoc-dev' },
    copied: { en: 'Copied @thailoc-dev', vi: 'Đã sao chép @thailoc-dev' },
    footerNote: {
      en: 'Built with React, TypeScript & Vite · Synced with github.com/thailoc-dev',
      vi: 'Xây dựng với React, TypeScript & Vite · Đồng bộ từ github.com/thailoc-dev',
    },
  },
  cmd: {
    placeholder: { en: 'Type a command or search projects...', vi: 'Nhập lệnh hoặc tìm nhanh dự án...' },
    empty: { en: 'No matching commands.', vi: 'Không tìm thấy lệnh phù hợp.' },
    sections: { en: 'Navigation', vi: 'Điều hướng' },
    projects: { en: 'Projects on GitHub', vi: 'Dự án trên GitHub' },
    actions: { en: 'Quick actions', vi: 'Thao tác nhanh' },
    switchLang: { en: 'Switch language to Vietnamese', vi: 'Chuyển sang tiếng Anh (EN)' },
  },
} as const;

export interface MergedPullRequest {
  number: number;
  scope: string;
  type: 'perf' | 'fix';
  title: string;
  url: string;
}

export const OSS_CONTRIBUTION = {
  repo: 't8y2/dbx',
  repoUrl: 'https://github.com/t8y2/dbx',
  liveUrl: 'https://dbxio.com',
  mergedPrsUrl: 'https://github.com/t8y2/dbx/pulls?q=is%3Apr+author%3Athailoc-dev+is%3Amerged',
  stars: '31.8k',
  mergedCount: '111+',
  badge: {
    en: 'Open Source Contributor',
    vi: 'Đóng góp Mã nguồn mở',
  },
  title: 'dbx',
  summary: {
    en: 'Lightweight 25 MB cross-platform database client supporting 100+ databases (PostgreSQL, MySQL, MongoDB, Redis, Oracle, DuckDB, SQL Server) with built-in AI and MCP Server.',
    vi: 'Trình quản trị cơ sở dữ liệu đa nền tảng siêu nhẹ (25 MB) hỗ trợ hơn 100 hệ quản trị (PostgreSQL, MySQL, MongoDB, Redis, Oracle, DuckDB, SQL Server), tích hợp AI và MCP Server.',
  },
  roleDetail: {
    en: 'Authored 111+ merged PRs across MongoDB shell & BSON performance, PostgreSQL/Oracle/SQL parser reliability, SSH SRV discovery, Go driver decoders, and workbench UI.',
    vi: 'Đóng góp hơn 111 PR đã được merge trải dài từ tối ưu hiệu năng MongoDB/BSON, sửa lỗi driver & parser PostgreSQL/Oracle/SQL, SSH SRV, Go backend tới giao diện workbench.',
  },
  ctaAllPrs: {
    en: 'View 111+ merged PRs',
    vi: 'Xem 111+ PR đã merge',
  },
  recentLabel: {
    en: 'Selected merged pull requests',
    vi: 'Một số Pull Request tiêu biểu đã merge',
  },
  tech: ['Go', 'TypeScript', 'Rust', 'PostgreSQL', 'MongoDB', 'SQL Parsers'],
  prs: [
    {
      number: 15751,
      scope: 'mongodb',
      type: 'perf',
      title: 'reduce BSON copying and grid work when loading query results',
      url: 'https://github.com/t8y2/dbx/pull/15751',
    },
    {
      number: 15830,
      scope: 'mongodb',
      type: 'perf',
      title: 'avoid rescanning shell queries before each regex literal',
      url: 'https://github.com/t8y2/dbx/pull/15830',
    },
    {
      number: 15295,
      scope: 'mongodb',
      type: 'fix',
      title: 'preserve SRV discovery over SSH tunnels',
      url: 'https://github.com/t8y2/dbx/pull/15295',
    },
    {
      number: 14596,
      scope: 'postgres',
      type: 'fix',
      title: 'use hidden tuple locator for keyless duplicate row edits',
      url: 'https://github.com/t8y2/dbx/pull/14596',
    },
    {
      number: 13666,
      scope: 'sql',
      type: 'fix',
      title: 'split large PL/SQL package bodies in linear time',
      url: 'https://github.com/t8y2/dbx/pull/13666',
    },
  ] as MergedPullRequest[],
} as const;

export const LEAD_PROJECT: ProjectItem = {
  id: 'orca-dev-toolbox',
  name: 'Dev Toolbox',
  repo: 'thailoc-dev/orca-dev-toolbox',
  repoUrl: 'https://github.com/thailoc-dev/orca-dev-toolbox',
  liveUrl: 'https://www.onorca.dev/plugins/thailoc-dev/orca-dev-toolbox',
  liveLabel: { en: 'Explore on onorca.dev', vi: 'Xem trên onorca.dev' },
  image: asset('images/orca-dev-toolbox.png'),
  imageAlt: {
    en: 'Dev Toolbox plugin in Orca sidebar showing JWT decoder, Docker Compose converter, and ANSI log cleaner',
    vi: 'Giao diện plugin Dev Toolbox trên thanh bên Orca với JWT decoder, chuyển đổi Docker Compose và lọc log ANSI',
  },
  group: 'tools',
  category: { en: 'Featured · Orca Plugin', vi: 'Nổi bật · Plugin Orca' },
  summary: {
    en: '49 offline developer utilities right inside Orca’s sidebar — paste any payload and jump straight into the matching tool.',
    vi: '49 tiện ích lập trình chạy hoàn toàn ngoại tuyến ngay trong thanh bên Orca — dán dữ liệu để mở đúng công cụ tương ứng.',
  },
  details: {
    en: 'Built 100% offline so JWTs, SSL certificates, and secrets never leave your machine. Includes docker run to Compose conversion, JSON diff, TOML, secret redaction, LLM token counting, and ANSI terminal cleanup.',
    vi: 'Vận hành 100% cục bộ để token JWT, chứng chỉ SSL và khóa bí mật không bao giờ rời khỏi máy. Bao gồm chuyển đổi docker run sang Compose, so sánh JSON, TOML, ẩn bí mật, đếm token LLM và làm sạch log ANSI.',
  },
  highlights: {
    en: ['49 local tools with zero telemetry', 'Smart auto-routing on paste', 'Published on Orca catalog'],
    vi: ['49 công cụ cục bộ, không gửi dữ liệu ra ngoài', 'Tự động nhận diện định dạng khi dán', 'Phát hành trên thư viện Orca'],
  },
  tech: ['JavaScript', 'Offline-first', 'DevTools', 'GitHub Actions'],
  stars: 5,
};

export const PPTX_PROJECT: ProjectItem = {
  id: 'orca-pptx-viewer',
  name: 'Presentation Viewer',
  repo: 'thailoc-dev/orca-pptx-viewer',
  repoUrl: 'https://github.com/thailoc-dev/orca-pptx-viewer',
  image: asset('images/orca-pptx-viewer.png'),
  imageAlt: {
    en: 'Presentation Viewer rendering PowerPoint slides inside Orca editor',
    vi: 'Plugin Presentation Viewer hiển thị slide PowerPoint ngay trong trình soạn thảo Orca',
  },
  group: 'tools',
  category: { en: 'Orca Plugin', vi: 'Plugin Orca' },
  summary: {
    en: 'Read-only PowerPoint slide preview (.pptx, .ppsx, .potx) inside Orca’s editor with thumbnails, keyboard shortcuts, and macro-safe rendering.',
    vi: 'Xem trực tiếp file thuyết trình PowerPoint (.pptx, .ppsx, .potx) ở chế độ chỉ đọc trong Orca, hỗ trợ danh sách trang, phím tắt và an toàn macro.',
  },
  details: {
    en: 'Renders text, shapes, pictures, tables, charts, SmartArt, and gradients faithfully while syncing UI chrome with light and dark themes.',
    vi: 'Hiển thị chuẩn xác văn bản, bảng, biểu đồ, SmartArt và màu nền gốc, đồng bộ mượt mà với giao diện sáng/tối của trình soạn thảo.',
  },
  highlights: {
    en: ['Zero macro execution', 'Thumbnail sidebar & keyboard navigation'],
    vi: ['An toàn tuyệt đối, không chạy macro', 'Thanh thumbnail & điều hướng phím tắt'],
  },
  tech: ['HTML', 'JavaScript', 'OOXML'],
  stars: 2,
};

export const HOP_PROJECT = {
  id: 'hop',
  name: 'hop',
  repo: 'thailoc-dev/hop',
  repoUrl: 'https://github.com/thailoc-dev/hop',
  group: 'tools' as const,
  category: { en: 'Go CLI · Daemon Supervisor', vi: 'Go CLI · Giám sát Tunnel' },
  summary: {
    en: 'Supervised SSH tunnels to Docker containers on remote hosts. Automatically heals across container restarts, laptop sleep, and Wi-Fi switches.',
    vi: 'SSH tunnel tự giám sát tới Docker container trên máy chủ từ xa. Tự động khôi phục khi container restart, gập máy hoặc đổi mạng.',
  },
  command: 'hop example-backend-dev app_mongo_staging 27017 27018',
  tech: ['Go', 'SSH', 'Docker', 'CLI'],
  states: [
    {
      id: 'active',
      label: { en: 'Active', vi: 'Ổn định' },
      lines: [
        { type: 'cmd', text: '$ hop example-backend-dev app_mongo_staging 27017 27018' },
        { type: 'info', text: '▸ resolved container app_mongo_staging → 172.18.0.4:27017' },
        { type: 'ok', text: '✓ tunnel active  localhost:27018 → 172.18.0.4:27017 (pid 48210)' },
        { type: 'muted', text: '  watching container IP & SSH keepalive every 5s...' },
      ],
    },
    {
      id: 'restart',
      label: { en: 'Container restart', vi: 'Restart container' },
      lines: [
        { type: 'warn', text: '! event  app_mongo_staging restarted on example-backend-dev' },
        { type: 'info', text: '▸ re-resolved IP  172.18.0.4 → 172.18.0.9' },
        { type: 'info', text: '▸ rebuilding SSH forward on localhost:27018' },
        { type: 'ok', text: '✓ tunnel restored in 420ms  localhost:27018 → 172.18.0.9:27017' },
      ],
    },
    {
      id: 'wake',
      label: { en: 'Laptop wake', vi: 'Mở lại máy' },
      lines: [
        { type: 'warn', text: '! event  network interface changed after system sleep' },
        { type: 'info', text: '▸ dropping stale SSH socket, reconnecting with backoff' },
        { type: 'info', text: '▸ verified container healthy at 172.18.0.9:27017' },
        { type: 'ok', text: '✓ tunnel re-established  localhost:27018 ready' },
      ],
    },
  ],
} as const;

export const THEME_PROJECTS: ProjectItem[] = [
  {
    id: 'orca-rose-pine',
    name: 'Rosé Pine for Orca',
    repo: 'thailoc-dev/orca-rose-pine',
    repoUrl: 'https://github.com/thailoc-dev/orca-rose-pine',
    image: asset('images/orca-rose-pine.png'),
    imageAlt: {
      en: 'Rosé Pine, Moon, and Dawn theme variants for Orca',
      vi: 'Ba biến thể Rosé Pine, Moon và Dawn cho Orca',
    },
    group: 'themes',
    category: { en: 'Theme Pack · 3 Variants', vi: 'Bộ giao diện · 3 biến thể' },
    summary: {
      en: 'Rosé Pine, Moon, and Dawn palettes tuned across app chrome, terminal ANSI colors, and code syntax.',
      vi: 'Bộ màu Rosé Pine, Moon và Dawn tinh chỉnh đồng bộ cho giao diện, terminal ANSI và cú pháp mã nguồn.',
    },
    details: { en: '', vi: '' },
    highlights: { en: [], vi: [] },
    tech: ['Rosé Pine', 'Moon', 'Dawn'],
    stars: 1,
  },
  {
    id: 'orca-dracula-night',
    name: 'Dracula Night for Orca',
    repo: 'thailoc-dev/orca-dracula-night',
    repoUrl: 'https://github.com/thailoc-dev/orca-dracula-night',
    image: asset('images/orca-dracula-night.png'),
    imageAlt: {
      en: 'Dracula Night theme preview for Orca editor and terminal',
      vi: 'Giao diện Dracula Night trên trình soạn thảo và terminal của Orca',
    },
    group: 'themes',
    category: { en: 'Theme · Indigo Night', vi: 'Giao diện · Chàm đêm' },
    summary: {
      en: 'Deep indigo night palette with crisp pink accents calibrated for long coding and terminal sessions.',
      vi: 'Bảng màu chàm đêm sâu điểm xuyết sắc hồng tinh tế, tối ưu thị giác cho các phiên code kéo dài.',
    },
    details: { en: '', vi: '' },
    highlights: { en: [], vi: [] },
    tech: ['App UI', 'Terminal', 'Syntax'],
    stars: 1,
  },
];

export const BOILERPLATES: BoilerplateItem[] = [
  {
    id: 'express-typescript-boilerplate',
    name: 'express-typescript-boilerplate',
    repoUrl: 'https://github.com/thailoc-dev/express-typescript-boilerplate',
    language: 'TypeScript',
    languageColor: '#3178C6',
    stars: 2,
    summary: {
      en: 'Battle-tested Express 5 & TypeScript backend foundation with PostgreSQL, Drizzle ORM, and BullMQ background queues.',
      vi: 'Khung backend Express 5 & TypeScript chuẩn production tích hợp PostgreSQL, Drizzle ORM và hàng đợi BullMQ.',
    },
    stack: ['Node.js', 'Express 5', 'PostgreSQL', 'Drizzle ORM', 'BullMQ'],
  },
  {
    id: 'reactjs-boilerplate',
    name: 'reactjs-boilerplate',
    repoUrl: 'https://github.com/thailoc-dev/reactjs-boilerplate',
    language: 'TypeScript',
    languageColor: '#3178C6',
    stars: 2,
    summary: {
      en: 'Production-ready React SPA boilerplate built on Vite 7, strict TypeScript 5, and 100% type-safe TanStack Router.',
      vi: 'Khung khởi tạo React SPA sẵn sàng production trên nền Vite 7, TypeScript 5 strict và TanStack Router an toàn kiểu.',
    },
    stack: ['React', 'Vite 7', 'TanStack Router'],
  },
];

export const STACK_CATEGORIES: StackCategory[] = [
  {
    id: 'frontend',
    label: { en: 'Frontend', vi: 'Frontend' },
    items: [
      { name: 'React', color: '#61DAFB' },
      { name: 'Next.js', color: '#E8EAED' },
      { name: 'TypeScript', color: '#3178C6' },
      { name: 'JavaScript', color: '#F7DF1E' },
      { name: 'HTML', color: '#E34F26' },
      { name: 'CSS', color: '#38BDF8' },
    ],
  },
  {
    id: 'backend',
    label: { en: 'Backend', vi: 'Backend' },
    items: [
      { name: 'Node.js', color: '#5FA04E' },
      { name: 'NestJS', color: '#E0234E' },
      { name: 'Express', color: '#E8EAED' },
      { name: 'Go', color: '#00ADD8' },
      { name: 'REST APIs', color: '#94A3B8' },
      { name: 'Webhooks', color: '#94A3B8' },
      { name: 'Background Jobs', color: '#94A3B8' },
      { name: 'Microservices', color: '#94A3B8' },
    ],
  },
  {
    id: 'database',
    label: { en: 'Database', vi: 'Cơ sở dữ liệu' },
    items: [
      { name: 'PostgreSQL', color: '#4169E1' },
      { name: 'MySQL', color: '#4479A1' },
      { name: 'MongoDB', color: '#47A248' },
      { name: 'Redis', color: '#FF4438' },
    ],
  },
  {
    id: 'cloud',
    label: { en: 'Cloud', vi: 'Đám mây' },
    items: [
      { name: 'AWS', color: '#FF9900' },
      { name: 'Azure', color: '#0089D6' },
      { name: 'Google Cloud', color: '#4285F4' },
      { name: 'Serverless', color: '#FD5750' },
      { name: 'AWS CDK', color: '#FF9900' },
    ],
  },
  {
    id: 'infrastructure',
    label: { en: 'Infrastructure', vi: 'Hạ tầng' },
    items: [
      { name: 'Docker', color: '#2496ED' },
      { name: 'Docker Compose', color: '#2496ED' },
      { name: 'Nginx', color: '#009639' },
      { name: 'Traefik', color: '#24A1C1' },
      { name: 'Linux', color: '#FCC624' },
    ],
  },
  {
    id: 'cicd',
    label: { en: 'CI/CD', vi: 'CI/CD' },
    items: [
      { name: 'GitHub Actions', color: '#2088FF' },
      { name: 'Bitbucket Pipelines', color: '#2684FF' },
    ],
  },
  {
    id: 'observability',
    label: { en: 'Observability', vi: 'Giám sát' },
    items: [
      { name: 'Prometheus', color: '#E6522C' },
      { name: 'Grafana', color: '#F46800' },
      { name: 'Loki', color: '#F46800' },
      { name: 'Alloy', color: '#F46800' },
      { name: 'Datadog', color: '#A855F7' },
    ],
  },
  {
    id: 'tools',
    label: { en: 'Tools', vi: 'Công cụ' },
    items: [
      { name: 'Git', color: '#F05032' },
      { name: 'GitHub', color: '#E8EAED' },
      { name: 'Bitbucket', color: '#2684FF' },
      { name: 'Testing', color: '#34D399' },
    ],
  },
];

export const CAPABILITIES: CapabilityTile[] = [
  {
    id: 'fullstack',
    title: { en: 'Fullstack Development', vi: 'Phát triển Fullstack' },
    description: {
      en: 'React and Next.js frontends built directly on top of APIs I design, deploy, and operate myself.',
      vi: 'Ứng dụng React và Next.js gắn kết trực tiếp với hệ thống API do chính mình thiết kế, triển khai và vận hành.',
    },
    tags: ['React', 'Next.js', 'TypeScript'],
  },
  {
    id: 'backend',
    title: { en: 'Backend Engineering', vi: 'Kỹ thuật Backend' },
    description: {
      en: 'REST APIs, webhooks, background jobs, microservices, and resilient third-party integrations.',
      vi: 'Thiết kế REST API, webhook, xử lý hàng đợi nền, microservices và tích hợp dịch vụ bên thứ ba tin cậy.',
    },
    tags: ['Node.js', 'NestJS', 'Express', 'Go'],
  },
  {
    id: 'cloud',
    title: { en: 'Cloud & Infrastructure', vi: 'Đám mây & Hạ tầng' },
    description: {
      en: 'AWS, Azure, Google Cloud, serverless, AWS CDK, Docker, Nginx, Traefik, CI/CD, and zero-downtime deployments.',
      vi: 'AWS, Azure, Google Cloud, serverless, AWS CDK, Docker, Nginx, Traefik, CI/CD và triển khai không gián đoạn.',
    },
    tags: ['AWS', 'Docker', 'Nginx', 'Traefik'],
  },
  {
    id: 'observability',
    title: { en: 'Observability & Alerting', vi: 'Giám sát & Cảnh báo' },
    description: {
      en: 'Metrics, structured logs, and actionable alerts with Prometheus, Grafana, Loki, Alloy, and Datadog.',
      vi: 'Chỉ số hệ thống, log tập trung và cảnh báo chính xác với Prometheus, Grafana, Loki, Alloy và Datadog.',
    },
    tags: ['Prometheus', 'Grafana', 'Loki', 'Datadog'],
  },
  {
    id: 'tooling',
    title: { en: 'Developer Tooling', vi: 'Công cụ Lập trình viên' },
    description: {
      en: 'Internal tools, editor plugins, boilerplates, and CLI automation that shorten daily feedback loops.',
      vi: 'Công cụ nội bộ, plugin trình soạn thảo, mẫu khởi tạo và tiện ích CLI giúp tăng tốc quy trình phát triển.',
    },
    tags: ['Orca Plugins', 'Go CLI', 'Boilerplates'],
  },
];

export const ENGINEERING_INTERESTS: LocalizedText[] = [
  {
    en: 'Software architecture and clear service boundaries',
    vi: 'Kiến trúc phần mềm và phân tách ranh giới dịch vụ rõ ràng',
  },
  {
    en: 'Distributed systems and reliable background processing',
    vi: 'Hệ thống phân tán và xử lý tác vụ nền tin cậy',
  },
  {
    en: 'Cloud infrastructure, infrastructure as code, and deployment automation',
    vi: 'Hạ tầng đám mây, infrastructure as code và tự động hóa triển khai',
  },
  {
    en: 'Observability: metrics, logs, and meaningful alerts',
    vi: 'Khả năng quan sát hệ thống: metrics, logs và cảnh báo đúng trọng tâm',
  },
  {
    en: 'Developer experience and developer productivity tooling',
    vi: 'Trải nghiệm lập trình viên và các công cụ tối ưu năng suất',
  },
];
