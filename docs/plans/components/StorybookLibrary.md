---
kind: component
components: [StorybookLibrary]
revision: 5
status: review-required
source_kind: figma
source_url: https://www.figma.com/design/fSMUyVxMFWdh0wy9br5rrz/Untitled?node-id=1-447&m=dev
facts_complete: false
open_questions: 1
---

# Storybook Library Implementation Plan

> Planning only. This plan does not approve component implementation, page assembly, or deployment.

## 1. Request and applicable rules

- Request:
  - refine the Storybook scope across the colour foundation, typography foundation, component inventory, build order, reusable component implementation, and later three-page Storybook assembly.
- Read workflow:
  - `docs/ai-component-workflow.md` version 1.0, R01-R09
  - `docs/ai-design-system-spec.md`
- Figma file:
  - key `fSMUyVxMFWdh0wy9br5rrz`
  - accessed 2026-12-12 through Figma MCP
- Target sources:
  - Home: `https://www.figma.com/design/fSMUyVxMFWdh0wy9br5rrz/Untitled?node-id=1-447&m=dev`, node `1:447`, 1440 x 3367
  - Booking: `https://www.figma.com/design/fSMUyVxMFWdh0wy9br5rrz/Untitled?node-id=1-1214&m=dev`, node `1:1214`, 1440 x 2234
  - Listing Detail: `https://www.figma.com/design/fSMUyVxMFWdh0wy9br5rrz/Untitled?node-id=1-762&m=dev`, node `1:762`, 1440 x 3601
- Scope:
  - Storybook foundation and component library first.
  - The production pages are not assembled in this implementation scope.
  - Responsive/mobile variants are not part of this scope.
  - No payment form is part of this scope.

## 2. Screen purpose and confirmed Figma facts

| Screen | Confirmed name and dimensions | Confirmed purpose |
|---|---|---|
| Node `1:447` | Home, 1440 x 3367 | Travel/search home screen with navigation, service tabs, search controls, listing cards, chips, callouts, footer |
| Node `1:1214` | Booking, 1440 x 2234 | Booking-confirmation/check-out screen with navigation, reservation summary, radio selections, secondary action, and footer |
| Node `1:762` | Listing Detail, 1440 x 3601 | Listing detail screen with navigation, listing title/gallery, amenities/details, booking card, related listings, footer |

Figma MCP reports no prototype interactions for Home or Booking. The Detail frame reports one interaction:

- node `I1:1206;238:2418`, `ON_HOVER -> CHANGE_TO 1:110`

The exact meaning of the hover target and the source variant behind target `1:110` requires a focused interaction and component-set read before implementation.

## 3. Foundation scope

### Colour foundation

- Revision 2 is approved and mapped the existing UI Kit primitives to semantic roles.
- Reuse these exact approved mappings:
  - bg `#FFFFFF`
  - surface `#F7F7F7`
  - surface-raised `#FFFFFF`
  - border `#DDDDDD`
  - border-strong `#B0B0B0`
  - text `#222222`
  - text-secondary `#717171`
  - text-disabled `#C2C2C2`
  - primary `#FF385C`
  - primary-hover `#F6475F`
  - primary-active `#D03660`
  - on-primary `#FFFFFF`
  - danger `#C13515`
  - success `#008A05`
  - warning `#D03660`
  - info `#004CC4`
- The plan does not add approximate or raw replacements.

### Typography foundation

- Figma text styles refer to SF Pro, weights 400/590/600, and sizes including 10, 12, 13, 14, 16, 18, and 22.
- Line-height data is not complete: existing `.ds/figma-variables.json` identifies `100` as review-required because it does not establish px or percent semantics.
- SF Pro web assets are not currently present in `my-assets/typo`.
- No font may be added or redistributed without a usable web licence and an exact export.

### Assets

- `my-assets/icons` contains no supplied icon files.
- `my-assets/images` contains no supplied image files.
- `my-assets/typo` contains no supplied font files.
- The Listing Detail design returns image and SVG asset references, but the assets have not been exported as local project files.
- Logos and listing photos are therefore unresolved, not placeholder-ready.

## 4. Component inventory

| Figma component name / source node | Screens | Required variants and states | Existing coded component | Existing Storybook stories | Dependencies | Missing / unanswered |
|---|---|---|---|---|---|---|
| Card / `1:472`, `1:1206` | Home, Listing Detail | Card images/content; listing card; booking card; possible heart; known superhost hidden in metadata; Detail hover target unresolved | `Card` | `Card.stories.tsx` | Image assets, text, Icon or heart asset | Exact Card source variants and states not fully read; booking-card differences need focused node reads |
| Radio Button / `1:1513`, `1:1526`, `1:1539` | Booking | Selected/unselected and disabled/other states must be read from source sets | `RadioButton` | `RadioButton.stories.tsx` | Label text | Exact Figma variants, selected state, keyboard behaviour, disabled state |
| Navigation / `1:461`, `1:763`, `1:1215`, etc. | Home, Detail, Booking | Shared navigation instance at frame level | No exact match confirmed | — | Logo, Login/Menu component, search/Nav items | Source component-set identity and variants not confirmed |
| Login / `1:449`, `1:1216` | Home, Booking | Not read as variant set; exact instance dimensions 249 x 38 | No exact match confirmed | — | Button or menu behaviour | Is this a login action, menu trigger, or external link? |
| Airbnb/Logo / `1:450`, `1:1217` | Home, Booking | Logo size 102 x 32 | No exact match confirmed | — | Exact supplied logo asset | Exported logo asset not present |
| Service tab / `1:456`-`1:460` | Home | Five service-tab instances | Existing `Tabs` candidate only | `Tabs.stories.tsx` | Exact tab assets/labels | `Tabs` vs exact Figma original name and variant mapping unresolved |
| Chips / `1:466`-`1:469` | Home | Four chip instances | No exact match confirmed | — | Label/text assets | Exact source component set and states unresolved |
| Callouts / `1:758`-`1:761` | Home | Four 361 x 165 instances | No exact match confirmed | — | Images/icons/text | Source component set and variants unresolved |
| Secondary Buttons / `1:1541` | Booking | Exact instance 78 x 48 | Existing `Button` candidate only | `Button.stories.tsx` | Label text | Figma original-name vs Button prop mapping unresolved |
| Text | All screens | Existing text styles/sizes/weights | `Text` | `Text.stories.tsx` | SF Pro assets and line-height decisions | Typography plan, line-height units, and web licence unresolved |
| Icon | All screens | Exact Figma icon assets and dimensions | `Icon` | `Icon.stories.tsx` | Supplied SVG exports | No icon exports supplied |

### Focused Card read result

- Home listing Card:
  - Figma instance: `1:472`
  - Size: 303.5 x 387
  - Source context: node `1:237`
  - Confirmed component prop in generated context: `cardType?: "Default Card"`
  - Confirmed elements: image, heart, location/date text, price, star/rating, carousel ellipses, optional hidden superhost badge
- Booking Card:
  - Figma instance: `1:1206`
  - Size: 373 x 532
  - Confirmed elements: discounted and standard price, star/review count, check-in, checkout, guests, Reserve action, fee breakdown, total
  - It is named `Card` in the frame but a separate source-set relationship and public variant map are not confirmed
- Shared mapping:
  - Existing coded `Card` may be reused only after exact source-set/variant mapping is confirmed.
  - The two Card instances must not be merged into one invented prop variant without Figma evidence.

Additional Detail-page instances visible in the design include drop-down, gallery, amenity and footer rows. Their exact original component/set names and variants require focused metadata reads before they are added to the inventory.

## 5. Existing Storybook and project evidence

- Framework: React with TypeScript
- Styling: CSS
- Storybook: `@storybook/react-vite` configured
- Existing components include `Button`, `Card`, `RadioButton`, `Tabs`, `Text`, `Icon`, and the complete starter baseline
- Storybook package script is present as `pnpm storybook`
- Storybook availability at `http://localhost:6006` was not confirmed in this run
- Human sign-off tools exist, but no sign-off command will be run in this plan or this turn
- Existing Figma MCP connection is authenticated for the PolyU account

## 6. Build order

1. Approve and confirm the foundation scope:
   - colour foundation
   - typography decision
   - exact assets and licences
2. Export and supply missing assets:
   - exact logo
   - exact listing photos
   - exact SVG icons
   - exact SF Pro web font files if legally usable
3. Build or revise primitives:
   - Text
   - Icon
   - Button
   - RadioButton
   - Tabs/Chip source, only after exact source identity is resolved
4. Build shared composites:
   - Navigation
   - Card/listing card
   - Callout
   - Booking summary and radio controls
5. Add only required stories and states from Figma.
6. Compare and visually check component stories.
7. Only after component sign-offs, plan the production pages.

## 7. Proposed first implementation task

- Foundation task: typography follow-up is not the first task.
- The next component task should remain blocked until exact component mapping questions are answered.
- Recommended first task after all scope questions are resolved: `Card`, because it appears on Home and Listing Detail and exposes shared image, text, badge, heart, rating, and hover dependencies.
- The recommended task must not begin until a focused Card source-set read confirms variants and states.

## 8. Nested parts and public API

- Nested parts cannot be finalized from the current metadata alone.
- The Card may contain Icon/Text candidates, but exact Figma source names and properties are unresolved.
- The Navigation may contain logo and Login/Menu parts, but exact source names are unresolved.
- Do not invent `state="hover"` props.
- Hover and pressed behaviours must use CSS pseudo-classes or native interactions only when the Figma source provides a defined event or state.

## 9. Q&A

| Question ID | Decision needed | Options / impact | Student answer | Status |
|---|---|---|---|---|
| Q-01 | Should SF Pro remain the confirmed typeface and line-height set be treated as unresolved until exact web assets and units are supplied? | Keep unresolved and plan later / provide licensed web assets and unit clarification. This blocks typography implementation. | Keep unresolved until licensed assets and line-height units are supplied (chosen in chat) | resolved |
| Q-02 | Which exact Figma component set owns the Card instances and which variants/states are required? | Read a focused source component set / extend/replace existing Card. This controls Card props and stories. | Perform a focused Figma read of the exact Card source sets first (chosen in chat) | resolved |
| Q-03 | What is the exact original source component for Login, Service tab, Chips, Callouts, and Secondary Buttons, and how do they map to existing kit components? | Confirm exact matches / mark components as missing and require Figma-first creation. This controls reuse vs new components. | Resolve exact Figma source names and map only to exact existing kit components (chosen in chat) | resolved |
| Q-04 | Which exact logo, listing photos, icons, and font assets may be exported and used locally and published on Storybook? | Supply exact exports/licensed assets / leave assets unresolved and block affected components. | I will supply exact exports and licensing information (chosen in chat) | resolved |
| Q-05 | What should the Card Reserve hover destination `1:110` do in Storybook? | Read the destination state and reproduce it / keep hover blocked / defer the Card. | User confirmed no Hover variant exists and the `1:110` reference is likely outdated; hover remains unresolved until a source component or hover state is defined in Figma (chosen in chat) | open |

## 10. Validation plan

For foundation and component stages:

- `pnpm ds:guard`
- `pnpm ds:test`
- `pnpm typecheck`
- `pnpm ai:check <Name>`
- `pnpm ai:verify <Name>`
- `pnpm ds:verify`
- Human visual review in Storybook
- Human sign-off record for components only after visual/behaviour review

For the later page stage:

- A separate page plan is required
- `pnpm ds:page`
- `pnpm ai:check-page`
- `pnpm web:build`
- No deployment or payment form

No validation command has been run or claimed passed in this plan.

## 11. Remaining questions and approval condition

- Open questions: 1
- Confirmed scope decisions are recorded; exact source nodes and missing assets remain unresolved facts.
- The plan must not be implemented until `facts_complete: true` and `open_questions: 0`.
- A later revision may add approved component details, exact assets, or exact state mappings.
- Implementation approval for this plan must be explicit: `Approve revision 3` or the equivalent approval selection after all facts are complete.
