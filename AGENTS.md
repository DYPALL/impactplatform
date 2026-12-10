<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Tutorial media sources and video-frame posters live in one browser-safe configuration module; use compressed fast-start MP4s and the shared tutorial view with no preloading, so posters display without downloading videos and unavailable media never creates broken players. Home step cards show the workshop photos, and only the video player uses a frame from its own tutorial.
- Social-account council details are collected in one root-level profile completion dialog using owner-scoped profile access; OAuth must return to a public origin.
- The Home resource carousel reads only published resource records and preserves original publisher links.
- Use Embla with its Auto Scroll plugin for continuous looping Home resources; pause over cards, during card focus, when hidden and for reduced motion so controls do not trap playback.
- Keep Home FAQ answer panels mounted and animate grid rows with hidden/inert closed content, so opening and closing remain smooth and accessible.
- Prebundle the carousel Auto Scroll plugin in Vite at startup to avoid late dependency optimization replacing React bundles in an open preview.
- Share FAQ copy between the FAQ page and Home accordion through a browser-safe data module to prevent divergent answers.
- Blank Action Plan exports are a static same-origin fillable, printable PDF, independent of a user's saved plan.
- Regenerate the static blank Action Plan with the shared PDF renderer's blank mode, retaining write-in fields and using its actual first-page raster for the catalogue cover, so blank and saved layouts stay aligned.
- A saved Action Plan exports through a dedicated print-only view (.plan-print-sheet) while the screen page carries .screen-only and is hidden by the print stylesheet; keep both lists of fields in step so a printed plan matches what the editor shows.
- Included action steps map through a browser-safe export model to separate A4 print pages with all online fields and handwriting space; static catalogue downloads remain same-origin links rather than private generated exports.
- Home's assessment steps live in a dedicated browser-safe Embla view backed by the shared tutorial configuration, so card copy and guide navigation cannot diverge.
- Home step cards, the main getting-started button and the dashboard guide reuse one four-step tutorial dialog with an initial-step prop and shared guarded video view; missing media shows a still image rather than a fake player.
- Questionnaire navigation and completion share browser-safe answer validation, so all matrix rows and deliberate slider selections are checked consistently, including resumed assessments; partial drafts remain saveable.
- Results authentication stores an allowlisted area intent and waits for the owner-scoped guest claim ID before navigating to saved results; email/social callbacks return through public auth, and owner-bound claim receipts survive reloads without duplicate inserts.
- Publication cards share a browser-safe cover mockup view across Home and Resource Hub; presentation preserves original artwork and publisher links without modifying resource records.
- Non-video resource covers use the shared mockup; a browser-safe asset mapping swaps adapted covers without changing original downloads or catalogue metadata. Covers flagged landscape in src/lib/publication-covers.ts render as a horizontal book variant; all others render upright. Card listings render the lightweight WebP variant via publicationCoverThumb (thumbs live in src/assets/publication-covers/thumbs/); detail pages keep the full-resolution cover.
- A route file whose path is a prefix of another route (e.g. /resource-hub vs /resource-hub/$id) is a layout and must render <Outlet />; its own page content lives in a matching .index.tsx, otherwise the parent swallows nested pages and they never render.
- Resource cards show only a three-line clamped summary with no expand control; the full description lives on the resource detail page, whose cover uses the mockup's larger panel-free variant.
- Key page entrance transitions and shared navigation visibility to committed route matches, not the pending URL, and keep content visible throughout; this prevents the outgoing page flashing or shifting before its replacement is ready.
- Action Plan stage navigation and writing fields stay inside one workspace shell and use shared Button controls and semantic style tokens, so the guided editor remains visually consistent with the platform.
- Action Plan field icons share browser-safe SVG artwork across the editor, print sheet and PDF rasterization, so exports show the same field cues as the online plan.
- Account management uses authenticated server functions that verify a protected admin role before loading the privileged client; new accounts are ordinary users requiring email verification, admins may delete any non-admin account other than their own (with its saved data), and password resets return to a public recovery page.
- Email confirmation has one screen shared by sign-up and sign-in: an unconfirmed-email log-in failure routes to it instead of showing a raw backend message, and its resend control reads the backend's one-minute cooldown as a wait rather than a failure; those recognition rules live in src/lib/auth-errors.ts.
- Social-account sign-in lands on a success screen with a Continue action before the app; the council-details completion step waits until the visitor leaves the sign-in page, and that page's header reflects the session.
- Use the shared screen-scroll reset hook for questionnaire steps, Action Plan stages and auth screen changes; let TanStack Router handle page navigation and browser Back restoration so local screen changes cannot inherit the previous screen's scroll.

- Custom action steps reuse the persisted ActionPlanStep shape and shared export model, so user-written steps autosave and export alongside recommendations.
