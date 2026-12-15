# Accessibility audit (issue #17, December 2026)

Scope: the headless editor API surface as consumed through the `medium`
preset (`BubbleToolbar`, `FloatingBlockInserter`, `SlashCommandMenu`,
`BlockMenuList`), the shared shadcn `Button` variants, and the editor
surface focus behaviour. Method: source audit against WCAG 2.2 AA target
size (2.5.8, 24px minimum), platform touch guidance (44px), jsdom
component tests, and a 390px viewport check of the example app.

## Fixed in this change

### A11Y-01 — Bubble toolbar touch targets below minimum (WCAG 2.5.8)

- Toggle buttons measured 28px (6px padding + 16px icon); link-mode
  action buttons measured 22px (4px padding + 14px icon), below even the
  WCAG AA 24px minimum.
- Fix: all bubble toolbar buttons (7 toggles + Apply/Remove/Cancel in
  link mode) are now `h-11 w-11` (44px) flex targets, and the link input
  is 44px tall. Covered by `bubble-toolbar.test.tsx`.

### A11Y-02 — Bubble toolbar could render off-screen on narrow viewports

- Positioning clamped only `left >= 16px` with a `-50%` self-translate,
  so a selection near either edge (or near the top) pushed the toolbar
  (or its flip target) outside the viewport.
- Fix: horizontal clamp uses the measured toolbar width (340px fallback
  before first paint) against `window.innerWidth`; near the top edge the
  toolbar flips below the selection; the container is capped at
  `max-w-[calc(100vw-2rem)]` with hidden-scrollbar horizontal scrolling
  as a final guard. Covered by the same test file (390px clamp and
  top-flip cases).

## Documented, not fixed here

### A11Y-03 — Floating block inserter button is 24px

`FloatingBlockInserter` renders its `+` button at `h-6 w-6` (24px),
which meets the WCAG 2.5.8 AA minimum but is below 44px platform
guidance. It is a deliberately small gutter affordance in the Medium
style; enlarging it changes the visual rhythm for every consumer, so it
needs a design decision rather than a drive-by fix.

### A11Y-04 — Editor surface has no visible focus indicator

The medium preset removes outlines on `.ProseMirror` and on
`.ProseMirror-focused`. Keyboard users get a caret, but no container
focus ring distinguishes the focused editor. A `focus-within` ring on
the surface wrapper is the likely follow-up; it changes preset chrome
for all consumers and should be reviewed as its own change.

### A11Y-05 — Shared Button icon variant is 36px

The shadcn `icon` variant is `h-9 w-9` (36px): above the WCAG AA 24px
minimum, below 44px guidance. It is a shared primitive, so changing it
affects every consumer surface at once; deferred deliberately.

## Already conforming (verified during the audit)

- Bubble toolbar: `role="toolbar"` with an accessible name; every
  toggle carries `aria-label` and `aria-pressed`; link form controls
  are labelled; Escape dismisses and Mod+K opens link editing.
- Slash command menu: `role="dialog"`/`listbox` semantics, arrow-key
  navigation, Enter to run, Escape to dismiss (existing tests).
- Block menu list items are full-width rows (~48px tall) with
  `role="option"` and `aria-selected`.
- Floating inserter exposes `aria-haspopup`/`aria-expanded`; its menu
  is a labelled dialog.

## Verification at 390px (worked example, December 2026)

Measured in the example app at a 390x844 viewport with a real Chromium
selection (select-all in the editor):

- All seven bubble toggle buttons measure exactly 44x44px.
- The toolbar renders 358px wide at x=9..367, inside the viewport with
  its 8px margin respected on both sides.
- The page reports `scrollWidth == clientWidth == 390`: no horizontal
  page overflow introduced by the enlarged targets.
- The near-top flip and right-edge clamp are covered deterministically
  in `bubble-toolbar.test.tsx` (jsdom `innerWidth` 390, selection at the
  right edge and at the top edge).
