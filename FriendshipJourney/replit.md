# Birthday Wishes Memory Journey

## Overview

A personalized birthday website that takes users through an interactive 12-stage memory journey. The site features a playful quiz-based entry mechanism and presents WhatsApp conversation screenshots paired with personal memories in a celebratory, party-themed interface. Built as a single-page application with React, this project emphasizes visual appeal with animations, decorations, and a warm, informal tone throughout.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript
- Single-page application (SPA) with client-side routing
- Component-based architecture using functional components and React hooks
- State management through React's built-in `useState` for local component state
- No global state management library (Redux/Zustand) - relies on prop drilling and local state

**Build System**: Vite
- Fast development server with Hot Module Replacement (HMR)
- TypeScript compilation and bundling
- Asset handling for images imported from `attached_assets` directory
- Custom alias configuration (`@` for client src, `@shared` for shared code, `@assets` for images)

**UI Components**: shadcn/ui + Radix UI
- Pre-built accessible component library (shadcn/ui "new-york" style)
- Radix UI primitives for complex interactive elements (dialogs, popovers, tooltips, etc.)
- Tailwind CSS for styling with custom theme configuration
- Component structure supports both light and dark modes (though design favors light mode party theme)

**Styling Approach**:
- Tailwind CSS utility-first framework
- Custom CSS variables for theming (HSL color system)
- Birthday party color palette: pinks, purples, golds, vibrant accent colors
- Custom Google Fonts integration (Pacifico, Dancing Script, Quicksand, Poppins)
- CSS animations for balloons, confetti, and interactive effects

### Application Flow

**Two-State Application**:
1. **Landing/Quiz State**: Entry screen with playful quiz question
   - Question: "Who is always wrong?"
   - Two options: "Nikhil" (wrong answer) or "Mrunmayaa" (correct answer)
   - Wrong answer triggers dramatic error modal with shake/glitch animations
   - Correct answer transitions to memory journey

2. **Memory Journey State**: Main interactive experience
   - 12 sequential stages, each containing a WhatsApp screenshot + memory text
   - Progress tracking with locked/unlocked stage visualization
   - Sequential navigation (can only progress after viewing current stage)
   - Home button to return to quiz landing page

**Key Components**:
- `App.tsx`: Root component managing application state transition
- `LandingPage.tsx`: Quiz interface with option buttons and error handling
- `MemoryJourney.tsx`: Container for 12-stage journey with progress tracking
- `StageCard.tsx`: Individual stage display (image + text + navigation)
- `FinalStage.tsx`: Special styling for final stage with extra celebrations
- `BirthdayDecorations.tsx`: Animated floating balloons and confetti overlay
- `ErrorPopup.tsx`: Modal for wrong quiz answer with dramatic animations

### Backend Architecture

**Server Framework**: Express.js
- Minimal server implementation (mostly boilerplate)
- Serves static built frontend files
- HTTP server with potential for future API endpoints
- Currently no active backend routes beyond static file serving

**Storage Layer**:
- In-memory storage implementation (`MemStorage` class)
- Interface-based design allows easy swap to database storage
- User CRUD operations defined (not actively used in current implementation)
- No authentication or session management in current version

**Database Setup** (Configured but not used):
- Drizzle ORM for type-safe database operations
- PostgreSQL dialect configuration via `@neondatabase/serverless`
- Schema defined in `shared/schema.ts` with basic user table
- Zod validation schemas for type safety
- Migration support via drizzle-kit (output to `./migrations`)

### Design System

**Color Palette**:
- Primary: Pink/rose tones (hsl 330° range) for birthday theme
- Secondary: Purple accents (hsl 280° range)
- Accent: Gold/yellow highlights (hsl 45° range)
- Background: Very light pink (330 50% 98%)
- Festive, high-contrast colors for celebratory feel

**Typography**:
- Headings: Decorative fonts (Pacifico, Dancing Script)
- Body text: Readable fonts (Quicksand, Poppins)
- Large text sizes (text-4xl to text-6xl for headings)
- Supports emojis and informal language

**Spacing & Layout**:
- Generous spacing (p-6, p-8, gap-6, gap-8)
- Centered layouts for key content
- Responsive design for mobile and desktop
- Full-screen sections with decorative overlays

**Animation Strategy**:
- CSS keyframe animations for balloons (floating upward)
- Confetti particles with randomized positioning and delays
- Shake and glitch effects for error states
- Glow and pulse effects for active/highlighted elements
- Smooth transitions between states

### Asset Management

**Images**: 
- WhatsApp conversation screenshots stored in `attached_assets` directory
- Imported as ES modules in components (img1, img2, etc.)
- Vite handles image optimization and bundling
- Direct imports ensure type safety and build-time validation

## External Dependencies

### UI & Styling
- **Tailwind CSS**: Utility-first CSS framework with custom theme
- **Radix UI**: Suite of accessible component primitives (@radix-ui/react-*)
- **shadcn/ui**: Pre-built component patterns built on Radix
- **class-variance-authority**: Type-safe variant styling
- **clsx + tailwind-merge**: Conditional className utilities

### State Management & Data Fetching
- **@tanstack/react-query**: Server state management (configured but minimal usage)
- **React Hook Form** + **@hookform/resolvers**: Form validation support
- **Zod**: Runtime type validation and schema definition
- **drizzle-zod**: Integration between Drizzle ORM and Zod schemas

### Database & ORM
- **Drizzle ORM**: Type-safe SQL query builder
- **@neondatabase/serverless**: Serverless Postgres driver for Neon
- **PostgreSQL**: Database engine (configured via DATABASE_URL environment variable)

### Build Tools & Development
- **Vite**: Build tool and dev server
- **TypeScript**: Type safety across frontend and backend
- **tsx**: TypeScript execution for Node.js scripts
- **esbuild**: Fast JavaScript bundler for production builds
- **PostCSS + Autoprefixer**: CSS processing

### Server-Side
- **Express**: Web server framework
- **connect-pg-simple**: PostgreSQL session store (available but not configured)
- **express-session**: Session middleware (available but not configured)

### Fonts
- **Google Fonts**: Pacifico, Dancing Script, Quicksand, Poppins loaded via HTML link tag

### Development Utilities
- **@replit/vite-plugin-***: Replit-specific development tools (error overlay, cartographer, dev banner)
- **date-fns**: Date manipulation utilities (installed but not actively used)

### Notable Absences
- No authentication system currently active (passport/JWT dependencies present but unused)
- No real-time features (WebSocket support available via ws but not implemented)
- No email functionality (nodemailer installed but not used)
- No payment processing (Stripe dependency present but not integrated)
- No AI features (OpenAI/Google Generative AI dependencies present but not used)