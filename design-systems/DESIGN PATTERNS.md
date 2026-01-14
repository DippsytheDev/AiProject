# GrifosAI Design Patterns

Documentation of design patterns and layout structures observed across all screens.

---

## LAYOUT PATTERNS

### Desktop Layout Structure

#### Primary Layout: Sidebar + Main Content Area

```
┌─────────────┬─────────────────────────────────────┐
│             │  Top Navigation Bar                │
│  Sidebar    ├─────────────────────────────────────┤
│  Navigation │                                     │
│             │  Main Content Area                  │
│  - Logo     │  (White background)                │
│  - Nav      │                                     │
│  - Profile  │  - Page Title                      │
│  - Plan CTA │  - Content Sections                │
│             │  - Forms / Cards / Lists            │
│             │                                     │
└─────────────┴─────────────────────────────────────┘
```

**Characteristics:**

- **Sidebar:** Fixed-width left sidebar (white background, light right border)
  - Contains primary navigation links
  - User profile section at bottom
  - Plan status and upgrade CTA
  - Persistent across all screens
- **Main Content Area:**
  - Top navigation bar for global actions (search, notifications, profile/login)
  - White background for content
  - Responsive padding (typically `spacing-12` / 48px)
  - Scrollable content area

### Mobile Layout Structure

```
┌─────────────────────────────────────┐
│  Top Navigation Bar                 │
│  [☰] Logo  [🔍] [🔔] [👤]          │
├─────────────────────────────────────┤
│                                     │
│  Main Content Area                 │
│  (Stacked vertically)              │
│                                     │
│  - Page Title                      │
│  - Content Sections                │
│  - Forms / Cards / Lists           │
│                                     │
└─────────────────────────────────────┘
```

**Characteristics:**

- **Hamburger Menu:** Sidebar collapses into hamburger menu (☰) in top-left
- **Top Navigation:** Remains visible with search, notifications, profile
- **Content:** Stacks vertically, single-column layout
- **Touch-Friendly:** Larger touch targets, increased spacing

---

## GRID SYSTEMS

### Dashboard Quick Actions Grid

**Desktop:**

- 3-column grid layout
- Equal-width cards
- Consistent gap between cards (`spacing-6` / 24px)

**Mobile:**

- 1-column stack
- Full-width cards
- Vertical spacing between cards

### Form Layout Grid

**Desktop:**

- Primarily single-column (stacked vertically)
- Some sections may use 2-column layout for related fields (e.g., two dropdowns side-by-side)
- Consistent vertical spacing between form fields (`spacing-4` / 16px)

**Mobile:**

- Always single-column
- All form elements stack vertically
- Increased spacing for touch interaction

### Responsive Breakpoints

- **Mobile First:** Base styles for mobile (< 640px)
- **Tablet:** `md: 768px` - Sidebar appears, some 2-column layouts
- **Desktop:** `lg: 1024px` - Full sidebar layout, multi-column grids
- **Large Desktop:** `xl: 1280px` - Max content width constraints

---

## CARD/CONTAINER PATTERNS

### Elevated Card Pattern

**Visual Characteristics:**

- White background (`#FFFFFF`)
- Rounded corners (`rounded-lg` / 12px)
- Subtle shadow (`shadow-sm`)
- Padding: `spacing-6` (24px) or `spacing-4` (16px)

**Usage:**

- Quick Action Cards (Dashboard)
- Generation Summary Cards (Forms)
- Content sections within pages

**Example:**

```css
background: white;
border-radius: 12px;
box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
padding: 24px;
```

### Flat Container Pattern

**Visual Characteristics:**

- White or light background
- No explicit border or shadow
- Grouped through consistent padding and typography
- May blend into white content area

**Usage:**

- Form sections
- Content groupings within pages
- List containers

### Card Content Structure

**Common Patterns:**

1. **Icon + Title + Description + Action** (Quick Action Cards)
2. **Title + Key-Value Pairs** (Generation Summary Cards)
3. **Title + Content + Actions** (Generic content cards)

---

## FORM PATTERNS

### Form Field Layout

**Standard Pattern:**

```
Label (Optional)
┌─────────────────────────────┐
│ Input Field / Textarea      │
└─────────────────────────────┘
[Error Message] (if applicable)
```

**Characteristics:**

- **Label Placement:** Directly above input field
- **Optional Fields:** Clearly marked with "(Optional)" text
- **Placeholder Text:** Descriptive, guiding text
- **Error States:** Red border, error message below field
- **Spacing:** Consistent vertical spacing (`spacing-4` / 16px) between fields

### Form Section Grouping

**Pattern:**

- Related fields grouped visually
- Section headings for major groups
- Consistent spacing between sections (`spacing-6` / 24px or `spacing-8` / 32px)

### Form Actions

**Pattern:**

- Primary action button (gradient) at bottom of form
- Typically right-aligned or centered
- Consistent placement across all forms
- May include secondary actions (Cancel, Reset)

### Selection Patterns

**Chip Buttons (Multiple Selection):**

- Horizontal row of chip buttons
- Selected: Gradient background, white text
- Unselected: Light grey background, dark text, border

**Radio Buttons (Single Selection):**

- Vertical list of radio options
- Clear labels for each option
- Selected: Filled circle with primary color

**Dropdowns (Single Selection):**

- Standard dropdown/select component
- Clear label above
- Consistent styling with other inputs

---

## NAVIGATION STRUCTURE

### Primary Navigation (Sidebar)

**Structure:**

```
Logo
├── Home
├── Generate Puzzle
├── Create Story
├── Create Stunning Images
├── Create Video
├── Text to Speech
├── History
├── Projects
├── Profile
├── Settings
└── Logout

[User Profile Section]
[Plan Status]
[Upgrade CTA]
```

**Patterns:**

- **Active State:** Primary gradient background, white text
- **Inactive State:** Dark text, no background
- **Hover State:** Light background tint
- **Icon + Text:** Each item has icon and label

### Secondary Navigation (Tabs)

**Pattern:**

- Horizontal tab navigation
- Active tab: Underline or background highlight
- Inactive tabs: Standard text color
- Used for switching between related views (e.g., "Recent" / "Puzzles")

### Top Navigation Bar

**Structure:**

```
[Menu/Logo] [Search Bar] [🔔] [👤/Login]
```

**Patterns:**

- **Search:** Global search functionality
- **Notifications:** Bell icon (if applicable)
- **Profile/Login:** User profile snippet or login button
- **Mobile:** Hamburger menu replaces sidebar

---

## TYPOGRAPHY HIERARCHY

### Heading Structure

**Level 1 (Page Title):**

- Size: `text-2xl` (24px) or `text-3xl` (30px)
- Weight: `font-bold` (700)
- Color: `text-heading` (#000000)
- Usage: Main page titles (e.g., "Create Puzzle", "Welcome Back")

**Level 2 (Section Heading):**

- Size: `text-xl` (20px)
- Weight: `font-semibold` (600) or `font-bold` (700)
- Color: `text-heading` or `text-primary`
- Usage: Section titles (e.g., "Quick Actions", "Your Projects")

**Level 3 (Card Title):**

- Size: `text-lg` (18px)
- Weight: `font-semibold` (600)
- Color: `text-primary` (#333333)
- Usage: Card titles (e.g., "Generate Puzzle")

### Body Text

**Primary Text:**

- Size: `text-base` (16px)
- Weight: `font-normal` (400)
- Color: `text-primary` (#333333)
- Usage: Body text, labels, button text

**Secondary Text:**

- Size: `text-sm` (14px)
- Weight: `font-normal` (400)
- Color: `text-secondary` (#666666)
- Usage: Descriptions, less prominent text

**Muted Text:**

- Size: `text-sm` (14px) or `text-xs` (12px)
- Weight: `font-normal` (400)
- Color: `text-muted` (#999999)
- Usage: Placeholder text, subtle labels, status text

---

## COLOR USAGE PATTERNS

### Primary Gradient Usage

**Where Used:**

- Primary action buttons ("Get Started", "Generate", "Upgrade Plan")
- Active navigation items (sidebar)
- Selected chip buttons
- Progress indicators
- Toggle switches (on state)

**Pattern:** Consistent use for primary actions and active states

### Status Colors

**Success (Green):**

- Online status indicators
- Success messages/notifications

**Error (Red):**

- Offline status indicators
- Error states in forms
- Error messages

**Warning/Info:**

- Used for informational messages (if applicable)

### Neutral Colors

**Backgrounds:**

- White (`#FFFFFF`): Main content, cards
- Light grey (`#F5F5F5`): Input fields, inactive states
- Dark (`#1E1E1E`): Global page background (behind UI)

**Borders:**

- Light grey (`#E0E0E0`): Input borders, inactive chip borders, subtle separators

**Text:**

- Hierarchical text colors for visual hierarchy (heading → primary → secondary → muted)

---

## RESPONSIVE BEHAVIOR OBSERVATIONS

### Layout Transformations

**Sidebar:**

- **Desktop:** Fixed left sidebar, always visible
- **Mobile:** Collapsed into hamburger menu, hidden by default

**Content Area:**

- **Desktop:** Full width with sidebar
- **Mobile:** Full width, stacked content

### Grid Adaptations

**Quick Actions Grid:**

- **Desktop:** 3-column grid
- **Tablet:** 2-column grid (if applicable)
- **Mobile:** 1-column stack

**Form Layouts:**

- **Desktop:** May use 2-column for related fields
- **Mobile:** Always single-column, vertical stack

### Component Adaptations

**Navigation:**

- **Desktop:** Full sidebar with icons and text
- **Mobile:** Hamburger menu, collapsed sidebar

**Cards:**

- **Desktop:** Fixed width in grid
- **Mobile:** Full width, stacked

**Buttons:**

- **Desktop:** Standard sizes
- **Mobile:** May increase size for touch targets

### Information Density

**Desktop:**

- More information visible at once
- Multi-column layouts
- Sidebar always visible

**Mobile:**

- Reduced information density
- Single-column layouts
- More scrolling required
- Touch-friendly spacing

---

## SPACING CONSISTENCY

### Page-Level Spacing

- **Horizontal Padding:** `spacing-12` (48px) on desktop
- **Vertical Padding:** `spacing-12` (48px) or `spacing-8` (32px)
- **Mobile:** Reduced padding (`spacing-4` / 16px or `spacing-6` / 24px)

### Section Spacing

- **Between Major Sections:** `spacing-8` (32px) or `spacing-12` (48px)
- **Between Related Sections:** `spacing-6` (24px)
- **Between Form Fields:** `spacing-4` (16px)

### Component Internal Spacing

- **Card Padding:** `spacing-6` (24px) or `spacing-4` (16px)
- **Button Padding:** `spacing-3` (12px) horizontal, `spacing-2` (8px) vertical
- **Input Padding:** `spacing-3` (12px)

---

## INTERACTION PATTERNS

### Hover States

- **Buttons:** Slight background change or elevation increase
- **Cards:** Subtle shadow increase or background tint
- **Navigation Items:** Light background tint
- **Links:** Color change or underline

### Active States

- **Buttons:** Pressed appearance (slightly darker)
- **Navigation:** Primary gradient background, white text
- **Form Controls:** Focus ring or border color change

### Focus States

- **Form Inputs:** Border color change (likely to primary gradient)
- **Buttons:** Focus ring for keyboard navigation
- **Accessibility:** Clear focus indicators for keyboard users

### Loading States

- **Buttons:** Loading spinner or disabled state
- **Forms:** Disabled inputs during submission
- **Content:** Skeleton loaders or loading indicators (if applicable)

---

## ACCESSIBILITY CONSIDERATIONS

### Keyboard Navigation

- All interactive elements should be keyboard accessible
- Clear focus indicators
- Logical tab order

### Screen Readers

- Proper ARIA labels for icons
- Form labels associated with inputs
- Semantic HTML structure

### Color Contrast

- Text colors meet WCAG contrast requirements
- Status indicators use both color and text/labels
- Focus states are clearly visible

---

## DESIGN CONSISTENCY RULES

1. **Consistent Spacing:** Use design system spacing scale throughout
2. **Consistent Typography:** Follow typography hierarchy
3. **Consistent Colors:** Use semantic color tokens, not hardcoded values
4. **Consistent Borders:** Use standard border radius values
5. **Consistent Shadows:** Use defined box shadow tokens
6. **Consistent Interactions:** Same hover/active/focus patterns across similar components
7. **Responsive First:** Mobile-first approach, progressive enhancement for larger screens
