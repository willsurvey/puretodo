# PureTodo

> **Focus on What Matters**

A minimalist todo app built with Next.js, TypeScript, and Tailwind CSS. No AI, no gamification, no analytics — just you and your tasks.

---

## ✨ Features

- **Instant task management** — Add, complete, edit, and delete tasks with zero friction
- **Inline editing** — Double-click any task to edit it in place
- **Smart filters** — Toggle between All, Active, and Completed views with animated transitions
- **Undo delete** — Accidentally deleted a task? One-click undo via toast notification
- **Dark mode** — Seamless theme switching with system preference detection
- **Keyboard shortcuts** — `Ctrl+N` to focus input, `Escape` to dismiss, `Enter` to submit
- **Full accessibility** — WCAG 2.1 AA compliant with keyboard navigation, ARIA labels, and reduced motion support
- **Local-first** — All data stored in localStorage. No accounts, no servers, no tracking
- **Blazing fast** — Under 100KB gzipped, Lighthouse 100 target

## 🛠️ Tech Stack

| Category | Choice | Rationale |
|---|---|---|
| Framework | Next.js 16 (App Router) | SSG/SSR, TypeScript, fast builds |
| Language | TypeScript (strict) | Full type safety, zero `any` |
| Styling | Tailwind CSS v4 | Utility-first, zero runtime CSS |
| State | Zustand | Lightweight, persist middleware |
| Animation | Framer Motion | Subtle, purposeful micro-interactions |
| Icons | Lucide React | Tree-shakeable, consistent |
| Fonts | Geist Sans & Mono | Modern, clean, Vercel's default |
| Storage | localStorage | Privacy-first, no backend needed |

## 📁 Project Structure

```
puretodo/
├── app/
│   ├── layout.tsx            # Root layout (fonts, theme, metadata)
│   ├── page.tsx              # Main todo app page
│   ├── globals.css           # Design system (CSS variables, themes)
│   ├── not-found.tsx         # 404 page
│   └── error.tsx             # Error boundary
├── components/
│   ├── todo/
│   │   ├── TodoHeader.tsx    # App header + theme toggle
│   │   ├── TodoInput.tsx     # Input form with validation
│   │   ├── TodoList.tsx      # List container with animations
│   │   ├── TodoItem.tsx      # Individual task (toggle, edit, delete)
│   │   ├── TodoFilters.tsx   # Filter tabs (All/Active/Completed)
│   │   ├── TodoFooter.tsx    # Counter + clear completed
│   │   └── TodoEmptyState.tsx # Friendly empty states
│   ├── ui/
│   │   ├── Button.tsx        # Reusable button component
│   │   ├── Checkbox.tsx      # Custom animated checkbox
│   │   ├── IconButton.tsx   # Icon-only button
│   │   ├── ThemeToggle.tsx   # Dark mode toggle
│   │   ├── Toast.tsx         # Toast notification system
│   │   └── Skeleton.tsx      # Loading skeleton
│   └── providers/
│       └── ThemeProvider.tsx  # Theme hydration provider
├── hooks/
│   ├── useLocalStorage.ts    # Generic localStorage hook
│   ├── useTheme.ts           # Theme management (light/dark/system)
│   ├── useToast.ts           # Toast notifications
│   └── useKeyboardShortcuts.ts # Global keyboard shortcuts
├── stores/
│   └── todoStore.ts          # Zustand store with persist
├── lib/
│   ├── constants.ts           # App constants
│   ├── validators.ts         # Input validation & sanitization
│   ├── utils.ts              # Helper functions (cn, formatItemCount)
│   ├── motion.ts             # Framer Motion variants
│   ├── export.ts             # Export/import todos
│   └── migrations.ts         # Data migration logic
├── types/
│   └── todo.ts                # TypeScript types
└── public/
    ├── manifest.json          # PWA manifest
    ├── icon-192.png           # PWA icon
    ├── icon-512.png           # PWA icon
    └── favicon.svg           # Favicon
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd puretodo

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 🎨 Design System

### Color System

The app uses a CSS custom property-based design system that automatically switches between light and dark themes via the `.dark` class:

| Token | Light | Dark |
|---|---|---|
| `--color-background` | `#ffffff` | `#0a0a0a` |
| `--color-foreground` | `#0a0a0a` | `#fafafa` |
| `--color-border` | `#e5e5e5` | `#262626` |
| `--color-accent` | `#171717` | `#fafafa` |

### Typography

- **Body**: Geist Sans (variable font)
- **Monospace**: Geist Mono (variable font)
- **Base size**: 16px (prevents iOS zoom)

### Motion

All animations follow a consistent `cubic-bezier(0.4, 0, 0.2, 1)` easing curve with durations of 150–300ms. Reduced motion is respected via `prefers-reduced-motion`.

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| `Ctrl/Cmd + N` | Focus input field |
| `Enter` | Submit task / Save edit |
| `Escape` | Clear input / Cancel edit |
| `Tab` | Navigate between elements |
| Double-click | Edit task text |

## ♿ Accessibility

- Full keyboard navigation for all interactive elements
- ARIA labels on icon-only buttons
- ARIA live regions for dynamic content updates
- Screen reader friendly (proper heading hierarchy)
- `prefers-reduced-motion` support
- Skip to content link
- Minimum 4.5:1 color contrast ratio
- Minimum 44×44px touch targets on mobile

## 🔒 Security

- Input sanitization (HTML tag stripping)
- XSS prevention (no `dangerouslySetInnerHTML` with user content)
- Content Security Policy headers
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- No third-party scripts or tracking
- No external API calls
- Privacy-first: all data stays in your browser

## 📱 PWA Support

The app includes a web app manifest for "Add to Home Screen" on mobile devices. Icons are provided at 192×192 and 512×512.

## 🌐 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

The app is optimized for Vercel's Edge Runtime with static generation.

## 🧪 Philosophy

> *"Do one thing, and do it well."*

PureTodo is intentionally minimal. There are:
- ❌ No AI features
- ❌ No gamification (XP, levels, achievements)
- ❌ No analytics dashboard
- ❌ No social features
- ❌ No database backend
- ❌ No user accounts

And there are:
- ✅ Micro-interactions that feel perfect
- ✅ Keyboard navigation that's flawless
- ✅ Accessibility that's WCAG 2.1 AA compliant
- ✅ Dark mode that's seamless
- ✅ Performance that's blazing fast

## 📄 License

MIT

---

Built with ❤️ and the belief that software should respect your time.
