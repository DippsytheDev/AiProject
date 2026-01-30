ye# GrifosAI Project Rules

## Project Overview

GrifosAI is an AI-powered dashboard application for generating creative content including puzzles, stories, images, and narrations. The application provides a modern, responsive interface with authentication support, project management, and content creation workflows.

**Tech Stack:**
- React 18.2+ with TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- Atomic Design methodology for component architecture

## Architecture

### Component Structure

Components follow Atomic Design principles with three primary layers:

- **UI (`src/components/ui/`)**: Atomic components (Button, Input, Card, Avatar, Badge, etc.)
- **Molecules (`src/components/molecules/`)**: Composed components (QuickActionCard, TabNavigation)
- **Organisms (`src/components/organisms/`)**: Complex components (Sidebar, Navbar, NavItem)

Each layer exports components through index.ts files for clean imports.

### Design System

- **Design Tokens**: Defined in `design-systems/token.ts` (colors, typography, spacing, borders, shadows)
- **Tailwind Integration**: Tokens mapped to Tailwind config for utility-first styling
- **Color System**: Primary gradient (#54C2EC → #8D49F9), semantic text colors, status colors
- **Spacing**: 4px base unit scale (0, 1, 2, 3, 4, 6, 8, 12, 16, 20)
- **Typography**: Inter font family, hierarchical sizes (xs → 3xl), weights (normal, medium, semibold, bold)

### Layout Patterns

- **Desktop**: Fixed sidebar + top navbar + main content area
- **Mobile**: Hamburger menu replaces sidebar, single-column layout
- **Responsive**: Mobile-first approach with breakpoints (sm: 640px, md: 768px, lg: 1024px, xl: 1280px)

### Page Structure

- Pages live in `src/pages/` (e.g., Dashboard.tsx)
- App.tsx manages global state (authentication, user data)
- Pages receive props for state and handlers (isLoggedIn, user, onLogin, onNavigate)

## Development Rules

1. **Design Tokens**: Always use design system tokens from `design-systems/token.ts` or Tailwind classes; never hardcode colors/spacing
2. **Component Organization**: Follow Atomic Design - place components in appropriate layer (ui/molecules/organisms)
3. **TypeScript**: Strict mode enabled - all components must have proper type definitions exported
4. **Exports**: Use index.ts barrel exports for clean imports (e.g., `import { Button } from '@/components/ui'`)
5. **Responsive Design**: Mobile-first - build for mobile, enhance for desktop
6. **Accessibility**: Include ARIA labels, keyboard navigation, semantic HTML, focus states
7. **Component Props**: Document all props with JSDoc comments including default values
8. **Styling**: Prefer Tailwind utility classes; use design tokens via Tailwind config
9. **State Management**: Use React hooks (useState) for local state; props for component communication
10. **Code Quality**: Follow TypeScript strict mode rules, no unused variables/parameters

