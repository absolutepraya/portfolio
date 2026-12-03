// Import project images and videos

export type ProjectKind =
  | 'web'
  | 'mobile'
  | 'backend'
  | 'cli'
  | 'desktop'
  | 'game'
  | 'agent';

export type ProjectTag =
  | 'full-stack'
  | 'frontend'
  | 'ai'
  | 'automation'
  | 'open-source'
  | 'knowledge-graph'
  | 'personal-assistant'
  | 'macos';

export const projectKindLabels: Record<ProjectKind, string> = {
  web: 'Web',
  mobile: 'Mobile',
  backend: 'Backend',
  cli: 'CLI',
  desktop: 'Desktop',
  game: 'Game',
  agent: 'Agent',
};

export const projectTagLabels: Record<ProjectTag, string> = {
  'full-stack': 'Full-stack',
  frontend: 'Frontend',
  ai: 'AI',
  automation: 'Automation',
  'open-source': 'Open source',
  'knowledge-graph': 'Knowledge graph',
  'personal-assistant': 'Personal assistant',
  macos: 'macOS',
};

interface Project {
  preview?: string | null;
  isVideo?: boolean;
  videoPlaybackRate?: number;
  title: string;
  kind: ProjectKind;
  tags: ProjectTag[];
  date: string;
  subtitle: string;
  stacks: string[];
  url: string;
  github: string;
  npm?: string;
  favicon?: string;
}

import AurumVideo from '../assets/projects/aurum.mp4';
import BKUIVideo from '../assets/projects/bkui.mp4';
import BursawatchVideo from '../assets/projects/bursawatch.mp4';
// Import favicon icons
import GrabAuto from '../assets/projects/grabauto.webp';
import MarkaPreview from '../assets/projects/marka.png';
import MonaraVideo from '../assets/projects/monara.mp4';
import MonaraIcon from '../assets/projects/monara-icon.png';
import MugiPreview from '../assets/projects/mugi.webp';
import NuSantap from '../assets/projects/nusantap.webp';
import NuSantapIcon from '../assets/projects/nusantap-icon.svg';
import PintaruVideo from '../assets/projects/pintaru.mp4';
import PintaruIcon from '../assets/projects/pintaru-icon.png';
import SIRAVideo from '../assets/projects/sira.mp4';
import SIRAIcon from '../assets/projects/sira-icon.png';

const projectsData: Project[] = [
  {
    preview: MarkaPreview,
    title: 'Marka',
    kind: 'web',
    tags: ['full-stack', 'ai', 'open-source'],
    date: '06/2026 - Present',
    subtitle:
      'Building Marka, an open-source, self-hostable personal library for everything people want to save and revisit, from movie watchlists and shopping wishlists to social posts, articles, design references, and course files. Marka brings these scattered saves into one searchable, cross-device archive and preserves their context with visual previews, tags, and reader views.',
    stacks: [
      'nextjs',
      'nodejs',
      'typescript',
      'docker',
      'meilisearch',
      'openai',
    ],
    url: 'https://marka.abhipraya.dev/',
    github: 'https://github.com/absolutepraya/marka',
  },
  {
    preview: MugiPreview,
    title: 'Mugi',
    kind: 'desktop',
    tags: ['ai', 'macos'],
    date: '11/2026 - Present',
    subtitle:
      "Built Mugi, the upscaler for your AI-generated images. Image generators often return soft, low-resolution pictures, so Mugi enlarges them, and ordinary photos too, to 4K or 8K and rebuilds the fine detail entirely on your Mac, with nothing uploaded. A native SwiftUI app drives a local Python engine that runs [SeedVR2](https://github.com/ByteDance-Seed/SeedVR), DRCT-L, HAT-L, and Real-ESRGAN on the Mac's GPU, with side-by-side model comparison and a built-in updater that verifies every download before installing.",
    stacks: ['swift', 'python', 'pytorch'],
    url: 'https://mugi.abhipraya.dev/',
    github: 'https://github.com/absolutepraya/mugi-upscale',
  },
  {
    preview: MonaraVideo,
    isVideo: true,
    title: 'Monara (FinTechathon 2026)',
    kind: 'web',
    tags: ['full-stack', 'ai', 'open-source'],
    date: '10/2026',
    subtitle:
      'Built an AI personal-finance assistant with a team of five. It reads supported bank emails into a ledger you review before anything counts, then tracks budgets, goals, and a month-end spending forecast. One Cloudflare Workers agent handles both in-app chat and WhatsApp, and it needs an explicit yes before deleting anything. My part was the architecture, the Gmail onboarding and import, the forecast, and the demo video.',
    stacks: ['nextjs', 'typescript', 'supabase', 'postgresql', 'cloudflare'],
    url: '',
    github: 'https://github.com/ZoeMohamed/Monara',
    favicon: MonaraIcon,
  },
  {
    preview: BursawatchVideo,
    isVideo: true,
    title: 'Bursawatch',
    kind: 'web',
    tags: ['full-stack', 'ai', 'automation'],
    date: '09/2026',
    subtitle:
      'Built an Indonesian equity intelligence platform that filters multi-source market updates with AI and delivers source-linked news and analyst trade plans to Discord. Under the hood, Hermes cron jobs use [Hermes Agent](https://github.com/NousResearch/hermes-agent) to process and deliver market updates, backed by Python pipelines for ingestion, deduplication, retries, and delivery receipts, Supabase configuration, and Next.js web apps for operators and readers.',
    stacks: ['hermes', 'nextjs', 'typescript', 'python', 'supabase'],
    url: '',
    github: 'https://github.com/absolutepraya/bursawatch-engine',
  },
  {
    title: 'wt',
    kind: 'cli',
    tags: ['automation', 'open-source'],
    date: '07/2026 - Present',
    subtitle:
      'An agent-first Git worktree manager with isolated slots, port offsets, automatic setup and teardown, concurrency locking, safety checks, and shell navigation for running multiple coding agents on one project without collisions.',
    stacks: ['python'],
    url: '',
    github: 'https://github.com/absolutepraya/wt',
    npm: 'https://www.npmjs.com/package/@absolutepraya/wt',
  },
  // {
  //   title: 'Hermes Agent',
  //   kind: 'agent',
  //   tags: ['ai', 'automation', 'personal-assistant'],
  //   date: '05/2026',
  //   subtitle:
  //     'A 24/7 AI agent I built and operate on my VPS, available through Telegram, Discord, and WhatsApp. It combines a configurable LLM with custom skills and MCP integrations for charts, finance, weather, Google Workspace, and RSS, plus identity-aware permissions and risk-based approvals.',
  //   stacks: ['python', 'claude', 'openai', 'docker'],
  //   url: '',
  //   github: '',
  // },
  {
    preview: SIRAVideo,
    isVideo: true,
    title: 'SIRA',
    kind: 'web',
    tags: ['full-stack', 'ai', 'automation'],
    date: '01/2026 - 05/2026',
    subtitle:
      'SIRA (Smart Invoice Reminder AI) is a production accounts-receivable platform. Led a team of 8 to build daily payment-risk scoring and approval-gated reminder emails with risk-based tone, plus invoice and payment workflows, finance dashboards, Telegram alerts, and CI-backed testing, observability, error handling, and logging, earning the faculty Tech Wizard award.',
    stacks: [
      'reactjs',
      'vitejs',
      'typescript',
      'tailwindcss',
      'python',
      'supabase',
      'postgresql',
      'redis',
    ],
    url: '',
    github: '',
    favicon: SIRAIcon,
  },
  {
    preview: AurumVideo,
    isVideo: true,
    videoPlaybackRate: 2,
    title: 'Aurum Art Gallery',
    kind: 'web',
    tags: ['full-stack', 'ai', 'knowledge-graph'],
    date: '11/2025',
    subtitle:
      'A historic-art exploration app built on a Neo4j knowledge graph. It seeds artwork and artist records, enriches artist relationships from Wikidata, and generates embeddings for semantic artwork search and a Gemini-powered museum guide grounded in retrieved collection context. Visitors can explore a force-directed graph connecting artists, artworks, and artistic movements.',
    stacks: [
      'bun',
      'nextjs',
      'typescript',
      'tailwindcss',
      'neo4j',
      'gemini',
      'vercelaisdk',
    ],
    url: '',
    github: 'https://github.com/absolutepraya/aurum-knowledge-graph',
  },
  {
    preview: BKUIVideo,
    isVideo: true,
    videoPlaybackRate: 2,
    title: 'Bedah Kampus UI 2025',
    kind: 'web',
    tags: ['full-stack'],
    date: '11/2025',
    subtitle:
      'Built the Bedah Kampus UI 2025 platform for attendee onboarding, profile and education management, category-based ticket sales, merchandise ordering, and QR ticket generation and scanning. Integrated Midtrans payments, confirmation emails with ticket details, and role-aware auth/RLS for secure organizer operations.',
    stacks: ['nextjs', 'typescript', 'bun', 'supabase', 'midtrans'],
    url: 'https://dev.bedahkampusui.com/tickets',
    github: 'https://github.com/absolutepraya/bkui',
  },
  // {
  //   preview: null,
  //   title: 'Strata',
  //   type: ['Fullstack', 'Web App'],
  //   date: '11/2025',
  //   subtitle:
  //     'Strata is an AI-driven incident analyst that helps engineers troubleshoot AWS infrastructure issues in seconds. It takes your problem description, logs, metrics, and events, then generates ranked root-cause hypotheses, a clear human-readable timeline of what happened, and safe, explainable fix plans you can follow immediately.',
  //   stacks: ['bun', 'nextjs', 'typescript', 'tailwindcss', 'prisma', 'postgresql', 'openai', 'vercelaisdk'],
  //   url: '',
  //   github: '',
  // },
  {
    preview: PintaruVideo,
    isVideo: true,
    title: 'PINTARU',
    kind: 'web',
    tags: ['full-stack', 'ai'],
    date: '03/2025 - 04/2025',
    subtitle:
      'Built an AI study-video pipeline that turns text, image, and PDF questions into narrated explanations. Gemini and OpenAI generate lesson content, [Manim](https://github.com/3b1b/manim) renders visual explanations, Azure Speech produces narration, and Bull/Redis coordinates background video jobs backed by Supabase.',
    stacks: [
      'bun',
      'nextjs',
      'typescript',
      'tailwindcss',
      'express',
      'redis',
      'rabbitmq',
      'supabase',
      'python',
      'gemini',
      'openai',
      'docker',
      'digitalocean',
    ],
    url: '',
    github: 'https://github.com/Tianrider/pintaru',
    favicon: PintaruIcon,
  },
  {
    preview: NuSantap,
    title: 'NuSantap (Gov-AI)',
    kind: 'mobile',
    tags: ['full-stack', 'ai'],
    date: '11/2024',
    subtitle:
      "Built a meal-recommendation app for Indonesia's Makan Bergizi Gratis program that turns camera scans into a 14-nutrient-deficiency probability vector, refines it with three adaptive questions, then selects meals and calculates daily nutrition fulfillment. Includes QR redemption, an admin dashboard, Tableau stunting maps, and regional weekly-menu generation.",
    stacks: [
      'nodejs',
      'npm',
      'nextjs',
      'javascript',
      'tailwindcss',
      'firebase',
      'azure',
      'openai',
    ],
    url: '',
    github: 'https://github.com/absolutepraya/nusantap',
    favicon: NuSantapIcon,
  },
  {
    preview: GrabAuto,
    title: 'GrabAuto (hackjakarta 2024)',
    kind: 'web',
    tags: ['frontend', 'ai'],
    date: '07/2024',
    subtitle:
      'Built a 23-hour breakdown-assistance prototype where drivers describe symptoms and Gemini classifies the issue against a curated set of common failures. The guided flow then provides an analysis screen, map-based nearby-mechanic discovery, and a locally contextualized repair-cost estimate with materials, on-site service fee, and total range.',
    stacks: [
      'nodejs',
      'npm',
      'vitejs',
      'reactjs',
      'typescript',
      'tailwindcss',
      'gemini',
    ],
    url: '',
    github: 'https://github.com/Tianrider/GrabAuto',
  },
  // {
  //   preview: null,
  //   title: 'SwiftCash',
  //   kind: 'web',
  //   tags: ['full-stack'],
  //   date: '02/2025',
  //   subtitle:
  //     'A fast, secure, and reliable web-based digital banking app with dynamic account management and a powerful admin system. Built by maxxing out Next.js performance optimizations.',
  //   stacks: [
  //     'bun',
  //     'nextjs',
  //     'typescript',
  //     'tailwindcss',
  //     'supabase',
  //     'postgresql',
  //   ],
  //   url: 'https://swiftcash.abhipraya.dev/',
  //   github: 'https://github.com/absolutepraya/swiftcash',
  // },
  // {
  //   preview: null,
  //   title: 'NuSantap Dashboard',
  //   kind: 'web',
  //   tags: ['full-stack', 'ai'],
  //   date: '11/2024',
  //   subtitle:
  //     'A dashboard for NuSantap, featuring analytics graphs, user meal QR scans, and a stunting prevalence map at both provincial and national levels, with the ability to generate and manage weekly meal plans.',
  //   stacks: [
  //     'nodejs',
  //     'npm',
  //     'nextjs',
  //     'typescript',
  //     'tailwindcss',
  //     'firebase',
  //     'azure',
  //     'openai',
  //   ],
  //   url: 'https://nusantap-dashboard.vercel.app/',
  //   github: '',
  // },
  // {
  //   preview: Portfolio,
  //   title: 'Personal Portfolio',
  //   kind: 'web',
  //   tags: ['frontend'],
  //   date: '08/2024',
  //   subtitle:
  //     'Personal portfolio website, showcasing skills, experiences, achievements, and projects. Contents are to be updated regularly. Feel free to explore and reach out!',
  //   stacks: [
  //     'bun',
  //     'npm',
  //     'vitejs',
  //     'reactjs',
  //     'javascript',
  //     'tailwindcss',
  //     'cloudflare',
  //   ],
  //   url: 'https://abhipraya.dev/',
  //   github: 'https://github.com/absolutepraya/portfolio',
  //   favicon: PortfolioIcon,
  // },
];

export default projectsData;
