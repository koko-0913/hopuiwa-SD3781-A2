---
kind: page
site: Airbnb
revision: 2
status: review-required
source_ref: /Users/yeung/Downloads/ai studio webiste.zip
facts_complete: false
open_questions: 0
---

# Website assembly plan

> Planning only. This plan does not authorize copying the AI Studio archive into the repository or deploying a project.

## 1. Request

- Deliver a live Vercel production website for:
  - Home
  - Listing Detail
  - Booking Confirmation
- Source:
  - AI Studio archive `/Users/yeung/Downloads/ai studio webiste.zip`
  - Figma source: https://www.figma.com/design/VSX0c7legGc9VlkmwRZtwS/interface-assignment-2--Copy-?m=auto&t=lWfhsDXm0F5QkcqF-1
- Existing Storybook URL:
  - https://hopuiwa-sd3781-airbnb.vercel.app/
- Existing GitHub repository:
  - https://github.com/koko-0913/hopuiwa-SD3781-A2

## 2. Confirmed archive facts

- Framework: React 19, Vite
- Build: `vite build`
- Local dev: `npm run dev` or `pnpm dev`
- Routes in the current archive:
  - Home: `#/`
  - Listing Detail: `#/listing/:listingId`
  - Booking Confirmation: `#/booking`
- Navigation is implemented with `window.location.hash`.
- Listing data and reservation state are local to the browser.
- Local image assets are present.
- Environment template contains only placeholder Gemini and APP URL fields.
- No actual runtime API-key or secret reference was found in source files.
- The archive includes component folders, but these components are not DS-Starter catalog review records.

## 3. Build scope

### Option A: Standalone AI Studio website

- Copy the archive source into a separate folder or repository.
- Deploy it as a separate Vercel project.
- Use the existing archive’s routes and local assets.
- Keep it separate from the Storybook project.
- This does not claim DS-Starter signed-component compliance.

### Option B: DS-Starter signed-component assembly

- Build pages only from catalog components with `approved_scope`.
- Import or implement only components that pass human review.
- Create a real page plan and route catalog hashes.
- Deploy only after the Catalog reports approved components and no stale/blocked rows.
- This is the assignment-compliant path.

## 4. DS-Starter catalog check

Current review state:

- Card: stale; page use blocked.
- Callout: unverified; page use blocked.
- No `.ds/catalog-review.json` exists.
- Existing starter catalog rows are not human sign-off evidence.

Therefore, Option B is not currently eligible.

## 5. Files to create or modify

Only after approval:

- A standalone copy of the AI Studio source if Option A is selected.
- Or `docs/plans/pages/Airbnb.md` and DS-Starter page generation files if Option B becomes eligible.
- Vercel configuration only for the chosen target.
- No secret files or real API keys.

This plan does not modify the existing production or Storybook project yet.

## 6. Questions

| Question ID | Decision needed | Choices and impact | Student answer | Status |
|---|---|---|---|---|
| Q-01 | Deploy the AI Studio archive now or wait for DS-Starter signed-component review? | Standalone: live now but not assignment-compliant signed-component assembly. DS signed: wait until review records exist and assemble pages from approved catalog scope. | Deploy the standalone AI Studio website now (chosen in chat) | resolved |

## 7. Validation

After approval:

- Build locally.
- Verify all three hash routes load directly and after refresh.
- Verify Home → Listing Detail → Booking navigation.
- Verify listing and booking data remain consistent.
- Run local HTTP 200 checks.
- Verify no secret values or `.env` files are present.
- Deploy as a separate Vercel project.
- Use the actual public Vercel URL in Deliverable 3.

## 8. Approval

- Status: review-required
- Open questions: 0
- Implementation must stop until the user explicitly approves this revision.
