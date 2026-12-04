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
  rule-line: "#D3DEEA"
  pale-blue: "#EAF1FA"
  soft-blue: "#E8F0F9"
  text-blue: "#334C68"
  blue-secondary-text: "#435A73"
  blue-muted-text: "#5B6D81"
  blue-light-text: "#E6EEF9"
  blue-strong-text: "#173C69"
  open-slot: "#FFF8ED"
  open-slot-selected: "#FFF0D8"
  success-surface: "#EAF3E9"
  error-surface: "#FFF0EF"
  error-text: "#8C2118"
typography:
  display:
    fontFamily: "Sora, Arial, sans-serif"
    fontSize: "clamp(42px, 5.4vw, 65px)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.038em"
  headline:
    fontFamily: "Sora, Arial, sans-serif"
    fontSize: "clamp(32px, 4vw, 49px)"
    fontWeight: 650
    lineHeight: 1.1
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Sora, Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 650
    lineHeight: 1.25
  body:
    fontFamily: "Inter, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.65
  body-small:
    fontFamily: "Inter, Arial, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Inter, Arial, sans-serif"
    fontSize: "11px"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "0.045em"
  caption:
    fontFamily: "Inter, Arial, sans-serif"
    fontSize: "10px"
    fontWeight: 600
    lineHeight: 1.5
rounded:
  control: "5px"
  field: "2px"
spacing:
  tight: "8px"
  compact: "16px"
  section-space: "clamp(56px, 5.5vw, 72px)"
components:
  button-primary:
    backgroundColor: "{colors.action-orange}"
    textColor: "{colors.button-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 17px"
    height: "50px"
  button-outline:
    backgroundColor: "{colors.ice-surface}"
    textColor: "{colors.deep-blue}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "0 17px"
    height: "43px"
  text-field:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "0 10px"
    height: "43px"
  schedule-board:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink}"
    padding: "22px 23px 15px"
---

# Design System: ArenaSync

## Overview

**Creative North Star: "A semana da pelada"**

ArenaSync's visual language follows the organizer's week: the group message, the attendance list, the payment, and the court time. The landing page uses those familiar tasks as its structure. The interactive schedule is the main demonstration; the rest of the page stays direct and gives each part room to speak.

The brand remains rooted in ice white, sports blue, energetic orange, Sora, and Inter. Blue carries identity and narrative sections. Orange marks a useful action or an open time. Timetable entries and the ordered match flow carry the specific product story without dressing it as a finished service.

**Key Characteristics:**
- The weekly court schedule leads the first viewport.
- Sections follow the organizer's path from invitation to game.
- Pricing tiers share one comparison field instead of separate card shells.
- Product status is stated once where it matters; sample schedule data stays labeled.

## Colors

The Phase 1 guide fixes a 60–30–10 balance: ice white holds the page, sports blue carries identity, and orange highlights actions and open slots.

### Primary
- **Sports Blue**: Navigation, links, selected days, and the large section about the organizer's problem.
- **Deep Blue**: Headlines and the final contact section.

### Secondary
- **Energetic Orange**: Main CTA and open schedule slots; keep it scarce.

### Neutral
- **Ice Surface**: Main page background.
- **Paper White**: Schedule and lead form surfaces.
- **Ink**: Main text.
- **Muted Ink**: Supporting copy.
- **Rule Line**: Section, schedule, form, and comparison dividers.
- **Pale Blue / Soft Blue**: Selected and featured surfaces.
- **Status surfaces**: Open slots, form success, and form error use distinct pale fills.

**The Action Rarity Rule.** Orange marks an action or an open time; it does not become a general surface color.

## Typography

**Display Font:** Sora (with Arial, sans-serif fallback)  
**Body Font:** Inter (with Arial, sans-serif fallback)  
**Label Font:** Inter.

Sora gives the brand headlines a compact geometric voice. Inter handles navigation, data, supporting copy, and controls for familiar phone use.

### Hierarchy
- **Display** (700, `clamp(42px, 5.4vw, 65px)`, 1.04): Hero headline.
- **Headline** (650, `clamp(32px, 4vw, 49px)`, 1.1): Section headlines.
- **Title** (650, 18px, 1.25): Schedule, sequence, plan, and FAQ titles.
- **Body** (400, 14px, 1.65): Primary supporting copy; keep measures near 65ch.
- **Body small** (400, 12px, 1.7): Schedule details, tier descriptions, and FAQ answers.
- **Label** (700, 11px, 0.045em): One short narrative kicker, navigation, and utility labels.
- **Caption** (600, 10px, 1.5): Compact status and schedule notes.

**The Two-Face Rule.** Use Sora for hierarchy and Inter for reading, scanning, and controls.

## Layout

Use a centered 1200px content frame with 64px wide-screen gutters, reducing to 48px around tablet and 36px on phones. The hero pairs its direct headline and action with the interactive schedule above 900px; narrower screens stack the copy and schedule. The match flow becomes four ordered columns on desktop and a vertical sequence on phones. Pricing remains a three-column comparison, stacking as three rows on phones. Major sections share a responsive vertical spacing token from 56px on phones to 72px on wide screens. Content determines each section's total height; no fixed heights are used.

## Elevation & Depth

The schedule is the only lifted surface, separated from the ice field by a quiet offset shadow. The form and plans rely on tonal contrast and rules. Interaction states use color and borders rather than floating effects.

### Shadow Vocabulary
- **Schedule** (`0 18px 40px -34px rgba(16, 63, 137, .45)`): Lift the illustrative court schedule in the opening.

**The One-Lift Rule.** Use elevation only for the signature schedule preview.

## Shapes

The page favors square-leaning geometry. Buttons use a 5px radius, input fields use 2px, and larger content areas remain square. Fine blue-gray rules and the straight edges of a schedule sheet organize information.

## Components

### Buttons
- **Shape:** Compact corners (5px).
- **Primary:** Orange fill, dark text, 50px minimum height, and direct action label.
- **Hover / Focus:** Small lift on hover; clear orange keyboard outline.
- **Secondary:** Transparent surface with a blue rule and text.

### Cards / Containers
- **Schedule:** White, square-edged, thin blue-gray border; this is the only lifted surface.
- **Plans:** Three columns share one comparison field; the proposed Pro tier uses a pale-blue fill.
- **Lead form:** White on the deep-blue closing area; no additional shadow.

### Inputs / Fields
- **Style:** White fill, fine blue-gray stroke, square-leaning corners, labels outside fields.
- **Focus:** Visible orange outline with offset.
- **Error / Disabled:** Explicit red error state; submitting action says it is sending and becomes disabled.

### Navigation

Text links share the top row with the mark and a direct contact action. At phone width, links collapse while the brand and contact action remain.

### Court Schedule

The selectable week and open or occupied time rows are illustrative. A single example label applies to the board; selecting an open time never creates a reservation.

## Do's and Don'ts

### Do:
- Preserve the Phase 1 palette and Sora/Inter pairing.
- Use orange for actions and open schedule states.
- Keep the week-of-game sequence when explaining the planned flow.
- Keep keyboard focus, mobile layouts, and reduced-motion support.
- State clearly when features and schedule entries are examples or planned.

### Don't:
- Present planned capabilities, prices, results, or customer evidence as confirmed.
- Rebuild the page as a grid of repeated icon-and-copy cards.
- Add gradients, glass effects, or decorative textures unrelated to a court or schedule.
