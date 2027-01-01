---
name: Dhiren Gilson Portfolio
description: One straight, moving edge divides the page into pure light and pure dark.
colors:
  light: "#fff"
  dark: "#000"
  ink: "#fff"
  ground: "#000"
typography:
  display:
    fontFamily: "Jost, Century Gothic, sans-serif"
    fontSize: "14.4vw"
    fontWeight: 300
    lineHeight: 0.86
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Jost, Century Gothic, sans-serif"
    fontSize: "clamp(3rem, 6.6vw, 9rem)"
    fontWeight: 300
    lineHeight: 1
    letterSpacing: "-0.035em"
  project-title:
    fontFamily: "Jost, Century Gothic, sans-serif"
    fontSize: "clamp(2.75rem, 5.6vw, 8rem)"
    fontWeight: 300
    lineHeight: 1
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Jost, Century Gothic, sans-serif"
    fontSize: "clamp(1.75rem, 2.8vw, 3.5rem)"
    fontWeight: 300
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Jost, Century Gothic, sans-serif"
    fontSize: "clamp(1.5rem, 2.1vw, 2.5rem)"
    fontWeight: 300
    lineHeight: 1.3
  body:
    fontFamily: "Jost, Century Gothic, sans-serif"
    fontSize: "clamp(1.125rem, 1.3vw, 1.5rem)"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Jost, Century Gothic, sans-serif"
    fontSize: "clamp(1.125rem, 1.3vw, 1.5rem)"
    fontWeight: 500
    letterSpacing: "0"
  terminal:
    fontFamily: "JetBrains Mono, ui-monospace, Consolas, monospace"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  none: "0"
spacing:
  gutter: "clamp(1.75rem, 4vw, 6rem)"
  section: "clamp(6rem, 13vw, 14rem)"
  nav-height: "5rem"
components:
  button-solid:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0.6rem 1.75rem"
    height: "3.25rem"
  button-solid-hover:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0.6rem 1.75rem"
    height: "3.25rem"
  button-line-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
  icon-button:
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    size: "2.75rem"
  tooltip:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    rounded: "{rounded.none}"
    padding: "0.5rem 0.9rem"
  project-sheet:
    backgroundColor: "{colors.dark}"
    textColor: "{colors.light}"
    rounded: "{rounded.none}"
    width: "60%"
  terminal-overlay:
    backgroundColor: "#000"
    textColor: "#fff"
    typography: "{typography.terminal}"
    rounded: "{rounded.none}"
---

# Design System: Dhiren Gilson Portfolio

## Overview

**Creative North Star: "The Edge of Light"**

One vertical line splits the screen: light on its left, dark on its right. It is light falling through a doorway in a modernist building. The line rests at a different width for each section and moves once between them, and type inverts exactly where the line crosses it. Everything else is kept plain so this one event stays legible.

The page is one continuous sheet, opened to different widths. There are two colours, one typeface, square corners and a lot of empty space. Large, light-weight type carries the drama; text and controls stay quiet and close to body size.

Motion belongs to the edge. It slides between sections, opens when a hero project is pointed at, and becomes the leading side of the project sheet and the terminal. New text is uncovered from left to right, as if by the same light.

**Key Characteristics:**
- One full-height vertical edge, light on the left and dark on the right.
- Pure white and pure black, with a swap control that exchanges them.
- Jost for everything; light weight at display sizes.
- Type that inverts mid-letter where the edge crosses it.
- Square, flat and unboxed; space and the edge do the grouping.
- Underlines, not colour, mark what is active or clickable.

## Colors

Two absolute values, used in two different ways depending on whether an element is blended.

### Primary
- **Light** (`light`): the ground left of the edge, the page canvas, the area behind the project sheet, and the open mobile menu. Use through `--light`.
- **Dark** (`dark`): the moving panel right of the edge, the project sheet, and frames around unblended images. Use through `--dark`.

The swap control in the navigation sets `data-theme="dark"` on the root, which exchanges the values of `--light` and `--dark`. The names describe the default state and the side of the edge, not a fixed colour. The choice is stored and applied before paint.

### Neutral
- **Ink** (`ink`): text, icons, borders and solid fills inside a blended container. Always the literal white.
- **Ground** (`ground`): text on a solid fill inside a blended container. Always the literal black.

Ink and ground are instructions to the blend, not visible colours. Ink renders black on light and white on dark; ground renders as whatever is behind it.

### Named Rules

**The Ink Rule.** Inside `.ink`, `#fff` means "the ink" and `#000` means "the ground". The container uses `mix-blend-mode: difference`, so never use `--light` or `--dark` inside it: those swap with the theme and would cancel the inversion.

**The Open Path Rule.** No ancestor of `.ink` may create a stacking context, because the blend then stops at that ancestor and never reaches the ground. Ancestors must have no transform, filter, opacity below 1, `will-change` for those properties, isolation, clip-path, containment, fixed or sticky position, or positioned `z-index`. An `.ink` element is itself a stacking context, so never nest one inside another. The single sanctioned exception is a container that carries its own ground and panel, as the navigation bar does.

**The Outside Rule.** Opaque surfaces that sit over the page (the sheet, the mobile menu, the skip link) are not blended and use `--light` and `--dark`. The terminal and certificate viewer are always literal white on black, whichever theme is active.

**The Two Values Rule.** Do not add grey, tint or accent colour to the interface. Hierarchy comes from size, weight, space and side. Scanned images are the only source of intermediate tones.

## Typography

**Display Font:** Jost (with Century Gothic, sans-serif)
**Body Font:** Jost (with Century Gothic, sans-serif)
**Label/Mono Font:** JetBrains Mono (with ui-monospace, Consolas), for the terminal only

**Character:** A geometric sans drawn thin and set very large, then used plainly at reading size. The long straight stems of the light weight echo the edge that cuts through them.

### Hierarchy
- **Display** (300, line-height 0.86): the name in the hero, on one line crossing the edge. Below 900px it breaks into two lines at 37vw. The closing contact title is the same gesture, at 22vw wide and 29vw small with line-height 0.95.
- **Headline** (300, line-height 1): section titles.
- **Project title** (300, line-height 1): the title of each project band; the sheet title is close to it at clamp(2.75rem, 5vw, 6rem).
- **Title** (300, line-height 1.15): experience roles and contact links. The skill and hero project lists use neighbouring fluid sizes with line-height 1.3.
- **Lead** (300, line-height 1.3): the opening paragraph of a section, held to 30-40ch.
- **Body** (400, line-height 1.5): running text, navigation and controls, held to about 60ch, or 34rem in project bands.
- **Label** (500, sentence case): small headings such as skill groups, status terms, sheet headings and project stacks. Same size as body; weight alone separates them.
- **Terminal** (400, line-height 1.6): terminal text and the MonoOS boot log. Typed commands are 700.

### Named Rules

**The One Face Rule.** Jost sets the whole site. JetBrains Mono appears only where the terminal does: the overlay, the boot log, and the key cap that opens it.

**The Light at Scale Rule.** Anything from lead size upward is weight 300. Weights 400 and 500 are for body size and below.

## Layout

The edge is the grid. At 900px and wider, a two-column bay sets its first column to the section's resting position (`--e`), so content sits wholly on one side and the gutter begins on either side of the line. Below 900px, sections are a single column and the edge becomes a strip near one side of the screen.

Resting positions are percentages of the width, declared per section with `edgeAt(wide, small)`:

| Section | Wide | Small |
| --- | --- | --- |
| Hero | 55.5 | 80 |
| About | 42 | 4 |
| Skills | 100 | 96 |
| Projects heading | 100 | 96 |
| Project, odd position | 60 | 4 |
| Project, even position | 40 | 96 |
| Experience | 32 | 4 |
| Certificates | 100 | 96 |
| Contact | 55.5 | 80 |

A position of 100 is a fully light section. Projects alternate sides and the title always takes the wider one. In Experience the edge is the timeline: dates in the light, roles in the dark. The footer aligns to 55.5% but does not declare a position. The social card (1200 x 630) uses the hero's 55.5%, or 666px, and draws the name once per side because it cannot blend.

The edge holds still while a section is being read. It makes one move when the next section's top rises past the middle of the screen, and moves back only when that top sinks below 68%, so small scrolls never disturb it. A section must stay current for 120ms first, so a jump through several sections causes one move. The move is a critically damped spring (response 0.7s). With reduced motion it jumps straight between resting positions.

**Hold.** At 900px and wider, the hero, About, Skills, every project and Experience stay still for 40% of a screen once their end is in view (`components/Hold.tsx`). The edge moves to the next section's position halfway through that pause, and then the next section scrolls in. The held element must carry `.ink` itself, because it is sticky and a sticky ancestor would stop the blend. Certificates contains unblended images, so it is not held. Phones and reduced motion scroll without holds.

Side padding is one fluid gutter everywhere, and sections have generous fluid block padding. Project bands are at least one full screen tall on wide screens. The navigation switches to a full-screen menu below 1100px.

### Named Rules

**The Declared Rest Rule.** Every new section declares both a wide and a small resting position with `edgeAt`, on an element in document order. Keep the small value near a screen side (4 or 96), or at 80 when large type is meant to cross the line.

**The Crossing Rule.** At rest, only display type, the navigation bar and the scrolling certificate rail may straddle the edge. Reading text and controls sit on one side.

## Elevation & Depth

There are no shadows, gradients or blurs. The page has two layers: a fixed ground holding the moving panel, and blended ink scrolling above it. The navigation bar carries its own synchronised slice of the ground so page text disappears beneath it without a border or shadow.

Overlays are more of the same material. They are opaque and flat, and arrive by sliding the edge across the page.

### Named Rules

**The Flat Rule.** Never add a shadow to separate surfaces. Use the opposite value, or let one surface cover the other completely.

## Shapes

Every corner is square, on buttons, tooltips, image frames, the sheet and the terminal. The dominant form is the full-height rectangle made by the edge.

Hairlines have specific jobs: a 1px button outline, a 1px frame around certificate scans, the key cap, and text underlines. They do not divide sections or list items. Icons are drawn as thin strokes (1.4 on a 24px grid) in the current ink; the disclosure mark uses 1.2.

## Components

### Buttons
Plain, square and decisive.
- **Shape:** square corners with a 1px ink border.
- **Solid:** ink fill with ground text. Used for the main contact action.
- **Line:** transparent with ink text. Used beside a solid button.
- **Hover:** solid and line exchange appearances over 0.25s.
- **Focus:** a 2px outline in the current text colour, offset 5px. This is the default for every control.
- **On the sheet:** the button must be re-coloured with `--light` and `--dark`, since the sheet is not blended.

### Icon buttons
Bare stroked icons in a square touch target. Hover draws a 1px outline around the target.

### Text controls and links
Filters, navigation and the hero project list are plain text. Hover and the active state reveal a 1px underline. Items that are always actionable, such as skills with linked projects and "View details", carry the underline at rest and thicken it to 3px on hover.

### Tooltip
Skills used in a project show a solid ink block above their list on hover and focus. It is anchored to the list, not the word, so it stays on screen.

### Navigation
A fixed bar with the name on the left and links and the swap control on the right. At 1100px and wider the links are blended and may be crossed by the edge. Below that, a "Menu" text button opens a full-screen light panel with links at 2.25rem, weight 300.

### Scroll progress
The page has no scrollbar. A 3px ink line along the top of the navigation bar fills from the left as the visitor scrolls, and inverts where the edge crosses it. Mouse-wheel scrolling is eased and capped at 1.3 screen heights per second, so the edge has time to travel. Touch, keyboard and links scroll natively, and reduced motion turns the easing off.

### Hero project list (signature)
Pointing with a mouse, or moving keyboard focus, to a project slides the edge to 2% (spring response 0.65s). The project title replaces the name, and its category, status and stack replace the pitch. Leaving restores the resting position. Touch opens the sheet directly.

### Project band
Not a card: a tall, unframed region split by the edge, with the title on the wide side and details at the bottom of the other. The whole band is the click target. Keyboard focus outlines the whole band inside its bounds.

### Experience list
Native disclosures, one open at a time. A plus becomes a minus as its vertical stroke collapses (0.4s), while the body unfolds (0.6s) where the browser supports it.

### Certificate rail
A horizontally scrolling, draggable row of 7:5 frames up to 34rem wide. Scans are shown in grayscale with a 1px dark frame that thickens to 3px on hover and focus. The images are not blended; their captions are.

**The Grayscale Scan Rule.** Certificate scans on the page always use `filter: grayscale(1)` so they join the black and white world. Full colour appears only in the viewer, where the document itself is the subject. Never place an image inside `.ink`; the blend would invert it.

### Overlays
All three are native modal dialogs, so the browser provides focus containment, and Escape closes them.
- **Project sheet:** the edge pulled over the page. At 900px and wider it is a dark panel on the right 60% of the screen, leaving a fully opaque light area over the page that also closes it. Below 900px it is a bottom sheet up to 92dvh with a drag handle. Both move on a spring (response 0.4s in, 0.35s out).
- **Terminal:** the edge travels all the way across from the right (0.6s) and fills the screen with black. A centred column up to 64 x 44rem holds white monospace text. It opens with the backtick key, the footer control or the MonoOS sheet.
- **Certificate viewer:** a full black screen with the scan contained at its full colour, and a caption and icon buttons beneath.

While an overlay is open, page scrolling is locked.

### Loading screen

The name appears in scrambled letters exactly where the hero shows it, on a plain light ground, and keeps scrambling while assets arrive. A label at the lower left names what is loading and a percentage sits at the lower right. Only when loading is done does the transition run: the letters settle from left to right while the edge moves in to the hero rest (1s), then the screen leaves in a left-to-right wipe (0.9s). Stand-in letters match the width of the letter they hide. Loading shows for at least 1s, and the transition starts after 6s at the latest. With reduced motion there is no scramble, minimum time or wipe. Without JavaScript it never shows.

### Reveal
Newly shown text is wiped in from the left (0.5s to 0.7s, `cubic-bezier(0.16, 1, 0.3, 1)`). It is used for content that replaces other content, not for sections entering on scroll. Reduced motion removes the wipe and spring movement.

## Do's and Don'ts

### Do:
- **Do** give each new section a wide and a small resting position with `edgeAt`.
- **Do** put page text and controls in `.ink`, using `#fff` for ink and `#000` for ground.
- **Do** check the full ancestor chain of `.ink` for stacking contexts after any change to position, transform, opacity or filter.
- **Do** use `--light` and `--dark` on opaque surfaces outside `.ink`, and check both states of the swap control.
- **Do** mark active and actionable text with an underline.
- **Do** keep certificate scans grayscale on the page and full colour in the viewer.
- **Do** keep touch targets at least 2.75rem high.

### Don't:
- **Don't** add grey, an accent colour, a gradient or a shadow to the interface.
- **Don't** use `--light` or `--dark` inside `.ink`.
- **Don't** animate opacity or transform on an ancestor of `.ink`; animate its descendants instead.
- **Don't** nest `.ink` inside `.ink`, or place images inside it.
- **Don't** round corners or put content in cards.
- **Don't** use rules to divide sections or list items; use space and the edge.
- **Don't** use JetBrains Mono outside the terminal's own material.
- **Don't** add a second moving device that competes with the edge.
