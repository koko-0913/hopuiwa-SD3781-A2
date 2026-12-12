---
kind: component
component: Card
revision: 5
status: review-required
source_kind: figma
source_url: https://www.figma.com/design/fSMUyVxMFWdh0wy9br5rrz/Untitled?node-id=1-472&m=dev
scope_nodes: [1:472]
facts_complete: false
open_questions: 1
---

# Card implementation plan

> Planning only. This plan does not approve implementation, Storybook changes, or the Listing Detail and Booking cards.

## 1. Request and applied rules

- Request:
  - Implement a component-specific listing Card from the Home screen only.
- Scope:
  - Figma instance `1:472`, Home frame `1:447`.
  - Confirmed display size: 303.5 × 387.
  - Source context returned as node `1:237`.
  - The booking summary Card `1:1206` is excluded.
  - No production page assembly is included.
- Read workflow:
  - `docs/ai-component-workflow.md` version 1.0, R01-R09
  - `docs/ai-design-system-spec.md`
  - `docs/templates/component-plan.md`
- Figma MCP read date: 2026-12-12.

## 2. Component role and interpretation

| Item | Confirmed fact and source | AI interpretation | User decision |
|---|---|---|---|
| Component role | Figma instance named `Card` at `1:472` | Reusable listing-summary card | To be confirmed |
| Visible content | Image, heart, location, dates, price, rating, carousel ellipses | Card presents listing data and rating | Confirmed by Figma |
| Interactive heart | Figma layer named `heart`; exact trigger/state not read | Real `<button>` save control | Confirmed by user: heart is a save button |
| Card navigation | Card instance and image relationship; exact link action not read | Full Card is a real listing link | Confirmed by user: Card is a real link |
| Carousel ellipses | Ellipses occupy a fixed 49 × 6 area | May indicate multiple listing images; exact behavior not read | Unconfirmed |
| Superhost badge | Metadata marks `superhost / badge` hidden at `I1:472;238:2515` | No visible state is confirmed | Confirmed by user: exclude hidden badge |

## 3. Existing component and change scope

- Existing coded component:
  - [src/components/Card/Card.tsx](/Users/yeung/Downloads/DS-Starter/src/components/Card/Card.tsx)
  - [src/components/Card/Card.css](/Users/yeung/Downloads/DS-Starter/src/components/Card/Card.css)
- Existing story:
  - [src/components/Card/Card.stories.tsx](/Users/yeung/Downloads/DS-Starter/src/components/Card/Card.stories.tsx)
- Existing implementation:
  - Generic surface-only `<div>` containing `children`.
  - No listing image, heart, location, dates, price, rating, ellipses or superhost behavior.
- Existing Storybook result:
  - One generated `Default` story.
  - It renders the text `Card`.
  - It is not the Figma listing Card.
- Reason for modification:
  - The existing generic Card API does not represent the confirmed Figma listing data and structure.
- Files to modify after approval:
  - `src/components/Card/Card.tsx`
  - `src/components/Card/Card.css`
- Generated files potentially affected after regeneration:
  - `src/components/Card/Card.stories.tsx`
  - `src/components/Card/Card.figma.tsx`
- Files not in this scope:
  - Booking Card
  - production page files
  - payment form
  - mobile/tablet layouts

## 4. Nested parts

| Figma instance | Original component/set | Figma variant | Found in requested variant | Kit component and props | Status |
|---|---|---|---|---|---|
| `I1:472;238:2496` heart | Heart | No exact variant/source set read | Home listing Card | ask | ask |
| `I1:472;238:2506` star | Star | No exact variant/source set read | Home listing Card | ask | ask |
| `I1:472;238:2508` ellipses | Ellipses | No exact variant/source set read | Home listing Card | ask | ask |
| `I1:472;238:2515` superhost badge | Superhost badge | Hidden in metadata | Requested node metadata | ask | ask |

Confirmed absence of exact Text/Icon source-set instances:
- The generated design context names text and SVG layers, but the MCP response does not provide exact source component-set names for every nested part.
- No exact kit import is approved until source identity and public prop mapping are confirmed.

## 5. Figma size and state list

| Figma node/combination | Read evidence | Event or state | Applied area | Difference from default | Icon/asset | Code API/CSS connection | Status |
|---|---|---|---|---|---|---|---|
| `1:472` / Default Card | Instance, 303.5×387 | Default visible state | Full listing Card | No state difference supplied | Heart, star, ellipses | Card props, CSS, image/text slots | Confirmed structure |
| `I1:472;238:2496` / Heart | 24×24 frame at 263×16 | Save button behavior confirmed by user | Heart only | Unknown | Heart SVG reference returned; asset not supplied locally | Native `<button>`, `onClick`, Tab/focus | Confirmed behavior; asset unresolved |
| `I1:472;238:2515` / Superhost badge | 88×25, hidden=true | Hidden in this instance | Top-left badge area | Not visible | Exact asset excluded | No public prop for this hidden badge | Confirmed exclusion |
| Carousel ellipses `I1:472;238:2508` | 49×6 frame | Behavior not defined | Bottom of image | Unknown | Ellipses asset reference | No visual-state prop | Unconfirmed |
| Card navigation | No prototype interaction returned for `1:447` | Click behavior not defined | Card/image/whole Card | Unknown | None | Real link or button only after behavior approval | Unconfirmed |

The Figma generated context includes exact text:
- `Groveland, California`
- `Yosemite National Park`
- `Oct 23 - 28`
- `$289 night`
- `4.91`

These are source examples, not approved dynamic/public demo data. The component API must decide whether they are props or fixed Storybook examples.

No Figma hover, pressed, focus, or disabled state was confirmed for node `1:472`.

## 6. Color, alpha and token mapping

| Element/state | Figma value/variable | Primitive | Semantic role | Current generated CSS | Match | Unresolved |
|---|---|---|---|---|---|---|
| Primary text | Shade 02 `#222222` | shade-02 | `--color-text` | `var(--color-text)` | Exact role approved by existing token plan | None |
| Secondary text | Neutral 08 `#5E5E5E` | neutral-08 | No matching existing semantic mapping was approved | Generic starter Card CSS uses `--color-text` only | Raw Figma value; do not map silently | Exact role mapping and whether Neutral 08 is text-secondary |
| Image placeholder | Neutral 06 `#B0B0B0` | neutral-06 | `--color-border-strong` currently approved, but image fill is not a border role | No implementation uses this raw value | Role cannot be inferred as border; no mapping is approved | Require exact primitive/role decision |
| Card/rating text | Shade 02 `#222222` | shade-02 | `--color-text` | `var(--color-text)` | Likely exact | No new mapping needed |
| Card surface | Figma context uses white/shade | shade-01 | `--color-surface-raised` | `var(--color-surface-raised)` | Existing approved role | Confirm parent/background separation at visual review |

No component CSS may use raw hex values. No new semantic mapping may be invented.

## 7. Assets

| Asset/Figma node | Source/availability | Size/color/stroke | States | Missing | Status |
|---|---|---|---|---|---|
| Heart `I1:472;238:2496` | Figma SVG reference, not in `my-assets/icons` | 24×24 | Unknown; no state confirmed | Exact exported local SVG | unresolved |
| Star `I1:472;238:2506` | Figma SVG reference, not in `my-assets/icons` | 16×16 | Default | Exact exported local SVG | unresolved |
| Ellipses `I1:472;238:2508` | Figma SVG reference, not in `my-assets/icons` | 49×6 | Default | Exact exported local SVG | unresolved |
| Listing image | Figma image/placeholder not in `my-assets/images` | 303×287 | Default | Exact image export or student-approved matching photo | unresolved |
| Superhost badge | Figma badge metadata, hidden | 88×25 | Hidden in `1:472` | Exact asset/component variant | unresolved |

No placeholder image or substituted icon may be used.

## 8. Public API and behavior

| Prop/event | Evidence | Allowed values | Behavior | Keyboard/disabled | User decision |
|---|---|---|---|---|---|
| `children` | Existing Card API | ReactNode | Generic surface content | Existing component contract | Preserve only if compatible |
| `image` | Figma 303×287 image | Supplied image source | Render exact listing image | Decorative/meaningful alt requires decision | Unconfirmed |
| `title/location` | Figma text | Supplied text | Render card copy | Native text | Unconfirmed |
| `dates` | Figma text | Supplied text | Render dates | Native text | Unconfirmed |
| `price` | Figma text | Supplied value | Render price and `night` | Native text | Unconfirmed |
| `rating` | Figma text | Supplied value | Render 4.91 example | Native text | Unconfirmed |
| `heart` | Figma 24×24 heart | Boolean/show plus event | Save/unsave behavior | Real button, Tab, focus | Confirmed |
| `superhost` | Figma hidden badge | Not exposed | No badge in this implementation | N/A | Confirmed excluded |
| `onClick`/`href` | No Figma interaction definition supplied | Real listing link | Navigate to Listing Detail node `1:762` | Native `<a>` semantics | Confirmed by user |

No `state="hover"` or state prop will be created.

## 9. Q&A

| Question ID | Missing item and evidence | Options and impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Exact listing image and nested assets are not present in `my-assets` | Supply exact heart, star, ellipses and photo exports / block Card implementation | User will supply exact listing photo files (selected in chat); exact Figma SVGs and photo files are still absent | open until files are supplied |
| Q-02 | Heart and card interaction behavior | Heart as save button and Card as link / heart only / static card | Heart as save button; Card as real link (selected in chat) | resolved |
| Q-03 | Hidden Superhost badge and public variants | Implement no Superhost variant / add exact confirmed badge variant / defer it | Exclude the hidden badge (selected in chat) | resolved |
| Q-04 | Exact route or listing-detail destination for the Card link | Link to the real Listing Detail screen route / keep Card link unresolved and defer implementation | Use Listing Detail node `1:762` (selected in chat) | resolved |

## 10. Validation plan

| Check | Figma expectation | Method | Evidence |
|---|---|---|---|
| Default canvas | 303.5×387 listing Card | Storybook iframe full canvas | Screenshot plus dimensions |
| Image slot | Exact 303×287 listing image | Local asset and DOM geometry | Asset file, DOM slot, geometry |
| Heart/star/ellipses | Exact SVG shape and size | Local SVG and browser geometry | Asset and visual inspection |
| Text/content | Exact location, park, dates, price, rating | Props/story values and computed text styles | DOM text and computed style |
| Semantics and behavior | Exact action only after Q-02 | Button/link role and click/keyboard play | `userEvent` play assertions |
| Heart state | Only if Figma defines it | CSS/native state or confirmed persistent state | Play and pointer/focus review |
| Superhost | Only if confirmed | Story variants from Figma, not invented | Story compare |
| Disabled | No Figma state confirmed | Native disabled behavior only if component becomes actionable | Actual disabled attribute and Tab |
| Guard and type checks | No raw values or unsupported files | `pnpm ai:check Card`, `pnpm ai:verify Card`, `pnpm typecheck`, `pnpm ds:guard` | Command output |

Required checks:
- `pnpm ai:check Card`
- `pnpm ai:verify Card`
- `pnpm typecheck`
- `pnpm ds:guard`

Automated checks do not replace human visual and behavior review.

## 11. User review

- Revision: 5
- Status: review-required
- Open questions: 1
- Facts complete: false — exact photo/SVG export files have not been placed locally.
- Approval required before implementation:
  - `Approve revision 2`
- Human visual sign-off is a separate later step and will not be run or recorded automatically.
