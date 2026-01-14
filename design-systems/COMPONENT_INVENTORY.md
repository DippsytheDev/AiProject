# GrifosAI Component Inventory

Complete catalog of all UI components identified across the 8 key screens in the Figma design.

---

## ATOMIC COMPONENTS

### Buttons

#### Primary Gradient Button

- **Variants:**
  - Default: Gradient background (`#54C2EC` → `#8D49F9`), white text
  - Hover: Slightly darker gradient or increased opacity
  - Active: Pressed state
  - Disabled: Reduced opacity, non-interactive
- **Sizes:**
  - Regular: Standard button size (e.g., "Get Started", "Generate")
  - Small: Compact size (e.g., "Add" button for exclude topic)
- **Usage:** Primary CTAs, form submissions, action triggers
- **Screens:** Dashboard, Create Puzzle, Create Story, Create Images, Create Narrations

#### Secondary/Ghost Button

- **Variants:**
  - Default: White/transparent background, primary gradient text/border
  - Hover: Light background tint
  - Active: Pressed state
- **Usage:** Secondary actions, "Login" button (top right)
- **Screens:** Top navigation, various forms

#### Chip Button

- **Variants:**
  - Selected: Gradient background, white text, no border
  - Unselected: Light grey background (`#F5F5F5`), dark text, light grey border
  - Hover: Slight background change
- **Usage:** Categories, image themes, difficulty levels, filters
- **Screens:** Create Puzzle, Create Images

---

### Inputs

#### Text Input

- **Variants:**
  - Default: White/light grey background, border, placeholder text
  - Focused: Border color change (likely to primary gradient)
  - Error: Red border, error message
  - Disabled: Greyed out, non-interactive
- **Usage:** Single-line text entry (e.g., "Story Title (Optional)", "Prompts Hint Optional", "Exclude Topic")
- **Screens:** All creation forms

#### Textarea

- **Variants:**
  - Default: Light grey background (`#F5F5F5`), border, multi-line
  - Focused: Border color change
  - Error: Red border, error message
- **Usage:** Multi-line text entry (e.g., "Custom Prompt Optional", "Your Story", "Your Topic / Prompt", "Your Text Here")
- **Screens:** Create Puzzle, Create Story, Create Images, Create Narrations

#### Search Input

- **Variants:**
  - Default: Search icon + text input field
  - Focused: Active search state
- **Usage:** Global search in top navigation bar
- **Screens:** Top navigation (all screens)

#### Dropdown/Select

- **Variants:**
  - Default: Dropdown with selected value
  - Open: Expanded dropdown with options
  - Disabled: Greyed out
- **Usage:** Single selection from options (e.g., "Duration per image Scene", "Video Resolution", "Video Output Format", "Audio Status", "Audio Providers")
- **Screens:** Create Story, Create Narrations

---

### Form Controls

#### Radio Buttons

- **Variants:**
  - Unselected: Empty circle, label
  - Selected: Filled circle with primary color, label
  - Disabled: Greyed out
- **Usage:** Single selection from options (e.g., "Image Style": Original, Fantasy, etc.)
- **Screens:** Create Images

#### Toggle Switch

- **Variants:**
  - Off: Grey background, left position
  - On: Primary gradient background, right position
  - Disabled: Greyed out
- **Usage:** Binary on/off settings (e.g., "Generate Video")
- **Screens:** Create Story

#### Slider

- **Variants:**
  - Default: Track with handle, min/max labels
  - Active: Dragging state
  - Disabled: Greyed out
- **Usage:** Numeric range selection (e.g., "Number of Scenes")
- **Screens:** Create Story

#### Segmented Control

- **Variants:**
  - Unselected: Light background, dark text
  - Selected: Primary gradient background, white text
- **Usage:** Switch between related options (e.g., "Story Input Method": Write Story / AI Generate)
- **Screens:** Create Story

#### Checkbox

- **Variants:**
  - Unchecked: Empty square, label
  - Checked: Filled square with checkmark, primary color
  - Disabled: Greyed out
- **Usage:** Multiple selections (if present in forms)
- **Screens:** Various forms (if applicable)

---

### Display Components

#### Avatar

- **Variants:**
  - Default: Circular image
  - Fallback: Initials or default icon
  - Sizes: Small (sidebar), Medium (top nav), Large (profile)
- **Usage:** User profile images
- **Screens:** Sidebar, Top navigation, Profile screen

#### Icons

- **Types:**
  - Navigation Icons: Home, Puzzle, Story, Image, Video, Text to Speech, History, Projects, Profile, Settings, Logout
  - Quick Action Icons: Puzzle piece, open book, image, topic cloud, video player, audio wave
  - Global Icons: Search, Notification bell, Hamburger menu (mobile)
  - Status Icons: Small colored circles (green/red for online/offline)
  - Utility Icons: Info/question mark
- **Sizes:** Small (16px), Medium (20px), Large (24px)
- **Usage:** Visual indicators, navigation, actions
- **Screens:** All screens

#### Progress Indicator (Linear)

- **Variants:**
  - Default: Track with progress fill (primary gradient)
  - With label: Progress bar with percentage/value label
- **Usage:** Show progress/completion (e.g., "Daily Usage Stats")
- **Screens:** Profile screen

#### Status Dot

- **Variants:**
  - Online: Green circle (`#4CAF50`)
  - Offline: Red circle (`#F44336`)
- **Usage:** Provider status indicators
- **Screens:** Create Images

#### Badge/Pill

- **Variants:**
  - Default: Colored background, text label
  - Status badges: Success (green), Error (red), Warning (orange), Info (blue)
- **Usage:** Status indicators, labels, tags
- **Screens:** Various (if applicable)

---

## MOLECULE COMPONENTS

### Search Bar

- **Composition:** Search Icon + Text Input
- **Variants:**
  - Default: Icon on left, input field
  - Focused: Active search state
- **Usage:** Global search functionality
- **Screens:** Top navigation (all screens)

### Form Field

- **Composition:** Label + Input/Textarea/Dropdown + (optional) Error Message
- **Variants:**
  - Default: Standard form field
  - Error: Red border, error message below
  - Required: Asterisk on label
  - Optional: "(Optional)" text on label
- **Usage:** Reusable form field wrapper
- **Screens:** All creation forms

### Quick Action Card

- **Composition:** Icon + Title + Description + Primary Button
- **Variants:**
  - Default: White card with shadow, rounded corners
  - Hover: Slight elevation increase
- **Usage:** Dashboard quick actions (Generate Puzzle, Create Story, etc.)
- **Screens:** Dashboard

### Generation Summary Card

- **Composition:** Title + Key-Value list (label-value pairs)
- **Variants:**
  - Default: White card with summary information
- **Usage:** Display generation settings/summary
- **Screens:** Create Story, Create Narrations

### Image Style Preview

- **Composition:** Label + Placeholder/Generated Image container
- **Variants:**
  - Default: Image container with border
  - With image: Display generated/preview image
- **Usage:** Show image style selection preview
- **Screens:** Create Images

### Provider Status Card

- **Composition:** Label + Status Dots + Text (Online/Offline)
- **Variants:**
  - Online: Green status dot + "Online" text
  - Offline: Red status dot + "Offline" text
- **Usage:** Display provider availability status
- **Screens:** Create Images

### User Profile Snippet

- **Composition:** Avatar + Name + Plan/Status
- **Variants:**
  - Default: Horizontal layout
  - Compact: Smaller version for top nav
- **Usage:** Display user information
- **Screens:** Sidebar, Top navigation

### Navigation Item

- **Composition:** Icon + Text
- **Variants:**
  - Default: Inactive state (dark text, no background)
  - Active: Primary gradient background, white text
  - Hover: Light background tint
- **Usage:** Sidebar navigation items
- **Screens:** Sidebar (all screens)

### Stat Card (with Progress Bar)

- **Composition:** Label + Progress Bar + Value
- **Variants:**
  - Default: Card with progress visualization
- **Usage:** Display statistics with progress (e.g., daily usage)
- **Screens:** Profile screen

### Tab Navigation

- **Composition:** Tab items (horizontal list)
- **Variants:**
  - Default: Inactive tab (dark text)
  - Active: Underline or background highlight
  - Hover: Light background
- **Usage:** Switch between related views (e.g., "Recent", "Puzzles" under "Your Projects"; "Overview", "Settings" under Profile)
- **Screens:** Dashboard, Profile

---

## ORGANISM COMPONENTS

### Sidebar Navigation

- **Composition:** Logo + Nav Items List + User Profile Snippet + Plan/Upgrade CTA
- **Variants:**
  - Desktop: Fixed left sidebar, full width
  - Mobile: Collapsed into hamburger menu
- **Features:**
  - Main navigation links
  - User profile section
  - Plan status and upgrade CTA
- **Screens:** All screens (desktop view)

### Top Navigation Bar

- **Composition:** Menu Icon / Logo + Search Bar + Notification Icon + User Profile Snippet / Login Button
- **Variants:**
  - Desktop: Full top bar with all elements
  - Mobile: Hamburger menu replaces sidebar, search and profile remain
- **Features:**
  - Global search
  - Notifications
  - User profile/login access
- **Screens:** All screens

### Data Table

- **Composition:** Table Header + Rows of Text/Data
- **Variants:**
  - Default: Standard table with headers and rows
  - Sortable: Clickable headers for sorting
  - Hover: Row highlight on hover
- **Usage:** Display structured data (e.g., "Voice Descriptions" table)
- **Screens:** Create Narrations (Text to Speech)

### Creation Forms (Complete Forms)

#### Create Puzzle Form

- **Sections:**
  - Categories (chip buttons)
  - Themes (chip buttons)
  - Difficulty (chip buttons)
  - Prompts (text inputs, textarea)
- **Screens:** Create Puzzle

#### Create Story Form

- **Sections:**
  - Story Input Method (segmented control)
  - Title (text input)
  - Story (textarea)
  - Number of Scenes (slider)
  - Duration per image Scene (dropdown)
  - Image Style (radio buttons)
  - Generate Video (toggle switch)
  - Video Resolution (dropdown)
  - Video Output Format (dropdown)
  - Generation Summary Card
- **Screens:** Create Visual Story

#### Create Image Form

- **Sections:**
  - Prompt (textarea)
  - Hint (text input)
  - Image Style (radio buttons)
  - Image Style Preview
  - Provider Status Card
- **Screens:** Create Stunning Images

#### Create Narration Form

- **Sections:**
  - Text (textarea)
  - Audio Status (dropdown)
  - Audio Providers (dropdown)
  - Voice Descriptions (data table)
  - Generation Summary Card
- **Screens:** Create Realistic Narrations (Text to Speech)

### Dashboard Widgets

#### Quick Actions Grid

- **Composition:** Grid of Quick Action Cards
- **Layout:**
  - Desktop: 3-column grid
  - Mobile: 1-column stack
- **Screens:** Dashboard

#### Your Projects Section

- **Composition:** Tab Navigation + Project List/Cards
- **Features:**
  - Tabs: "Recent", "Puzzles", etc.
  - Project cards/list items
- **Screens:** Dashboard

### User Profile Header

- **Composition:** Banner + Avatar + Name + Plan + Upgrade Button
- **Variants:**
  - Default: Full profile header with banner image
- **Screens:** Profile screen

### Modal/Dialog (if applicable)

- **Composition:** Overlay + Modal Container + Content + Actions
- **Variants:**
  - Default: Centered modal
  - Fullscreen: Full-screen modal (mobile)
- **Usage:** Confirmations, additional forms, detailed views
- **Screens:** Various (if modals are used)

---

## COMPONENT USAGE SUMMARY

### Most Used Components (across all screens):

1. **Buttons** (Primary Gradient, Secondary, Chip) - All screens
2. **Form Fields** - All creation forms
3. **Navigation Items** - Sidebar, Top nav
4. **Cards** - Dashboard, forms, profile
5. **Icons** - All screens

### Screen-Specific Components:

- **Dashboard:** Quick Action Cards, Tab Navigation, Project List
- **Profile:** Stat Cards with Progress, User Profile Header, Tab Navigation
- **Create Forms:** Various form controls (sliders, toggles, radio buttons, dropdowns)
- **Create Images:** Image Style Preview, Provider Status Card
- **Create Narrations:** Data Table

---

## NOTES

- All components should support responsive behavior (desktop → mobile)
- Hover, active, and disabled states should be implemented for interactive components
- Components should follow the design system tokens for consistent styling
- Accessibility considerations: keyboard navigation, ARIA labels, focus states
