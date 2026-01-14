# GrifosAI Build Plan

Recommended build order and dependencies for implementing the GrifosAI dashboard.

---

## PHASE 1: FOUNDATION (Current Phase)

### ✅ Completed

- [x] Design system tokens extraction
- [x] Tailwind configuration
- [x] Component inventory documentation
- [x] Design patterns documentation
- [x] Build plan documentation

---

## PHASE 2: DESIGN SYSTEM IMPLEMENTATION

### Step 1: Design Tokens Setup

**Priority:** Critical  
**Complexity:** Low  
**Dependencies:** None

**Tasks:**

- [ ] Verify `design-system/tokens.ts` exports correctly
- [ ] Verify `tailwind.config.js` is properly configured
- [ ] Test Tailwind classes with design tokens
- [ ] Create utility functions for gradient backgrounds (if needed)

**Estimated Time:** 1-2 hours

---

## PHASE 3: ATOMIC COMPONENTS

### Step 2: Icons System

**Priority:** High  
**Complexity:** Low  
**Dependencies:** None

**Tasks:**

- [ ] Set up icon library (React Icons, Lucide, or custom SVGs)
- [ ] Create icon component wrapper
- [ ] Map all required icons:
  - Navigation icons (Home, Puzzle, Story, Image, Video, Text to Speech, History, Projects, Profile, Settings, Logout)
  - Quick action icons (Puzzle piece, open book, image, topic cloud, video player, audio wave)
  - Global icons (Search, Notification bell, Hamburger menu)
  - Status icons (Online/Offline dots)
  - Utility icons (Info/question mark)

**Estimated Time:** 2-3 hours

### Step 3: Buttons

**Priority:** High  
**Complexity:** Low-Medium  
**Dependencies:** Icons System, Design Tokens

**Build Order:**

1. **Primary Gradient Button**
   - Default, hover, active, disabled states
   - Regular and small sizes
   - With/without icons
2. **Secondary/Ghost Button**
   - Default, hover, active, disabled states
   - Regular and small sizes
3. **Chip Button**
   - Selected and unselected variants
   - Hover states
   - Multiple sizes if needed

**Estimated Time:** 4-6 hours

### Step 4: Form Inputs

**Priority:** High  
**Complexity:** Low-Medium  
**Dependencies:** Design Tokens

**Build Order:**

1. **Text Input**
   - Default, focused, error, disabled states
   - With/without icons
   - Placeholder support
2. **Textarea**
   - Default, focused, error, disabled states
   - Resizable options
3. **Search Input**
   - Search icon integration
   - Focus states

**Estimated Time:** 3-4 hours

### Step 5: Form Controls

**Priority:** Medium  
**Complexity:** Medium  
**Dependencies:** Design Tokens

**Build Order:**

1. **Dropdown/Select**
   - Default, open, disabled states
   - Option rendering
   - Keyboard navigation
2. **Radio Buttons**
   - Unselected, selected, disabled states
   - Group support
3. **Toggle Switch**
   - Off, on, disabled states
   - Smooth transitions
4. **Slider**
   - Track, handle, labels
   - Min/max value support
   - Active/dragging states
5. **Segmented Control**
   - Unselected, selected states
   - Multiple segments

**Estimated Time:** 6-8 hours

### Step 6: Display Components

**Priority:** Medium  
**Complexity:** Low  
**Dependencies:** Design Tokens

**Build Order:**

1. **Avatar**
   - Circular image
   - Fallback (initials or default icon)
   - Multiple sizes (small, medium, large)
2. **Progress Indicator (Linear)**
   - Track and fill
   - With/without label
   - Percentage display
3. **Status Dot**
   - Online (green) and offline (red) variants
   - Small size

**Estimated Time:** 2-3 hours

---

## PHASE 4: MOLECULE COMPONENTS

### Step 7: Form Molecules

**Priority:** High  
**Complexity:** Low  
**Dependencies:** Form Inputs, Form Controls

**Build Order:**

1. **Form Field**
   - Label + Input/Textarea/Dropdown wrapper
   - Error message support
   - Required/optional indicators
   - Consistent spacing
2. **Search Bar**
   - Search icon + text input
   - Focus states

**Estimated Time:** 2-3 hours

### Step 8: Card Components

**Priority:** High  
**Complexity:** Low-Medium  
**Dependencies:** Buttons, Icons, Design Tokens

**Build Order:**

1. **Basic Card**
   - Generic card with shadow, rounded corners
   - Padding variants
   - Hover states
2. **Quick Action Card**
   - Icon + Title + Description + Primary Button
   - Uses Basic Card
3. **Generation Summary Card**
   - Title + Key-Value list
   - Uses Basic Card

**Estimated Time:** 3-4 hours

### Step 9: Navigation Molecules

**Priority:** High  
**Complexity:** Low  
**Dependencies:** Icons, Design Tokens

**Build Order:**

1. **Navigation Item**
   - Icon + Text
   - Active, inactive, hover states
   - For sidebar navigation
2. **Tab Navigation**
   - Horizontal tabs
   - Active/inactive states
   - Hover states

**Estimated Time:** 2-3 hours

### Step 10: Profile & Status Molecules

**Priority:** Medium  
**Complexity:** Low  
**Dependencies:** Avatar, Status Dot, Design Tokens

**Build Order:**

1. **User Profile Snippet**
   - Avatar + Name + Plan/Status
   - Horizontal layout
   - Compact variant for top nav
2. **Provider Status Card**
   - Label + Status Dots + Text
   - Online/Offline variants
3. **Stat Card (with Progress Bar)**
   - Label + Progress Bar + Value
   - Uses Progress Indicator

**Estimated Time:** 2-3 hours

### Step 11: Specialized Molecules

**Priority:** Medium  
**Complexity:** Medium  
**Dependencies:** Form Controls, Design Tokens

**Build Order:**

1. **Image Style Preview**
   - Label + Image container
   - Placeholder/empty state
   - With image state
2. **Data Table (Basic)**
   - Table header + rows
   - Hover states
   - Responsive behavior

**Estimated Time:** 3-4 hours

---

## PHASE 5: ORGANISM COMPONENTS

### Step 12: Navigation Organisms

**Priority:** Critical  
**Complexity:** Medium  
**Dependencies:** Navigation Molecules, User Profile Snippet, Icons, Buttons

**Build Order:**

1. **Sidebar Navigation**
   - Logo
   - Navigation Items List
   - User Profile Snippet
   - Plan/Upgrade CTA
   - Active state management
   - Responsive: Collapse to hamburger on mobile
2. **Top Navigation Bar**
   - Menu Icon / Logo (mobile)
   - Search Bar
   - Notification Icon
   - User Profile Snippet / Login Button
   - Responsive behavior

**Estimated Time:** 6-8 hours

### Step 13: Dashboard Widgets

**Priority:** High  
**Complexity:** Medium  
**Dependencies:** Quick Action Card, Tab Navigation, Basic Card

**Build Order:**

1. **Quick Actions Grid**
   - Responsive grid layout
   - 3-column desktop, 1-column mobile
   - Uses Quick Action Cards
2. **Your Projects Section**
   - Tab Navigation
   - Project List/Cards
   - Empty states

**Estimated Time:** 4-5 hours

### Step 14: Form Organisms

**Priority:** High  
**Complexity:** Medium-High  
**Dependencies:** All Form Molecules, Form Controls, Generation Summary Card

**Build Order:**

1. **Create Puzzle Form**
   - Categories (chip buttons)
   - Themes (chip buttons)
   - Difficulty (chip buttons)
   - Prompts (text inputs, textarea)
   - Form validation
   - Submit handling
2. **Create Story Form**
   - Story Input Method (segmented control)
   - Title, Story (textarea)
   - Number of Scenes (slider)
   - Dropdowns (Duration, Resolution, Format)
   - Image Style (radio buttons)
   - Generate Video (toggle)
   - Generation Summary Card
   - Form validation
   - Submit handling
3. **Create Image Form**
   - Prompt (textarea)
   - Hint (text input)
   - Image Style (radio buttons)
   - Image Style Preview
   - Provider Status Card
   - Form validation
   - Submit handling
4. **Create Narration Form**
   - Text (textarea)
   - Audio Status (dropdown)
   - Audio Providers (dropdown)
   - Voice Descriptions (data table)
   - Generation Summary Card
   - Form validation
   - Submit handling

**Estimated Time:** 12-16 hours

### Step 15: Profile Organism

**Priority:** Medium  
**Complexity:** Medium  
**Dependencies:** Avatar, Buttons, Tab Navigation, Stat Card, Design Tokens

**Build Order:**

1. **User Profile Header**
   - Banner image
   - Avatar
   - Name
   - Plan
   - Upgrade Button
2. **Profile Content**
   - Tab Navigation (Overview, Settings)
   - Stat Cards with Progress
   - Profile information sections

**Estimated Time:** 4-5 hours

---

## PHASE 6: SCREENS/PAGES

### Step 16: Dashboard Screen

**Priority:** High  
**Complexity:** Medium  
**Dependencies:** Sidebar Navigation, Top Navigation Bar, Quick Actions Grid, Your Projects Section

**Components Needed:**

- Sidebar Navigation
- Top Navigation Bar
- Quick Actions Grid
- Your Projects Section (with tabs)
- Page layout wrapper

**Estimated Time:** 4-6 hours

### Step 17: Profile Screen

**Priority:** Medium  
**Complexity:** Medium  
**Dependencies:** Sidebar Navigation, Top Navigation Bar, User Profile Header, Profile Content

**Components Needed:**

- Sidebar Navigation
- Top Navigation Bar
- User Profile Header
- Profile Content (tabs, stat cards)
- Page layout wrapper

**Estimated Time:** 4-6 hours

### Step 18: Create Puzzle Screen

**Priority:** High  
**Complexity:** Low-Medium  
**Dependencies:** Sidebar Navigation, Top Navigation Bar, Create Puzzle Form

**Components Needed:**

- Sidebar Navigation
- Top Navigation Bar
- Create Puzzle Form
- Page layout wrapper

**Estimated Time:** 3-4 hours

### Step 19: Create Stunning Images Screen

**Priority:** High  
**Complexity:** Medium  
**Dependencies:** Sidebar Navigation, Top Navigation Bar, Create Image Form

**Components Needed:**

- Sidebar Navigation
- Top Navigation Bar
- Create Image Form (with Image Style Preview, Provider Status Card)
- Page layout wrapper

**Estimated Time:** 4-5 hours

### Step 20: Create Visual Story Screen

**Priority:** High  
**Complexity:** Medium-High  
**Dependencies:** Sidebar Navigation, Top Navigation Bar, Create Story Form

**Components Needed:**

- Sidebar Navigation
- Top Navigation Bar
- Create Story Form (complex form with multiple controls)
- Page layout wrapper

**Estimated Time:** 5-6 hours

### Step 21: Create Realistic Narrations Screen

**Priority:** High  
**Complexity:** Medium-High  
**Dependencies:** Sidebar Navigation, Top Navigation Bar, Create Narration Form

**Components Needed:**

- Sidebar Navigation
- Top Navigation Bar
- Create Narration Form (with data table)
- Page layout wrapper

**Estimated Time:** 5-6 hours

---

## PHASE 7: POLISH & OPTIMIZATION

### Step 22: Responsive Refinement

**Priority:** High  
**Complexity:** Medium  
**Dependencies:** All screens

**Tasks:**

- Test all screens on mobile devices
- Refine breakpoint transitions
- Optimize touch targets
- Test hamburger menu functionality
- Verify grid layouts adapt correctly

**Estimated Time:** 6-8 hours

### Step 23: Interaction States

**Priority:** Medium  
**Complexity:** Low-Medium  
**Dependencies:** All components

**Tasks:**

- Verify all hover states work correctly
- Test active/pressed states
- Ensure focus states are visible
- Add loading states where needed
- Test disabled states

**Estimated Time:** 4-6 hours

### Step 24: Accessibility

**Priority:** High  
**Complexity:** Medium  
**Dependencies:** All components

**Tasks:**

- Add ARIA labels to icons
- Ensure keyboard navigation works
- Test with screen readers
- Verify color contrast
- Add focus indicators
- Semantic HTML structure

**Estimated Time:** 6-8 hours

### Step 25: Performance Optimization

**Priority:** Medium  
**Complexity:** Medium  
**Dependencies:** All components

**Tasks:**

- Code splitting for routes
- Lazy loading for images
- Optimize bundle size
- Memoization where needed
- Performance testing

**Estimated Time:** 4-6 hours

---

## DEPENDENCY GRAPH

```
Design Tokens
    ↓
Icons System
    ↓
Buttons ← Form Inputs ← Form Controls
    ↓         ↓              ↓
    └─────────┴──────────────┘
              ↓
         Form Molecules
              ↓
    ┌─────────┴─────────┐
    ↓                   ↓
Card Components    Navigation Molecules
    ↓                   ↓
    └─────────┬─────────┘
              ↓
      Navigation Organisms
              ↓
         All Screens
```

---

## ESTIMATED TOTAL TIME

**Foundation (Phase 1):** ✅ Complete  
**Design System (Phase 2):** 1-2 hours  
**Atomic Components (Phase 3):** 17-24 hours  
**Molecule Components (Phase 4):** 12-17 hours  
**Organism Components (Phase 5):** 26-34 hours  
**Screens (Phase 6):** 21-27 hours  
**Polish & Optimization (Phase 7):** 20-28 hours

**Total Estimated Time:** 97-132 hours (~12-16 working days)

---

## PRIORITY ORDER FOR MVP

If building an MVP first, focus on:

1. **Critical Path:**

   - Design Tokens ✅
   - Icons System
   - Buttons
   - Form Inputs
   - Form Field Molecule
   - Sidebar Navigation
   - Top Navigation Bar
   - Dashboard Screen
   - Create Puzzle Screen (simplest form)

2. **Next Priority:**

   - Remaining form controls
   - Card components
   - Create Images Screen
   - Create Story Screen
   - Create Narrations Screen

3. **Nice to Have:**
   - Profile Screen
   - Advanced interactions
   - Performance optimizations

---

## NOTES

- **Component Reusability:** Build components to be reusable across screens
- **Consistency:** Always use design system tokens, never hardcode values
- **Testing:** Test each component in isolation before integrating
- **Documentation:** Document component props and usage as you build
- **Responsive First:** Build mobile-first, then enhance for desktop
- **Accessibility:** Build accessibility in from the start, don't add later
