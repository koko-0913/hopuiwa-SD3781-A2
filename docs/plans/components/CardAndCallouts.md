---
kind: component
components: [Card, Callout]
revision: 3
status: approved
source_kind: figma
source_url: https://www.figma.com/design/VSX0c7legGc9VlkmwRZtwS/interface-assignment-2--Copy-?node-id=1-447&m=dev
facts_complete: true
open_questions: 0
---

# Card and Callouts implementation plan

> Planning only. No component, Storybook, page, asset, or configuration files are changed by this plan.

## 1. Request and applied rules

- Request:
  - Implement the four Figma `Callouts` instances and twelve Figma `Card` instances shown on the Home frame.
- Read sources:
  - Figma file: `fSMUyVxMFWdh0wy9br5rrz`
  - Figma file name: `interface-assignment-2`
  - Home frame: `1:447`, 1440 × 3367
  - Reading method: Figma MCP `get_design_context` and `get_metadata`
- Exact nodes:
  - Callouts: `1:758`, `1:759`, `1:760`, `1:761`
  - Cards: `1:472`, `1:473`, `1:474`, `1:475`, `1:477`, `1:478`, `1:479`, `1:480`, `1:482`, `1:483`, `1:484`, `1:485`
- Applied workflow:
  - `docs/ai-component-workflow.md` R01-R09
  - `docs/ai-design-system-spec.md`
  - `docs/templates/component-plan.md`
  - Existing project stack: React, TypeScript, CSS, Storybook

## 2. Confirmed Figma structures

### Callout

All four instances are structurally identical in the returned design context:

- Size: 361 × 165
- Surface: pale error-tinted fill
- Border: neutral border
- Corner radius: 12
- Padding: 24
- Title: `Your reservation`
- Status: `CANCELED`
- Listing title: `tiny house, tiny farm`
- Reservation code: `XMPQKAPZ6D`
- Left thumbnail: 108 × 72 placeholder, currently a neutral rectangle
- No interaction definition was returned

Callout source nodes:

- `1:758`
- `1:759`
- `1:760`
- `1:761`

### Listing Card

All twelve requested instances return the same visible structure and example copy:

- Size: 303.5 × 387
- Image area: 303 × 287
- Heart: 24 × 24 at the top-right
- Location: `Groveland, California`
- Park: `Yosemite National Park`
- Dates: `Oct 23 - 28`
- Price: `$289 night`
- Rating: `4.91`
- Ellipsis indicator: 49 × 6
- Superhost badge metadata: hidden in the source instance
- Figma source context: `1:237`
- No distinct Card variant was returned between the twelve instances

Card source nodes:

- `1:472`, `1:473`, `1:474`, `1:475`
- `1:477`, `1:478`, `1:479`, `1:480`
- `1:482`, `1:483`, `1:484`, `1:485`

## 3. Existing components and change scope

| Component | Existing file | Existing state | Change needed |
|---|---|---|---|
| Card | [src/components/Card/Card.tsx](/Users/yeung/Downloads/DS-Starter/src/components/Card/Card.tsx) | Generic surface component with `children` only | Replace/extend only after approval so it represents the Figma listing Card |
| Callout | No exact coded component found | Missing | Create `src/components/Callout/Callout.tsx`, `.css`, and `.stories.tsx` if approved and Figma source identity is exact |

Human/story review:

- Card currently has one generic `Default` story.
- No human catalog review record exists in `.ds/catalog-review.json`.
- No Callout story or review record exists.
- A passing automated check would not constitute human sign-off.

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| `I1:*;238:2496` | Heart | Default heart vector | All 12 listing Cards | none — exact Figma heart vector is drawn inside Card | confirmed |
| `I1:*;238:2506` | Star 1 | Default star vector | All 12 listing Cards | none — exact Figma star vector is drawn inside Card | confirmed |
| `I1:*;238:2508` | Ellipses | Default ellipses vector | All 12 listing Cards | none — exact Figma ellipses vector is drawn inside Card | confirmed |
| Superhost badge | Superhost badge | Hidden | All 12 listing Card metadata | none — hidden Figma badge is excluded | confirmed |
| Callout thumbnail | Placeholder rectangle | Default placeholder | All 4 Callouts | none — Figma placeholder fill is drawn inside Callout | confirmed |

No nested Text or kit Icon instance is confirmed. The exact Figma vectors are inner assets drawn inside their parts, not nested kit components.

## 5. Assets and image columns

- `my-assets/images` contains no image files.
- Figma MCP returned no uploaded raw photo assets for the Card image columns.
- Figma MCP returned placeholder/gray fills for Card and Callout thumbnail areas.
- The four Callout thumbnails are 108 × 72 placeholders.
- The twelve Card image areas are 303 × 287 placeholders.
- Heart, star, and ellipsis SVG assets are available in Figma MCP as temporary asset URLs, but they must not be substituted or kept as runtime URLs.

No suitable photos should be invented or downloaded from unrelated sources.

## 6. Colours and typography

Confirmed Figma values:

- Shade 02: `#222222`
- Neutral 08: `#5E5E5E`
- Neutral 06: `#B0B0B0`
- Neutral 03: `#DDDDDD`
- Error 02: `#C13515`
- Error background: `#FEF8F6`
- SF Pro text styles: 12, 16, 18, regular/semibold

Existing approved semantic mappings include:

- text: shade-02
- text-secondary: neutral-07
- border: neutral-03
- border-strong: neutral-06
- danger: error-02

Missing/unclear mappings:

- Neutral 08 as text-secondary, because existing semantic text-secondary is neutral-07.
- `#FEF8F6` error surface; no approved semantic role or raw primitive mapping is confirmed.
- The Card image placeholder and Callout thumbnail placeholder values do not have semantic roles.

No raw hex or approximate colour substitution may be added to component CSS.

## 7. Required states and stories

No Figma hover, pressed, focus, selected, or disabled state was confirmed for these nodes.

Required Card stories after asset and API decisions:

- `Default`: exact 303.5 × 387 listing Card
- `Matrix`: not yet justified as Figma variants are not confirmed
- Heart interaction: only if a save behavior is approved

Required Callout stories:

- `Default`: exact 361 × 165 reservation callout
- No invented state or variant stories

Native keyboard behavior:

- Heart becomes a real `<button>` only if its behavior is approved.
- Callout is non-interactive unless Figma interaction evidence is found.
- No `state="hover"` prop or static hover story may be created.

## 8. Open questions

| Question ID | Missing item | Options and impact | Status |
|---|---|---|---|
| Q-01 | Exact listing photos and Callout thumbnails | Supply exact local image files / keep confirmed placeholder columns / identify matching student-supplied assets. Substituting unrelated photos is prohibited. | resolved: use exact Figma placeholder fills; no unrelated photos |
| Q-02 | Heart and Card interaction behavior | Heart as save button and whole Card as link / static heart and static Card / verify a different Figma interaction. This determines native HTML and Storybook play. | resolved: Heart is a save button; Card is a real link |

## 9. Validation plan

After assets and answers are approved:

- `pnpm ai:check Card`
- `pnpm ai:check Callout`
- `pnpm ai:verify Card`
- `pnpm ai:verify Callout`
- `pnpm typecheck`
- `pnpm ds:guard`
- Browser verification of 1440 px canvas geometry and exact asset slots
- Human visual and behavior review

Automated checks do not grant sign-off.

## 10. Remaining approval condition

- Open questions: 0
- `facts_complete: true` for placeholder-fill implementation
- Status: `review-required`
- Implementation cannot start until:
  - the user supplies or explicitly identifies exact assets,
  - interaction behavior is confirmed,
  - the revision is explicitly approved.
