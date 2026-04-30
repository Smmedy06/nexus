# UI/UX Design Specification — Nexus Contact Management System
**Design Direction:** Editorial Precision × Functional Luxury  
**Version:** 1.0  
**For:** Cursor AI-assisted implementation

---

## Design Philosophy

Nexus should feel like a **professional tool that respects the user's intelligence** — not a consumer app, not a generic SaaS dashboard. Think of it like a Notion × Linear cross: dense with information but never cluttered, dark-first but not "gamer", with typography doing most of the visual work. The reference image (Syncro) is a good inspiration — dark, card-based, labeled contacts — but Nexus goes further into editorial refinement.

**One sentence to describe the vibe:** *The design tool a senior developer would build for themselves, then decide to ship.*

---

## Typography System

### Font Pairing
```css
/* Display / Headings */
@import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&display=swap');

/* UI / Body / Labels */
@import url('https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600&display=swap');

/* Monospace / Badges / Codes */
@import url('https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&display=swap');
```

**Rationale:**
- `DM Serif Display` — gives the app an editorial, premium identity. Used for page titles, empty state headings, and welcome text. Italic variant adds personality.
- `Geist` — clean, modern, highly legible for dense UI content. Not Inter. Not Roboto. Slightly tighter spacing feels designed, not default.
- `Geist Mono` — for phone numbers, email addresses, IDs, tags — gives data a deliberate typographic treatment.

### Type Scale
```css
--text-xs:   11px;  /* Labels, meta info */
--text-sm:   13px;  /* Secondary content, captions */
--text-base: 15px;  /* Body, form inputs */
--text-md:   17px;  /* Subheadings, card titles */
--text-lg:   22px;  /* Section headings */
--text-xl:   28px;  /* Page titles */
--text-2xl:  40px;  /* Display / welcome */

--font-light:   300;
--font-regular: 400;
--font-medium:  500;
--font-semi:    600;
```

---

## Color System

### Philosophy
- **Dark-first.** The default theme is dark — not pitch black, but a warm-cool charcoal.
- **One accent color.** A single accent that's used sparingly and intentionally.
- **No gradients on backgrounds.** Gradients are reserved for the accent button only.
- **Layered depth** through subtle surface differences, not box-shadows everywhere.

### Palette
```css
:root {
  /* === Backgrounds (layered depth) === */
  --bg-base:       #0E0F11;   /* Deepest layer — app background */
  --bg-raised:     #141518;   /* Sidebar, panels */
  --bg-overlay:    #1A1B1F;   /* Cards, modals, list items */
  --bg-elevated:   #202228;   /* Hover states, active cards */
  --bg-subtle:     #26282E;   /* Input backgrounds, inactive items */

  /* === Text === */
  --text-primary:  #F0EEE8;   /* Headlines, important content — warm white */
  --text-secondary:#9A9BA3;   /* Supporting text, labels */
  --text-tertiary: #5C5E66;   /* Placeholders, disabled, meta */
  --text-inverse:  #0E0F11;   /* Text on accent backgrounds */

  /* === Borders === */
  --border-subtle: rgba(255,255,255,0.06);
  --border-default:rgba(255,255,255,0.10);
  --border-strong: rgba(255,255,255,0.18);

  /* === Accent — Copper/Amber === */
  /* Chosen deliberately: not blue (too generic), not purple (too trendy) */
  /* Copper reads as "refined professional tool" */
  --accent:        #C9834A;   /* Primary accent */
  --accent-bright: #E09660;   /* Hover / highlight */
  --accent-dim:    #8A5A32;   /* Pressed / active */
  --accent-subtle: rgba(201,131,74,0.12); /* Tinted backgrounds */
  --accent-border: rgba(201,131,74,0.25);

  /* === Semantic === */
  --success:       #4CAF82;
  --success-bg:    rgba(76,175,130,0.10);
  --warning:       #E8B84B;
  --warning-bg:    rgba(232,184,75,0.10);
  --error:         #E06060;
  --error-bg:      rgba(224,96,96,0.10);
  --info:          #5B9BD5;

  /* === Radius === */
  --radius-sm:  6px;
  --radius-md:  10px;
  --radius-lg:  14px;
  --radius-xl:  20px;
  --radius-full: 9999px;

  /* === Shadows === */
  --shadow-sm:  0 1px 3px rgba(0,0,0,0.4);
  --shadow-md:  0 4px 16px rgba(0,0,0,0.5);
  --shadow-lg:  0 12px 40px rgba(0,0,0,0.6);
  --shadow-modal: 0 20px 60px rgba(0,0,0,0.7), 0 0 0 1px var(--border-default);

  /* === Spacing === */
  --space-1: 4px;   --space-2: 8px;   --space-3: 12px;
  --space-4: 16px;  --space-5: 20px;  --space-6: 24px;
  --space-8: 32px;  --space-10: 40px; --space-12: 48px;

  /* === Transitions === */
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --ease-out:    cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in:     cubic-bezier(0.7, 0, 0.84, 0);
  --duration-fast:   120ms;
  --duration-normal: 220ms;
  --duration-slow:   350ms;
}
```

---

## Layout Architecture

### Global Shell
```
┌──────────────────────────────────────────────────────────────────┐
│  Sidebar (240px fixed)   │  Main Content Area (flex-1)           │
│  ──────────────────────  │  ──────────────────────────────────   │
│  Logo + App Name         │  [Page content]                       │
│                          │                                        │
│  ── Navigation ──────    │                                        │
│  > Contacts              │                                        │
│    Favorites             │                                        │
│    Tags                  │                                        │
│                          │                                        │
│  ── Bottom ──────────    │                                        │
│    User Avatar           │                                        │
│    Settings              │                                        │
└──────────────────────────┴────────────────────────────────────────┘
```

**Sidebar specs:**
- Background: `--bg-raised`
- Width: 240px, fixed, not collapsible in v1
- Left border: `1px solid var(--border-subtle)` — right side only
- Logo: `DM Serif Display` italic, 20px, `--accent` color
- Nav items: 36px height, `--radius-md`, hover = `--bg-elevated`
- Active item: `--accent-subtle` background + `--accent` text + 2px left border in `--accent`
- User section: pinned to bottom, avatar circle 28px

### Contact Management — Three-Panel Layout
```
┌────────────────────────────────────────────────────────────────┐
│ SIDEBAR │  CONTACT LIST (380px)  │  CONTACT DETAIL (flex-1)   │
│         │  ─────────────────── │  ─────────────────────────  │
│         │  Search bar           │  [Selected contact profile] │
│         │  Sort / Filter        │                              │
│         │  ─────────────────── │  OR                          │
│         │  Contact cards        │  [Empty select state]        │
│         │  (scrollable)         │                              │
│         │                       │                              │
│         │  [Pagination]         │                              │
└─────────┴───────────────────────┴──────────────────────────────┘
```

**List panel specs:**
- Background: `--bg-raised`  
- Right border: `1px solid var(--border-subtle)`
- Fixed 380px width
- Header: "Contacts" in `DM Serif Display` 22px + count badge
- Search bar: full width, `--bg-subtle` background, 36px height

---

## Component Specifications

### Contact Card (List Item)
```
┌─────────────────────────────────────────────┐
│  ●  John Smith              ★               │
│     Acme Corp, Engineer                      │
│     work@email.com                           │
└─────────────────────────────────────────────┘
```

```css
.contact-card {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: 12px 16px;
  border-radius: var(--radius-md);
  cursor: pointer;
  border: 1px solid transparent;
  transition: all var(--duration-fast) var(--ease-out);
}

.contact-card:hover {
  background: var(--bg-elevated);
  border-color: var(--border-subtle);
}

.contact-card.active {
  background: var(--accent-subtle);
  border-color: var(--accent-border);
}

.contact-avatar {
  width: 36px;
  height: 36px;
  border-radius: var(--radius-full);
  background: var(--bg-subtle);
  /* Initials generated from first+last name */
  font-family: 'Geist', sans-serif;
  font-size: 13px;
  font-weight: 500;
  color: var(--text-secondary);
  /* Each avatar gets a deterministic color from a palette of 8 muted tones */
}

.contact-name {
  font-family: 'Geist', sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: var(--text-primary);
  letter-spacing: -0.01em;
}

.contact-meta {
  font-family: 'Geist', sans-serif;
  font-size: 12px;
  color: var(--text-tertiary);
  margin-top: 1px;
}
```

**Avatar color palette (8 muted tones, deterministic by name hash):**
```js
const AVATAR_COLORS = [
  { bg: '#2A2F3E', text: '#8B9EC7' },  // steel blue
  { bg: '#2F2A3E', text: '#9B8BC7' },  // muted violet
  { bg: '#3E2A2A', text: '#C78B8B' },  // dusty rose
  { bg: '#2A3E2A', text: '#8BC78B' },  // sage
  { bg: '#3E362A', text: '#C7AF8B' },  // warm sand
  { bg: '#2A3E3A', text: '#8BC7BE' },  // teal
  { bg: '#3E3A2A', text: '#C7C08B' },  // olive
  { bg: '#2A363E', text: '#8BAFC7' },  // dusty sky
];
```

---

### Search Bar
```css
.search-bar {
  position: relative;
  width: 100%;
}

.search-input {
  width: 100%;
  height: 36px;
  padding: 0 12px 0 36px;
  background: var(--bg-subtle);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  font-family: 'Geist', sans-serif;
  font-size: 13px;
  color: var(--text-primary);
  outline: none;
  transition: border-color var(--duration-fast) var(--ease-out);
}

.search-input::placeholder { color: var(--text-tertiary); }

.search-input:focus {
  border-color: var(--accent-border);
  background: var(--bg-overlay);
}

/* Search icon — 16px, positioned left */
.search-icon {
  position: absolute;
  left: 10px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-tertiary);
  pointer-events: none;
}
```

---

### Primary Button (CTA)
```css
.btn-primary {
  height: 36px;
  padding: 0 16px;
  background: var(--accent);
  color: #1A1200; /* dark text on copper */
  font-family: 'Geist', sans-serif;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.01em;
  border: none;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--duration-fast) var(--ease-out);
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.btn-primary:hover {
  background: var(--accent-bright);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(201,131,74,0.35);
}

.btn-primary:active {
  background: var(--accent-dim);
  transform: translateY(0);
}
```

### Secondary Button
```css
.btn-secondary {
  height: 36px;
  padding: 0 14px;
  background: transparent;
  color: var(--text-secondary);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-md);
  font-family: 'Geist', sans-serif;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all var(--duration-fast) var(--ease-out);
}

.btn-secondary:hover {
  background: var(--bg-elevated);
  color: var(--text-primary);
  border-color: var(--border-strong);
}
```

### Danger Button
```css
.btn-danger {
  /* Same as primary but with --error color */
  background: var(--error);
  color: #fff;
}
.btn-danger:hover {
  background: #e87878;
  box-shadow: 0 4px 12px rgba(224,96,96,0.35);
}
```

---

### Modal (All Modals Share This Base)

```
Backdrop: rgba(0,0,0,0.7) with blur(4px)

Modal panel:
  background: var(--bg-overlay)
  border: 1px solid var(--border-default)
  border-radius: var(--radius-xl)
  box-shadow: var(--shadow-modal)
  max-width: 480px (create/edit), 400px (confirm/password)
  padding: 28px
```

**Modal animation (Framer Motion):**
```jsx
const modalVariants = {
  hidden:  { opacity: 0, scale: 0.96, y: 8 },
  visible: { opacity: 1, scale: 1,    y: 0,
             transition: { duration: 0.22, ease: [0.16, 1, 0.3, 1] } },
  exit:    { opacity: 0, scale: 0.97, y: 4,
             transition: { duration: 0.15, ease: [0.7, 0, 0.84, 0] } }
};

const backdropVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.18 } },
  exit:    { opacity: 0, transition: { duration: 0.15 } }
};
```

**Modal header:**
```
Title: DM Serif Display, 20px, --text-primary
Subtitle: Geist, 13px, --text-tertiary
Close button: 28px icon button, top-right, X icon
```

---

### Form Fields

```css
.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-label {
  font-family: 'Geist', sans-serif;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-tertiary);
}

.form-input {
  height: 38px;
  padding: 0 12px;
  background: var(--bg-subtle);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  font-family: 'Geist', sans-serif;
  font-size: 14px;
  color: var(--text-primary);
  outline: none;
  transition: border-color var(--duration-fast), background var(--duration-fast);
}

.form-input:hover  { border-color: var(--border-default); }
.form-input:focus  { 
  border-color: var(--accent); 
  background: var(--bg-overlay);
  box-shadow: 0 0 0 3px var(--accent-subtle);
}
.form-input.error  { border-color: var(--error); }

.form-error {
  font-size: 12px;
  color: var(--error);
  display: flex;
  align-items: center;
  gap: 4px;
}

/* Multi-value fields (email/phone groups) */
.field-group {
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.field-group-row {
  display: flex;
  align-items: center;
  gap: 0;
  border-bottom: 1px solid var(--border-subtle);
}

.field-group-row:last-child { border-bottom: none; }

.field-group-label {
  /* Small dropdown for label (Work/Personal/etc) */
  width: 90px;
  min-width: 90px;
  padding: 0 10px;
  font-size: 11px;
  font-family: 'Geist Mono', monospace;
  color: var(--accent);
  background: var(--bg-subtle);
  border-right: 1px solid var(--border-subtle);
  height: 38px;
  display: flex;
  align-items: center;
}

.field-group-input {
  /* Input within group row — no individual borders */
  flex: 1;
  border: none;
  background: transparent;
  padding: 0 12px;
  height: 38px;
}
```

---

### Tags / Badges

```css
.tag {
  display: inline-flex;
  align-items: center;
  height: 20px;
  padding: 0 8px;
  border-radius: var(--radius-full);
  font-family: 'Geist Mono', monospace;
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  border: 1px solid;
  cursor: default;
}

/* Semantic variants */
.tag-work     { background: rgba(91,155,213,0.12); color: #5B9BD5; border-color: rgba(91,155,213,0.25); }
.tag-personal { background: rgba(76,175,130,0.12); color: #4CAF82; border-color: rgba(76,175,130,0.25); }
.tag-custom   { background: var(--accent-subtle);  color: var(--accent); border-color: var(--accent-border); }
```

---

### Contact Detail Panel

The right-side detail panel when a contact is selected:

```
┌─────────────────────────────────────────────────┐
│                                        [★] [⋯] │
│     ╭──────╮                                    │
│     │  JS  │   John Smith                        │
│     ╰──────╯   Senior Engineer                   │
│                Acme Corporation                  │
│                                                  │
│  ─ Contact Info ─────────────────────────────── │
│  ☎  +1 530-957-6934          [WORK]             │
│  ✉  john@acme.com            [WORK]             │
│  ✉  john@gmail.com           [PERSONAL]         │
│                                                  │
│  ─ Address ──────────────────────────────────── │
│  ⌂  123 Main St, San Francisco, CA              │
│                                                  │
│  ─ Additional ───────────────────────────────── │
│  🎂  July 20, 1990                               │
│  📝  [Notes text]                                │
│                                                  │
│  [Edit Contact]              [Delete]            │
└─────────────────────────────────────────────────┘
```

**Specs:**
- Avatar: 64px, large initials, colored bg
- Name: `DM Serif Display` 26px
- Title/Company: `Geist` 14px, `--text-secondary`
- Section headers: 10px, uppercase, letterSpacing 0.08em, `--text-tertiary`, with 1px `--border-subtle` line
- Data rows: icon (16px, `--accent`) + label in `Geist Mono` 13px + type badge
- Bottom action row: `[Edit Contact]` primary btn + `[Delete]` danger text button

**Detail panel entrance animation:**
```jsx
// Slide in from right
initial:  { opacity: 0, x: 20 }
animate:  { opacity: 1, x: 0, transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] } }
```

---

### Empty States

For empty contact list or no search results:

```jsx
// No contacts yet
<EmptyState
  icon={<UserGroupIcon />}  // large, 48px, --text-tertiary
  title="No contacts yet"   // DM Serif Display italic, 22px
  description="Add your first contact to get started."  // Geist 14px --text-secondary
  action={<Button>Add Contact</Button>}
/>

// No search results  
<EmptyState
  title="No results for "{query}""
  description="Try a different name, email, or phone number."
/>
```

---

### Pagination Component
```
  ← Previous    Page 2 of 12    Next →

  [1] [2] [3] ... [11] [12]
```

```css
.pagination {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  justify-content: center;
  padding: var(--space-4) 0;
}

.page-btn {
  width: 32px;
  height: 32px;
  border-radius: var(--radius-sm);
  font-family: 'Geist Mono', monospace;
  font-size: 13px;
  background: transparent;
  border: 1px solid var(--border-subtle);
  color: var(--text-secondary);
  cursor: pointer;
  transition: all var(--duration-fast);
}

.page-btn:hover   { background: var(--bg-elevated); color: var(--text-primary); }
.page-btn.active  { background: var(--accent-subtle); border-color: var(--accent-border); color: var(--accent); }
```

---

## Screen-by-Screen Specifications

### Screen 1: Login / Register

**Layout:** Centered card on dark background with subtle noise texture

```css
.auth-background {
  min-height: 100vh;
  background: var(--bg-base);
  background-image: 
    radial-gradient(ellipse 80% 60% at 50% -10%, rgba(201,131,74,0.08) 0%, transparent 60%),
    url("data:image/svg+xml,..."); /* subtle noise SVG */
  display: grid;
  place-items: center;
}

.auth-card {
  width: 420px;
  background: var(--bg-overlay);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-xl);
  padding: 40px;
  box-shadow: var(--shadow-lg);
}
```

**Card content:**
- Logo + "Nexus" in `DM Serif Display` italic, 28px, `--accent`
- Tagline: "Your contacts. Organized." in `Geist` 13px `--text-tertiary`
- Tab switcher: Login | Register (pill tabs)
- Form fields per auth requirements
- Primary CTA button: full width
- Register/Login toggle link at bottom

**Tab switcher animation:**
```jsx
// Animated underline / sliding pill indicator
// The active tab pill slides with layout animation
```

**Form validation UX:**
- Inline errors appear below each field with subtle fade-in
- Input border turns `--error` on invalid
- Shake animation on submit with invalid form:
```css
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20%, 60% { transform: translateX(-4px); }
  40%, 80% { transform: translateX(4px); }
}
```

---

### Screen 2: Contact Management (Main App)

Three-panel layout as described in Layout Architecture.

**List panel header:**
```
Contacts  [117]          [+ New]
─────────────────────────────────
🔍 Search contacts...
[⇅ Sort] [⋮ Filter]
```

**Contact list interactions:**
- Click contact → detail panel updates with slide animation
- Hover contact → show quick action buttons (edit, delete icons, 20px)
- Long hover on avatar → tooltip with full name
- Keyboard: arrow keys navigate list, Enter opens detail, Delete key triggers delete confirm

**Detail panel — when nothing selected:**
```
[Large centered illustration/icon]
Select a contact to view details
```

---

### Screen 3: Create / Edit Contact Modal

**Width:** 520px (wider to fit multi-value fields)

**Section organization:**
```
Modal Title: "New Contact" or "Edit John Smith"

── Basic Info ─────────────────────────────────
[Title ▼]  [First Name *]  [Last Name]
[Company]  [Job Title]

── Phone Numbers ──────────────────────────────
[MOBILE ▼] [+1 (555) 000-0000]       [✕]
[+ Add phone]

── Email Addresses ────────────────────────────
[WORK ▼]   [work@email.com]           [✕]
[+ Add email]

── Address (collapsible) ──────────────────────
▷ Add address

── Additional Info (collapsible) ──────────────
▷ Birthday, Notes, Tags

──────────────────────────────────────────────
[Cancel]                        [Save Contact]
```

**Add phone/email row animation:**
```jsx
// New row slides down with height animation
// Framer Motion: layout="position" + AnimatePresence
```

---

### Screen 4: Delete Confirmation Modal

**Width:** 380px

```
⚠

Delete John Smith?

This action will permanently remove this contact.
This cannot be undone.

[Cancel]          [Delete Contact]
```

**Specs:**
- Warning icon: 40px, `--error` color, centered
- Title: `DM Serif Display` 20px
- Body: `Geist` 14px `--text-secondary`
- Button row: flex, space-between
- Entrance: scale from 0.95 + opacity 0 → 1

---

### Screen 5: User Profile

**Layout:** Centered content within main panel, max-width 600px

```
[Avatar 80px]  Full Name
               member@email.com
               Joined May 2026 · 42 contacts

─ Account ──────────────────────────────────────
  [Change Password]
  [Export Contacts]   (Phase 3)

─ Danger Zone ───────────────────────────────────
  [Delete Account]
```

---

### Screen 6: Change Password Modal

```
Change Password

Current Password     [____________]
New Password         [____________]
Confirm Password     [____________]

Password strength:  ████░░  Medium

[Cancel]                  [Update Password]
```

**Password strength indicator:**
```css
.strength-bar {
  height: 3px;
  border-radius: 2px;
  background: var(--bg-subtle);
  overflow: hidden;
}
.strength-fill {
  height: 100%;
  border-radius: 2px;
  transition: width 0.3s var(--ease-out), background 0.3s;
}
/* weak: --error, medium: --warning, strong: --success */
```

---

## Animation & Motion System

### Principles
1. **Purpose over decoration.** Every animation communicates something: state change, hierarchy, direction.
2. **Fast entrances, faster exits.** Things appear at 220ms, disappear at 150ms.
3. **Spring for organic feel.** UI elements that the user "throws" (modals, drawers) use spring easing.
4. **No simultaneous unrelated animations.** Don't animate 3 things at once.

### Page Transitions
```jsx
// Route change: content fades + slides up slightly
const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.28, ease: [0.16, 1, 0.3, 1] } },
  exit:    { opacity: 0, y: -8, transition: { duration: 0.18 } }
};
```

### List Item Stagger (initial load)
```jsx
// Contact cards stagger in with 30ms delay each (max 8 items)
const contactVariants = {
  hidden:  { opacity: 0, x: -8 },
  visible: (i) => ({
    opacity: 1, x: 0,
    transition: { delay: i * 0.03, duration: 0.2, ease: [0.16, 1, 0.3, 1] }
  })
};
```

### Skeleton Loading
```css
/* Use instead of spinners for list/content loading */
@keyframes shimmer {
  0%   { background-position: -400px 0; }
  100% { background-position: 400px 0; }
}

.skeleton {
  background: linear-gradient(
    90deg,
    var(--bg-subtle) 25%,
    var(--bg-elevated) 50%,
    var(--bg-subtle) 75%
  );
  background-size: 800px 100%;
  animation: shimmer 1.4s infinite ease-in-out;
  border-radius: var(--radius-sm);
}
```

### Favorite Toggle
```jsx
// Star icon: scale bounce on toggle
// Empty star → filled star with scale(1.3) → scale(1) + color change
// Duration: 300ms, spring easing
```

### Toast Notifications
```jsx
// Slides in from top-right
// Auto-dismiss at 3s
// Variants: success (green left border), error (red), info (blue)
// Max 3 visible at once, older ones compress upward
```

---

## Cursor Implementation Guidance

When implementing with Cursor, instruct it with:

```
Build a React + TypeScript + Vite application with the following specifications:

1. Use Framer Motion for all animations as specified in the motion system
2. Use Tailwind CSS with a custom config that maps to the CSS variables defined here —
   do NOT use default Tailwind colors, configure everything from the palette above
3. Use shadcn/ui as the component base but heavily customize it to match these specs —
   override all default colors, radii, and fonts
4. Fonts loaded via Google Fonts: DM Serif Display, Geist, Geist Mono
5. Use Lucide React for all icons (consistent 16px/20px sizes)
6. The app shell uses a fixed sidebar + flex main layout (no routing-level layout changes)
7. Modals use a portal to document.body with AnimatePresence from Framer Motion
8. All form validation with React Hook Form + Zod
9. Server state management with TanStack Query v5 (not Redux)
10. Global client state (auth, UI state) with Zustand

Key design rules to enforce:
- NEVER use default blue (#3B82F6) anywhere — all accents are copper (#C9834A)
- NEVER use white backgrounds — lowest surface is #0E0F11
- Font DM Serif Display is ONLY for headings and display text, never for body or UI
- All data (emails, phones, IDs) render in Geist Mono
- Contact avatar colors are deterministic from name hash — use the 8-color palette
- Border radius: buttons = 10px, inputs = 10px, modals = 20px, cards = 10px, pills = 9999px
- All interactive elements have a transition of 120ms ease-out minimum
```

---

## Component File Structure (Frontend)

```
src/
├── styles/
│   ├── globals.css      ← CSS variables, resets, base styles
│   └── fonts.css        ← Google Fonts imports
│
├── components/
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Modal.tsx
│   │   ├── Badge.tsx
│   │   ├── Avatar.tsx
│   │   ├── Skeleton.tsx
│   │   ├── EmptyState.tsx
│   │   └── Toast.tsx
│   │
│   ├── layout/
│   │   ├── AppShell.tsx      ← Sidebar + main content wrapper
│   │   └── Sidebar.tsx
│   │
│   ├── contacts/
│   │   ├── ContactList.tsx
│   │   ├── ContactCard.tsx
│   │   ├── ContactDetail.tsx
│   │   ├── ContactModal.tsx  ← Create + Edit (same component)
│   │   ├── DeleteModal.tsx
│   │   └── SearchBar.tsx
│   │
│   └── auth/
│       ├── LoginForm.tsx
│       └── RegisterForm.tsx
│
└── pages/
    ├── AuthPage.tsx
    ├── ContactsPage.tsx
    └── ProfilePage.tsx
```

---

## Tailwind Config (tailwind.config.ts)

```typescript
import type { Config } from 'tailwindcss'

export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"DM Serif Display"', 'serif'],
        sans:    ['Geist', 'sans-serif'],
        mono:    ['"Geist Mono"', 'monospace'],
      },
      colors: {
        bg: {
          base:     '#0E0F11',
          raised:   '#141518',
          overlay:  '#1A1B1F',
          elevated: '#202228',
          subtle:   '#26282E',
        },
        text: {
          primary:   '#F0EEE8',
          secondary: '#9A9BA3',
          tertiary:  '#5C5E66',
        },
        accent: {
          DEFAULT: '#C9834A',
          bright:  '#E09660',
          dim:     '#8A5A32',
          subtle:  'rgba(201,131,74,0.12)',
          border:  'rgba(201,131,74,0.25)',
        },
        border: {
          subtle:  'rgba(255,255,255,0.06)',
          default: 'rgba(255,255,255,0.10)',
          strong:  'rgba(255,255,255,0.18)',
        },
        status: {
          success: '#4CAF82',
          warning: '#E8B84B',
          error:   '#E06060',
          info:    '#5B9BD5',
        }
      },
      borderRadius: {
        sm:   '6px',
        md:   '10px',
        lg:   '14px',
        xl:   '20px',
        full: '9999px',
      },
      transitionTimingFunction: {
        spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'ease-out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      boxShadow: {
        sm:    '0 1px 3px rgba(0,0,0,0.4)',
        md:    '0 4px 16px rgba(0,0,0,0.5)',
        lg:    '0 12px 40px rgba(0,0,0,0.6)',
        modal: '0 20px 60px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.10)',
      },
    }
  },
  plugins: [],
} satisfies Config
```

---

*End of UI/UX Design Specification — Nexus Contact Management System*
