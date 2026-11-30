# Tab Design Spec

## Metadata
- **Component:** Tab
- **Category:** Navigation
- **Design System:** IDS
- **Figma (validated):** `https://www.figma.com/design/0bHk3XhrjFhowgFkz9yLr4/IDS-Design-Library?node-id=30681-9530&m=dev`
- **Figma file key:** `0bHk3XhrjFhowgFkz9yLr4`
- **Validated node id:** `30681:9530` (`text and annotation`)
- **Variant axes observed in Figma:** `style` (`primary` | `secondary`), `state` (`selected` | `unselected-default` | `unselected-hover` | `unselected-press` | `selected-focus` | `unselected-focus`), `transparent` (`true` | `false`), `addTab` (`true` | `false`), `overflow` (`true` | `false`)
- **Runtime scope:** Horizontal tabs with item-level content, optional add-tab, responsive overflow with `More` behavior, optional icon/badge indicators.
## Anatomy
Document component parts in deterministic order. Add one bullet per slot (root, label, icon, etc.).

## Layout & Measurements
- Root is container-driven: `width: 100%`, `box-sizing: border-box`.
- Tab row is horizontal and non-wrapping by default.
- Tab item height: `38px`.
- Tab item padding: `9px 24px` (default); `9px var(--padding-padding-20) 9px 24px` when a close control is present (`hasClose`).
- Internal content gap: `8px` between icon/label/badge.
- Content-to-close gap: `var(--spacing-space-20)` between the tab content and the close control.
- Bottom indicator thickness for selected tabs: `2px`.
- Primary selected indicator placement:
  - transparent host: top border.
  - white host: top border.
- Secondary selected indicator placement:
  - transparent host: bottom border.
  - white host: bottom border.
- Dividers/baseline use `1px` borders (`var(--border-width-border-1)` + `var(--color-border-gray-neutral-base)`).
- Primary tab side divider height: `24px` (unselected), `36px` with `2px` top padding for selected state (total `38px`).
- Primary tab right divider height: `24px` (unselected), `36px` with `2px` top padding for selected state (total `38px`).
- **Row baseline / selected bottom-border contract (mandatory for codegen):**
  - Unselected tab items, overflow trigger (idle), and add-tab control draw the accessible baseline via their own `border-bottom`.
  - Remaining width after the last tab/control continues the baseline with a flex filler on the tab list (e.g. `TabList::after`), not via the panel.
  - **Selected** tab item (and selected overflow trigger) must use `border-bottom: none` — never `border-bottom-color: transparent` alone, and never an overlapping panel `border-top` underlay.
  - This applies for **both** `surface` / host values (`elevated` / opaque host and `transparent`) and for **both** light and dark themes. Transparent selected fills must not reveal any baseline under the active tab.
  - **Forbidden:** `ActiveTabPanel` (or equivalent) `border-top` + negative `margin-top` used to fake a continuous baseline. That underlay shows through transparent selected tabs (especially dark + Primary + `surface=transparent`).
  - Primary selected: accessible bottom border removed; only the top `2px` brand indicator remains.
  - Secondary selected: accessible bottom border removed; the `2px` brand **bottom indicator** replaces it (not the accessible baseline token).
- Tab / overflow / add controls use `box-sizing: border-box` so the `38px` height includes the baseline border.
- Label width is content-driven; short labels (1-3 words) are preferred.
- Secondary tabs are left-aligned and may extend beyond viewport; overflow behavior manages hidden tabs.
- Focus ring geometry (.Tab-Element `State=Focus`):
  - The focused tab keeps its full `38px` height so its bottom `border-bottom` lines up with the row baseline; the double ring is offset **outside** the element (`0 0 0 …` spread, not inset).
  - The tab list wrap uses `var(--spacing-space-4, 4px)` vertical padding with matching `-4px` margins so the outward ring is not clipped while layout height stays `38px`.
  - Focus ring is a `box-shadow` double ring — `0 0 0 var(--scale-2) var(--color-background-surface-component)` inner separator + `0 0 0 var(--scale-4) var(--color-border-brand-base)` outer ring (IDS Button / accordion convention), `border-radius: var(--corner-radius-radius-2)`.
  - Focused background: `var(--color-background-brand-lighter-slate)`; text keeps the unselected/selected color.
## Tokens
- **Typography**
  - `Body 2` (`14/20`) for tab labels.
  - `Body 1` (`16/24`) for section headings/examples.
- **Tab shell**
  - `var(--color-background-surface-secondary)` (white host / tab background)
  - `var(--color-border-gray-neutral-base)` (default divider/baseline)
  - `var(--color-border-brand-base)` (focus ring)
  - `var(--color-border-brand-strong)` (selected indicator)
- **State backgrounds**
  - `var(--color-background-brand-lighter-slate)` (hover unselected)
  - `var(--color-background-brand-light-slate)` (press unselected)
- **Label text**
  - `var(--color-text-gray-neutral)` (unselected default/focus)
  - `var(--color-text-gray-neutral-strong)` (hover unselected)
  - `var(--color-text-brand-strong)` (selected)
- **Badges/alerts**
  - `var(--color-background-alerting-critical-base)` for alert badge background
  - `var(--color-text-gray-white)` for badge text
## States (Light Theme)
| Variant | State | Background | Border | Text/Icon |
|---|---|---|---|---|
| Primary | Selected | host-dependent (`transparent` or `var(--color-background-surface-secondary)`) | side divider `var(--color-border-gray-neutral-base)` + top indicator `2px var(--color-border-brand-strong)`; **no accessible bottom baseline** (`border-bottom: none`) | `var(--color-text-brand-strong)` |
| Primary | Unselected Default | host-dependent | baseline/divider `var(--color-border-gray-neutral-base)` | `var(--color-text-gray-neutral)` |
| Primary | Unselected Hover | `var(--color-background-brand-lighter-slate)` | baseline/divider `var(--color-border-gray-neutral-base)` | `var(--color-text-gray-neutral-strong)` |
| Primary | Unselected Press | `var(--color-background-brand-light-slate)` | baseline/divider `var(--color-border-gray-neutral-base)` | `var(--color-text-brand-strong)` |
| Primary | Focus-visible (selected/unselected) | `var(--color-background-brand-lighter-slate)` | double ring `0 0 0 var(--scale-2) var(--color-background-surface-component)` + `0 0 0 var(--scale-4) var(--color-border-brand-base)`, `radius-2`; selected keeps top `2px var(--color-border-brand-strong)` indicator | inherits selected/unselected text color |
| Secondary | Selected | host-dependent (`transparent` or `var(--color-background-surface-secondary)`) | bottom indicator `2px var(--color-border-brand-strong)`; **no accessible bottom baseline** (`border-bottom: none`) | `var(--color-text-brand-strong)` |
| Secondary | Unselected Default | host-dependent | baseline/divider `var(--color-border-gray-neutral-base)` | `var(--color-text-gray-neutral)` |
| Secondary | Unselected Hover | `var(--color-background-brand-lighter-slate)` | baseline/divider `var(--color-border-gray-neutral-base)` | `var(--color-text-gray-neutral-strong)` |
| Secondary | Unselected Press | `var(--color-background-brand-light-slate)` | baseline/divider `var(--color-border-gray-neutral-base)` | `var(--color-text-brand-strong)` |
| Secondary | Focus-visible (selected/unselected) | `var(--color-background-brand-lighter-slate)` | double ring `0 0 0 var(--scale-2) var(--color-background-surface-component)` + `0 0 0 var(--scale-4) var(--color-border-brand-base)`, `radius-2`; selected keeps bottom `2px var(--color-border-brand-strong)` indicator | inherits selected/unselected text color |
## States (Dark Theme)
Dark theme uses the same semantic tokens as **States (Light Theme)**. Resolved values for `[data-theme="dark"]` / `.ids-theme-dark` (and program overlays) live in theme CSS:
- `components/ids-theme.css`

Do **not** duplicate the light matrix. Selected-tab baseline rules are identical in dark mode: with Primary + `surface=transparent`, the accessible bottom line must not appear under the selected tab (no panel `border-top` bleed-through).
## Interactions
- Clicking a tab activates exactly one `Tab Item` and displays its `Tab Item Content`.
- Keyboard support:
  - `ArrowLeft` / `ArrowRight` moves focus among visible tab items.
  - `Home` / `End` jumps to first/last visible tab.
  - `Enter` / `Space` activates focused tab.
- Add-tab option:
  - When enabled, add action dynamically appends one tab item.
  - Newly added tab can render as placeholder (product-defined default label/content).
  - Added tab is appended to ordered tab list and participates in overflow calculation.
- Overflow (`More`) option:
  - When tabs cannot fit container width, trailing non-active tabs move into `More` dropdown.
  - Selecting a tab from the dropdown makes it active and swaps it with the tab immediately left of the `More` trigger; the displaced tab moves into the dropdown.
  - The `More` trigger label stays `More` — only the tab left of the trigger trades places with the selected menu option.
  - Overflow trigger remains last item in tab row.
  - The `More` menu is rendered with the shared IDS single-select dropdown menu (`DropdownMenu` from `lib/react/ids/dropdown-shared`): listbox semantics with `menuitemradio` options, Base UI anchored positioning, and the shared keyboard model (Enter/Space on the focused `More` trigger opens the menu and moves focus to the selected option — the first option when none is selected; single-select closes on pick, focus returns to trigger). `DropdownMenu` offers no trigger styling hook (its `Menu.Trigger` is `all: unset`), so the tab look is carried by the trigger's content box (`ids-tab-button` + variant class); a module CSS rule mirrors the focus-visible ring from the focused button onto that box.
- Secondary tabs:
  - Should be default variant.
  - Left-aligned.
  - Can be revealed via responsive overflow behavior (and optional drag/swipe patterns where host supports it).
- Data handling:
  - Tab switches must not auto-save data; explicit save action is required.
## Composition & API (runtime)
- **Hierarchy**
  - `Tab`
    - `Tab Item`
      - `Tab Item Content`

| Slot/Prop | Required | Behavior |
|---|---|---|
| `items` | Yes | Ordered tab items. Each item: `{ id, label, content, iconSlug?, badgeCount?, hasAlert?, closable?, disabled? }`. |
| `type` | No | `"secondary"` (default) or `"primary"` tab style. |
| `variant` | No | Backward-compatible alias of `type`; if both are provided, `type` wins. |
| `surface` | No | `"elevated"` (default; opaque `var(--color-background-surface-secondary)` fills) or `"transparent"` (idle/selected fills clear). Maps to Figma `transparent` axis / codegen `hostBackground`. |
| `activeItemId` | Yes (controlled) | Active tab id. |
| `defaultActiveItemId` | No | Initial tab id for uncontrolled mode. |
| `onActiveItemChange(id)` | Yes | Fired on click/keyboard/overflow selection. |
| `onTabSelect(payload)` | No | Emitted when user selects a tab. Payload: `{ id: string, label: string }` and must include selected tab name (`label`). |
| `allowAddTab` | No | Enables dynamic add-tab entry. |
| `onAddTab()` | No | Called when add-tab action is triggered. |
| `addTabLabel` | No | User-defined label text for add-tab action (default `"Add Tab"`). |
| `overflow` | No | Retained for API compatibility — overflow-to-`More` is always enabled; `false` is ignored. |
| `moreLabel` | No | Localized fallback label (default `"More"`). |
| `onOverflowSelection(id)` | No | Fired when item selected from overflow list. |
| `onItemsChange(items)` | No | Optional callback when runtime adds/removes/reorders tabs. |

Runtime rules:
- At least two tabs are recommended in usage.
- First tab should hold the most important content.
- Labels should be title case and ideally 1-3 words.
- Avoid truncating labels where possible; if truncation is unavoidable, use deterministic clipping behavior.
- Tabs are not page navigation and not progress indicators.
- For vertical organization, use accordion instead of tabs.
## Codegen Contract (Framework-Agnostic Blueprint)
### Deterministic structure
1. `TabRoot`
2. `TabList` (`role=tablist`)
3. `TabItem[]` (visible items)
4. optional `OverflowTrigger` (last item)
5. optional `OverflowMenu` (hidden items)
6. optional `AddTabTrigger`
7. `TabPanels`
8. `ActiveTabPanel`

### Variant matrix
- `type`: `primary | secondary` (`variant` accepted as compatibility alias)
- `surface` / `hostBackground`: `elevated` (opaque / Figma `transparent=false`) | `transparent` (Figma `transparent=true`). Treat `white` as legacy alias of `elevated`.
- `overflow`: always enabled at runtime (Figma `overflow=false` axis collapses to overflow-on; no consumer toggle)
- `addTab`: `true | false`
- item decorations: `none | icon | badge | icon+badge | alert`
- focus and pointer states per state table
- Valid combinations must include **Primary × transparent × selected** and **Primary × elevated × selected** in dark and light — both omit the accessible bottom baseline under the selected tab.

### Per-slot style contract
- `TabItem`: `38px` height (`box-sizing: border-box`), `9px 24px` padding (`padding-right: var(--padding-padding-20)` when a `TabClose` is shown), `8px` internal gap between icon/label/badge, `var(--spacing-space-20)` gap between the tab content and the `TabClose` control.
- `TabItem` unselected: `border-bottom` = `var(--border-width-border-1)` solid `var(--color-border-gray-neutral-base)`.
- `TabItem` selected: `border-bottom: none` (elevated **and** transparent). Do not rely on opaque fill to hide a baseline drawn elsewhere.
- `TabLabel`: Body 2 tokenized typography.
- `SelectedIndicator`: `2px`, placement depends on variant (`primary=top`, `secondary=bottom` in validated IDS examples).
- `FocusRing`: `box-shadow` double ring — `var(--scale-2)` `var(--color-background-surface-component)` inner band + `var(--scale-4)` `var(--color-border-brand-base)` outer ring, `radius-2`, tinted `var(--color-background-brand-lighter-slate)` background. Ring is drawn **outside** the full-`38px` element (list-wrap padding keeps it unclipped); the focused tab's bottom border stays aligned with the row baseline.
- `TabClose` (IDS tabs only): rendered as an IDS Icon Button (`variant="ghostNeutral"`, `size="small"`, `shape="ctrl-close-16"`). The control is `24px` × `24px` (`var(--sizing-size-24)`) — the icon button's small shell — with its small-size `ctrl-close-16` glyph tinted `var(--color-icon-gray-neutral-base)`; hover/press/focus states and the focus ring come from the icon button. Synapse tabs continue to use the previous `shape-x` 12px icon in a padded span.
- `OverflowTrigger`: same sizing and tab affordance as peer tab items; selected overflow trigger also uses `border-bottom: none`.
- `AddTabTrigger`: visual parity with tab row controls; keeps accessible baseline.
- `TabList` trailing filler: flex-grow pseudo/spacer with the same accessible `border-bottom` to continue the baseline past the last control.
- `ActiveTabPanel`: **no** `border-top` used as the row baseline; panel must not overlap the tab row with a negative-margin top border.

### Behavior contract
- Exactly one tab item is active.
- Active tab always has one visible panel.
- Selected tab must visually interrupt the row baseline (gap under selected / connect to panel) for every `surface` value; transparent selected must not show a continuous accessible line under the active tab.
- Selecting a tab must emit `onTabSelect({ id, label })` with selected tab name in `label`.
- Overflow algorithm keeps the visible slot count stable; an overflow selection swap is 1:1 so the `More` trigger and row width do not change.
- Selecting hidden item from overflow:
  1. activates selected hidden item,
  2. swaps it with the visible tab directly left of the `More` trigger,
  3. moves the displaced tab into the overflow menu,
  4. keeps the overflow trigger label as `More`,
  5. reports the new order via `onItemsChange` so controlled parents can persist it.
- Add-tab creates deterministic default item payload and appends to list.
- Add-tab label is runtime input (`addTabLabel`) and must not be hardcoded in component implementations.

### Accessibility contract
- `TabList` uses `role="tablist"`.
- Each `TabItem` uses `role="tab"`, `aria-selected`, `aria-controls`, stable `id`.
- Each panel uses `role="tabpanel"` and `aria-labelledby`.
- Overflow trigger uses button semantics and `aria-expanded`.
- Overflow menu uses consistent menu/listbox semantics per framework primitive.
- Focus order includes visible tabs, overflow trigger, overflow menu items, add-tab trigger.

### Asset resolution + bundling contract
- Optional `iconSlug` resolves to `/assets/icons/<iconSlug>.svg`.
- Alert indicators can be rendered as:
  - appended alert icon slug from `/assets/icons/<slug>.svg`, and/or
  - badge count tokenized with alert colors.
- Unknown icon slug fallback: hide icon slot and keep text label/badge.

### Fallback/error rules
- Unknown `type` (or `variant`) falls back to `secondary`.
- Missing `activeItemId` falls back to first non-disabled item.
- Invalid `activeItemId` falls back to first non-disabled item.
- Empty `items` input must produce deterministic placeholder tab item and placeholder content.
- Overflow is always enabled; rows that cannot fit are managed by the `More` overflow mechanism (no disabled-overflow scroll path).

### Validation checklist
- [ ] Primary and secondary variants follow state table and indicator placement.
- [ ] `Tab -> Tab Item -> Tab Item Content` hierarchy is preserved.
- [ ] Overflow selection swaps the chosen menu tab with the tab left of `More`, moves the displaced tab into the menu, and keeps the trigger label as `More`.
- [ ] Add-tab dynamically appends one tab item and associated content.
- [ ] Keyboard and ARIA behavior conforms to tabs pattern.
- [ ] Labels and content follow usage rules (title case labels, related content, no autosave on tab switch).
- [ ] Light and dark snapshots remain token-driven with no hardcoded visual values.
- [ ] Selected tab has `border-bottom: none` (not transparent-only) for Primary and Secondary.
- [ ] `surface=transparent` + selected (light and dark) shows **no** accessible baseline under the selected tab.
- [ ] `surface=elevated` + selected likewise shows no accessible baseline under the selected tab.
- [ ] `ActiveTabPanel` does not use `border-top` + negative margin as a baseline underlay.
- [ ] Tab list trailing filler (or equivalent) continues the baseline only in non-selected remaining width.
- [ ] `TabClose` is an IDS Icon Button (`variant="ghostNeutral"`, `size="small"`, `shape="ctrl-close-16"`) — `24×24` shell, `Close <label>` accessible name, dismissal does not activate the tab.
## Source Mapping
- **Component map entry:** `data/component-figma-map.json` -> `Tab`.
- **Validated Figma node:** `30681:9530` (IDS Design Library, text and annotation board for primary/secondary, overflow, add-tab, and state examples).
- **Figma MCP evidence:** `get_design_context(fileKey=0bHk3XhrjFhowgFkz9yLr4,nodeId=30681:9530)`, `get_variable_defs(fileKey=0bHk3XhrjFhowgFkz9yLr4,nodeId=30681:9530)`.
## Implementation Notes
- **TabClose → IDS Icon Button (2026-11-25)**: Replaced the tertiary icon-only `IdsButton` close with an IDS Icon Button (`variant="ghostNeutral"`, `size="small"`, `shape="ctrl-close-16"`) — 24×24 shell, ghost-neutral glyph (`var(--color-icon-gray-neutral-base)`), states and focus ring from the component. Both React and Lit stop click + keydown propagation on the close control so it can't trigger the tab's select/Enter-Space handlers (Lit uses `data-slot="ids-tab-button-close"` since the icon button host owns `data-ids`). Synapse tabs keep the padded `shape-x` span. Angular is unchanged. Changed in `lib/react/ids/tab/IdsTabs.tsx`, `IdsTabs.module.css`, `lib/lit/ids/src/tab/tabs.element.ts`, `tab.styles.ts`, `storybook/src/components/Tabs.tsx`, `Tabs.module.css`.
- **Caret icon size:** Overflow trigger caret icon (`moreIcon`) is set to `var(--sizing-size-10, 10px)` width and height.
- **Selected baseline (Storybook reference):** `storybook/src/components/Tabs.module.css` — selected / overflow-selected use `border-bottom: none`; panel has no top border underlay; `.list::after` continues the row baseline. Required so Primary + dark + `surface=transparent` does not show a bottom line under the selected tab.
