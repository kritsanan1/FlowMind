
# File Structure Documentation

## Project Overview
1FLOW.CSM is a full-stack TypeScript social media management application with React frontend, Express backend, and PostgreSQL database integration.

## Directory Structure Analysis

```
📁 1flow-csm/ (Root Directory)
├── 🟢 .gitignore                          # Git ignore patterns for node_modules, dist, env files
├── 🟢 .replit                            # Replit configuration for development environment
├── 🟢 components.json                    # shadcn/ui component configuration
├── 🟢 drizzle.config.ts                 # Drizzle ORM database configuration
├── 🟢 package.json                      # Project dependencies and npm scripts
├── 🟢 package-lock.json                 # Locked dependency versions for reproducible builds
├── 🟢 postcss.config.js                 # PostCSS configuration for Tailwind CSS
├── 🟢 replit.md                         # Project documentation and architecture overview
├── 🟢 tailwind.config.ts                # Tailwind CSS configuration and theming
├── 🟢 tsconfig.json                     # TypeScript compiler configuration
├── 🟢 vite.config.ts                    # Vite build tool configuration
├── 📁 attached_assets/                   # Documentation and prompt files
│   ├── 🟢 Pasted--1FLOW-CSM-Master-Prompt... # Master prompt documentation
│   ├── 🟢 Pasted-You-are-a-technical-docu... # Technical documentation specs
│   └── 🟢 Pasted-You-are-application-deve... # Development assistant prompt
├── 📁 client/                            # Frontend React application
│   ├── 🟢 index.html                    # Main HTML template for React app
│   └── 📁 src/                          # React source code
│       ├── 🟡 App.tsx                   # Main React component with routing (6 imports)
│       ├── 🟢 index.css                 # Global CSS styles and Tailwind imports
│       ├── 🟢 main.tsx                  # React application entry point
│       ├── 📁 components/               # Reusable React components
│       │   ├── 🟡 sidebar.tsx           # Main navigation sidebar component (5 imports)
│       │   ├── 📁 dashboard/            # Dashboard-specific components
│       │   │   ├── 🟡 connected-accounts.tsx    # Social media accounts display (4 imports)
│       │   │   ├── 🟡 performance-chart.tsx     # Analytics chart component (6 imports)
│       │   │   ├── 🟡 recent-activity.tsx       # Recent posts activity feed (5 imports)
│       │   │   ├── 🟢 stats-card.tsx            # Statistics display cards (3 imports)
│       │   │   └── 🟡 upcoming-posts.tsx        # Scheduled posts preview (4 imports)
│       │   ├── 📁 modals/               # Modal dialog components
│       │   │   └── 🔴 ai-generator-modal.tsx    # AI content generation modal (8 imports)
│       │   └── 📁 ui/                   # shadcn/ui component library
│       │       ├── 🟢 accordion.tsx     # Collapsible content sections (2 imports)
│       │       ├── 🟢 alert-dialog.tsx  # Confirmation dialog component (3 imports)
│       │       ├── 🟢 alert.tsx         # Alert notification component (3 imports)
│       │       ├── 🟢 aspect-ratio.tsx  # Responsive aspect ratio container (1 import)
│       │       ├── 🟢 avatar.tsx        # User avatar display component (3 imports)
│       │       ├── 🟢 badge.tsx         # Status badge component (3 imports)
│       │       ├── 🟢 breadcrumb.tsx    # Navigation breadcrumb component (3 imports)
│       │       ├── 🟢 button.tsx        # Primary button component (3 imports)
│       │       ├── 🟢 calendar.tsx      # Date picker calendar component (3 imports)
│       │       ├── 🟢 card.tsx          # Content card container (2 imports)
│       │       ├── 🟢 carousel.tsx      # Image/content carousel component (3 imports)
│       │       ├── 🟢 chart.tsx         # Chart.js wrapper component (2 imports)
│       │       ├── 🟢 checkbox.tsx      # Form checkbox input (3 imports)
│       │       ├── 🟢 collapsible.tsx   # Collapsible content container (1 import)
│       │       ├── 🟢 command.tsx       # Command palette component (3 imports)
│       │       ├── 🟢 context-menu.tsx  # Right-click context menu (3 imports)
│       │       ├── 🟢 dialog.tsx        # Modal dialog base component (3 imports)
│       │       ├── 🟢 drawer.tsx        # Slide-out drawer component (2 imports)
│       │       ├── 🟡 dropdown-menu.tsx # Dropdown menu component (4 imports)
│       │       ├── 🟢 form.tsx          # Form wrapper components (3 imports)
│       │       ├── 🟢 hover-card.tsx    # Hover tooltip card (2 imports)
│       │       ├── 🟢 input-otp.tsx     # OTP input field component (3 imports)
│       │       ├── 🟢 input.tsx         # Text input field component (2 imports)
│       │       ├── 🟢 label.tsx         # Form label component (3 imports)
│       │       ├── 🟢 menubar.tsx       # Menu bar navigation (3 imports)
│       │       ├── 🟢 navigation-menu.tsx # Main navigation menu (3 imports)
│       │       ├── 🟢 pagination.tsx    # Pagination controls (3 imports)
│       │       ├── 🟢 popover.tsx       # Popover tooltip component (2 imports)
│       │       ├── 🟢 progress.tsx      # Progress bar component (2 imports)
│       │       ├── 🟢 radio-group.tsx   # Radio button group (3 imports)
│       │       ├── 🟢 resizable.tsx     # Resizable panel component (2 imports)
│       │       ├── 🟢 scroll-area.tsx   # Custom scrollbar component (2 imports)
│       │       ├── 🟢 select.tsx        # Dropdown select component (3 imports)
│       │       ├── 🟢 separator.tsx     # Visual divider component (2 imports)
│       │       ├── 🟢 sheet.tsx         # Side sheet/drawer component (3 imports)
│       │       ├── 🟢 sidebar.tsx       # Sidebar navigation component (3 imports)
│       │       ├── 🟢 skeleton.tsx      # Loading skeleton component (2 imports)
│       │       ├── 🟢 slider.tsx        # Range slider input (2 imports)
│       │       ├── 🟢 switch.tsx        # Toggle switch component (2 imports)
│       │       ├── 🟢 table.tsx         # Data table component (2 imports)
│       │       ├── 🟢 tabs.tsx          # Tab navigation component (2 imports)
│       │       ├── 🟢 textarea.tsx      # Multi-line text input (2 imports)
│       │       ├── 🟢 toast.tsx         # Toast notification component (3 imports)
│       │       ├── 🟢 toaster.tsx       # Toast container component (1 import)
│       │       ├── 🟢 toggle-group.tsx  # Toggle button group (3 imports)
│       │       ├── 🟢 toggle.tsx        # Toggle button component (3 imports)
│       │       └── 🟢 tooltip.tsx       # Tooltip component (2 imports)
│       ├── 📁 hooks/                    # Custom React hooks
│       │   ├── 🟢 use-mobile.tsx        # Mobile device detection hook (1 import)
│       │   ├── 🟢 use-toast.ts          # Toast notification management (2 imports)
│       │   └── 🟡 useAuth.ts            # Authentication state management (4 imports)
│       ├── 📁 lib/                      # Utility libraries and configurations
│       │   ├── 🟢 authUtils.ts          # Authentication utility functions (0 imports)
│       │   ├── 🟡 queryClient.ts        # TanStack Query configuration (1 import)
│       │   └── 🟢 utils.ts              # General utility functions (2 imports)
│       └── 📁 pages/                    # Application page components
│           ├── 🟡 accounts.tsx          # Social media accounts management (7 imports)
│           ├── 🟡 ai-assistant.tsx      # AI content generation interface (6 imports)
│           ├── 🟡 analytics.tsx         # Analytics dashboard page (7 imports)
│           ├── 🔴 compose.tsx           # Content composition interface (8 imports)
│           ├── 🔴 dashboard.tsx         # Main dashboard page (9 imports)
│           ├── 🔴 landing.tsx           # Landing/login page (11 imports)
│           ├── 🟢 not-found.tsx         # 404 error page (2 imports)
│           └── 🟡 schedule.tsx          # Post scheduling interface (7 imports)
├── 📁 server/                           # Backend Express.js application
│   ├── 🟡 db.ts                        # Database connection setup (4 imports)
│   ├── 🟡 index.ts                     # Express server entry point (4 imports)
│   ├── 🟡 replitAuth.ts                # Replit authentication integration (6 imports)
│   ├── 🔴 routes.ts                    # API route definitions (8 imports)
│   ├── 🟡 storage.ts                   # Database operations and queries (7 imports)
│   ├── 🟢 vite.ts                      # Vite development server integration (3 imports)
│   └── 📁 services/                    # External service integrations
│       ├── 🟢 ayrshare.ts              # Ayrshare API integration (0 imports)
│       └── 🟢 gemini.ts                # Google Gemini AI integration (1 import)
└── 📁 shared/                          # Shared code between client and server
    └── 🟡 schema.ts                    # Zod validation schemas (4 imports)
```

## File Complexity Statistics

- **Total Files**: 89
- **🟢 Low Complexity (0-3 imports)**: 65 files (73%)
- **🟡 Medium Complexity (4-7 imports)**: 19 files (21%)
- **🔴 High Complexity (8+ imports)**: 5 files (6%)

## Architecture Highlights

- **Monorepo Structure**: Client and server code organized in separate directories
- **Component-Driven**: Extensive use of shadcn/ui component library
- **Type Safety**: Full TypeScript implementation across frontend and backend
- **Modern Stack**: React 18, Express.js, Drizzle ORM, and TanStack Query
- **AI Integration**: Google Gemini for content generation
- **Social Media**: Ayrshare API for multi-platform publishing
