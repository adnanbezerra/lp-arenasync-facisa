---
name: ArenaSync
description: "O seu jogo organizado, a sua quadra lotada"
colors:
  sports-blue: "#165DCC"
  deep-blue: "#103F89"
  action-orange: "#FF8A00"
  button-ink: "#192A3D"
  ice-surface: "#F4F7FA"
  paper-white: "#FFFFFF"
  ink: "#10233E"
  muted-ink: "#50647E"
  rule-line: "#D9E2ED"
  pale-blue: "#EAF1FA"
typography:
  display:
    fontFamily: "Sora, Arial, sans-serif"
    fontSize: "clamp(42px, 5vw, 66px)"
    fontWeight: 700
    lineHeight: 1.035
    letterSpacing: "-0.052em"
  body:
    fontFamily: "Inter, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Inter, Arial, sans-serif"
    fontSize: "11px"
    fontWeight: 800
    lineHeight: 1.4
    letterSpacing: "0.12em"
  button:
    fontFamily: "Inter, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 720
    lineHeight: 1.2
rounded:
  xs: "4px"
  control: "7px"
  panel: "9px"
  board: "15px"
  capsule: "999px"
spacing:
  tight: "8px"
  compact: "16px"
  control: "24px"
  section: "36px"
  generous: "64px"
components:
  button-primary:
    backgroundColor: "{colors.action-orange}"
    textColor: "{colors.button-ink}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0 19px"
    height: "52px"
  button-outline:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.deep-blue}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0 19px"
    height: "52px"
  text-field:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xs}"
    padding: "0 11px"
    height: "45px"
  schedule-board:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.board}"
    padding: "22px 24px 16px"
  simulation-chip:
    backgroundColor: "{colors.pale-blue}"
    textColor: "{colors.deep-blue}"
    rounded: "{rounded.capsule}"
    padding: "4px 8px"
---

# Design System: ArenaSync

## Overview

**Creative North Star: "The Court-Side Control Board"**

The interface takes its order from the court schedule: availability, attendance, payments, and team balance are clear states in one working view. The visual system pairs practical operational detail with the energy of amateur sport, using the Phase 1 brand guide as its fixed identity.

The schedule board leads this landing page, while blue bands carry the larger story and orange calls attention to actions and open slots. Illustrative bookings stay labeled as simulations; the system does not present the marketing surface as a live booking product.

**Key Characteristics:**
- Ice-white field, institutional blue, and a scarce orange action color.
- Geometric Sora display type with legible Inter interface text.
- Timetable rows, explicit status labels, and direct calls to action.
- Clear treatment of proposed features and illustrative data.

## Colors

The Phase 1 guide fixes a 60-30-10 balance: a light field anchors the page, sports blue carries identity, and energetic orange is reserved for action.

### Primary
- **Sports Blue**: The institutional color for brand marks, headings, links, and prominent narrative sections.
- **Deep Blue**: Anchors strong headings and the closing contact surface.

### Secondary
- **Energetic Orange**: Keep this accent scarce. It identifies the main CTA, open timetable slots, and important selected states.

### Neutral
- **Ice Surface**: Main page field and breathing space.
- **Paper White**: Raised content surfaces such as the schedule board, form, and plan panels.
- **Ink**: Primary body text and interface text.
- **Button Ink**: Button label color paired with the orange action surface.
- **Muted Ink**: Supporting copy and quiet instructions.
- **Rule Line**: Separators and quiet structural borders.
- **Pale Blue**: Subtle selected or status surfaces behind blue text.

**The Action Rarity Rule.** Orange marks an action or an open slot; it does not become a second page background.

## Typography

**Display Font:** Sora (with Arial, sans-serif fallback)  
**Body Font:** Inter (with Arial, sans-serif fallback)  
**Label/Mono Font:** Inter; no separate mono face is used.

**Character:** Sora gives headlines a compact, geometric voice. Inter keeps navigation, forms, status, and supporting copy familiar on mobile screens.

### Hierarchy
- **Display** (700, `clamp(42px, 5vw, 66px)`, 1.035 line height): The hero headline; compact tracking keeps its short direct statement together.
- **Headline** (650, `clamp(34px, 4vw, 50px)`, 1.1 line height): Section headings. The FAQ and contact variants use slightly narrower maximum measures.
- **Title** (650–700, 18–27px, 1.1–1.35 line height): Feature, schedule, and plan headings.
- **Body** (400, 13–17px, 1.55–1.75 line height): Explanations, descriptions, and FAQ answers; keep measures readable and typically under 65ch.
- **Label** (700–800, 10–14px, up to 0.12em tracking): Navigation, status, and one section marker per area; uppercase tracking is reserved for short utility labels.

**The Two-Face Rule.** Use Sora for hierarchy and Inter for every task the visitor must scan, enter, or operate.

## Layout

Desktop content uses a centered container capped at 1200px. At wide screens the opening pairs a direct text column with the court timetable; at tablet widths it stacks the demo below the message, and at phone widths every section becomes one column. The timetable keeps its day selector and status legible; it does not turn into a live booking calendar.

Observed page breakpoints are 1500px, 1020px, 900px, 760px, and 380px, with the 900px range changing the hero to a single column. Main gutters step from 64px on wide screens to 48px, 36px, then 28px on narrow screens. Large sections use generous vertical pauses; connected feature steps tighten into a linear sequence on phones.

## Elevation & Depth

Depth stays restrained and mostly comes from flat color fields, clear borders, and spacing. A soft offset shadow lifts the schedule board and lead form above the ice field. The featured plan uses a lighter shadow for emphasis. Do not add decorative glow or shadow to every panel.

### Shadow Vocabulary
- **Schedule Board** (`0 20px 54px -38px rgba(22, 65, 121, .48), 0 2px 8px rgba(22, 65, 121, .05)`): Separates the opening product preview from the page field.
- **Lead Panel** (`0 18px 45px -32px rgba(0,0,0,.55)`): Lifts the final contact form against the deep-blue close.
- **Featured Plan** (`0 17px 32px -28px rgba(57,80,105,.7)`): Supports the Pro plan's border and slight vertical offset.

**The One-Lift Rule.** Elevation belongs to the schedule, contact form, and featured plan only; use borders and tonal surfaces elsewhere.

## Shapes

Controls use small, square-leaning corners; the schedule board is the one larger rounded surface. Badges may use a capsule silhouette because they carry short status labels. The page has no ornamental curves, glass panels, or decorative gradients.

## Components

### Buttons
- **Shape:** Compact corners (`7px`); CTA height is at least `52px` on desktop and `48px` on mobile.
- **Primary:** Orange fill with dark ink text, Inter semibold, and a right-aligned action cue.
- **Hover / Focus:** Hover lifts the button slightly. Keyboard focus uses a visible orange outline with offset.
- **Secondary:** White surface, deep-blue text, quiet blue border. Text links remain unboxed and underlined on focus.

### Chips
- **Style:** Small text with a light blue or pale status surface, dark-blue text, and minimal borders.
- **State:** The timetable's simulation marker explains illustrative data; selected day and open slot states use a stronger fill and clear text.

### Cards / Containers
- **Corner Style:** Plan panels use a modest radius; the schedule board uses the largest radius.
- **Background:** White against the ice page; pale-blue and orange-tinted surfaces distinguish simulated states.
- **Shadow Strategy:** Schedule and lead surfaces use restrained offset shadows. Other panels rely on border and spacing.
- **Border:** Thin cool-blue rules organize data; the featured Pro panel uses the action-color border.
- **Internal Padding:** Compact controls sit around `8–16px`; the schedule board uses `22–24px` at desktop and tighter padding on phones.

### Inputs / Fields
- **Style:** White fields with a fine cool-blue stroke and compact corners; labels remain outside the input.
- **Focus:** Use a strong visible outline and offset. Keep browser-native validation and required state.
- **Error / Disabled:** Errors use a pale red surface and dark red text; a submitting CTA is disabled and explicitly says it is sending.

### Navigation
- **Style:** Simple brand lockup and text links across the top; the CTA is a direct text action with an orange arrow.
- **Hover / Focus:** Links darken to the institutional blue; keyboard focus remains visible.
- **Mobile:** The full text navigation gives way to the brand and one direct CTA.

### Court Schedule Preview
The signature component is a selectable weekly schedule. Day buttons update the example slots in place; open and reserved states are named in text and color. Every data point is marked as a simulation, and selecting an open slot never claims to make a reservation.

## Do's and Don'ts

### Do:
- **Do** preserve the Phase 1 palette balance and Sora/Inter pairing.
- **Do** make schedule states explicit in text as well as color.
- **Do** keep primary actions connected to the relevant form or page section.
- **Do** retain keyboard focus and reduced-motion support.
- **Do** label example bookings and unverified product evidence.

### Don't:
- **Don't** introduce unapproved colors or replace the light, blue, and orange brand system.
- **Don't** style proposed ArenaSync capabilities as currently available product features.
- **Don't** present sample availability as a real reservation or customer result.
- **Don't** add gradients, glow, glass, or a separate typeface without an approved brand change.
