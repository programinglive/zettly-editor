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

### A11Y-03 — Floating block inserter button was 24px

- `FloatingBlockInserter` rendered its `+` button at `h-6 w-6` (24px):
  above the WCAG 2.5.8 AA minimum, below 44px platform guidance.
- Fix: the button is now a 44px (`h-11 w-11`) transparent hit area, and
  the visual circle inside it stays exactly 24px (`h-6 w-6`,
  `data-zettly-inserter-visual`), so the Medium gutter rhythm is
  unchanged. Positioning shifts by the extra 10px per side so the
  visual circle sits where it did before, and the menu offsets
  (`left-11 top-2.5`) clear the widened hit area. Covered by
  `contextual-controls.test.tsx`. The same geometry is duplicated in
  the shipped stylesheet (`zettly-editor.css`) as a fallback for
  consumers whose Tailwind content does not scan this package's dist
  (observed in zettly production v1.11.17); covered by
  `accessibility-fallback-css.test.ts`.

### A11Y-04 — Editor surface had no visible focus indicator

- The medium preset removes outlines on `.ProseMirror` and on
  `.ProseMirror-focused`; keyboard users got a caret but no container
  indicator.
- Fix: the surface wrapper (`[data-zettly-editor-surface]`) now carries
  `focus-within:ring-2 focus-within:ring-indigo-500/70` (rounded-xl),
  so focus anywhere inside the editable content shows a perceivable
  ring while the ProseMirror outline itself stays suppressed. Covered
  by `presets.test.tsx`, with the identical ring duplicated in the
  shipped stylesheet as a scan-independent fallback (see A11Y-03).

### A11Y-05 — Shared Button icon variant was 36px

- The shadcn `icon` size was `h-9 w-9` (36px): above the WCAG AA 24px
  minimum, below 44px guidance. It was deferred because it looked like
  a shared primitive affecting every consumer surface at once.
- Usage audit before fixing: there are no `size="icon"` call sites in
  this package's sources or example, `Button` is not exported from the
  package index, and the published bundle contains no trace of the
  variant (tree-shaken). Consumers use their own app-level Button.
- Fix: `icon` is now `h-11 w-11` (44px), and the previous 36px
  geometry is preserved as the explicit `icon-sm` size for dense
  surfaces. Default and `sm` sizes are unchanged. Covered by
  `button.test.tsx`.

## Documented, not fixed here

Nothing outstanding from this audit: A11Y-01 through A11Y-05 are fixed.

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
