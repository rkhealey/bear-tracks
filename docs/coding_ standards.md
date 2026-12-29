# Code standards

## Naming

- File names are kebab-case, not camelCase.

## Components

- A component always lives in its own file. Never define a component in the same
  file as its parent.
- Reusable UI primitives — buttons, inputs, progress bars — go in a `ui`
  directory. Use `class-variance-authority` to define their themes and variants.
  They may also take props such as `size`, so that we don't end up with a
  variant for every combination.
- More complex components live in a `components` directory at the same level as
  their parent. The components for the vendor page live in a `components`
  directory inside the vendor page directory.
- When you add a component, consider a Storybook story for it (`*.stories.tsx`
  beside the component). Not every component needs one — a one-off presentational
  wrapper usually doesn't — but anything with several distinct states earns one,
  with a story per state. A dashboard tile that renders differently for draft vs
  live, or verified vs not, is the clear case; see
  `app/dash/(dashboard)/components/*.stories.tsx`. A story that needs a server
  action or other server-only module mocked does it with `sb.mock` in
  `.storybook/preview.ts`, not by importing the real one.

## Styling

- Tailwind utilities in JSX. No CSS modules and no inline `style` objects unless
  a value is genuinely dynamic (a computed position, a value from data).
- Design tokens live in `packages/shared/tokens.css` and are shared by both apps.
  Never write a raw hex value in a component.

## Strings

- All text strings are stored as constants and imported, not written inline.
- **Exception: page prose.** A paragraph of body copy — a city intro, an FAQ
  answer — is authored as JSX in its own file instead, so it can carry markup:
  a `<span>` to lift a phrase, a `<strong>`, a link, a Tailwind class. It still
  lives in one place away from the component that renders it; it just isn't a
  string. See `app/[hub]/components/city-intro.tsx` and `city-faqs.tsx`.
- A `ui/` primitive that carries its own copy — the share control's "Copy link"
  and target names — imports it from a constants file of its own
  (`constants/share.ts`), never from a page's. A primitive reaching into
  `constants/spots.ts` would be the drill-down this section forbids, pointed
  sideways.
- Labels, headings, button text and anything interpolated into metadata or
  JSON-LD stay plain strings. A string that has to be *read* by something other
  than the browser can't be JSX — which is why FAQ questions are strings while
  their answers are not.

## Composability over configuration

- Don't reuse a complex component across different pages by giving it different
  props. Recreate the component where it's needed.
- If a common component is used several times without much variation, lift it to
  the next highest directory that all of its consumers can import from.
- A consumer imports from its own folder or from a folder above it. Never drill
  down into an adjacent folder to import.

## Error handling

- A `catch` that swallows an error and turns it into a user-facing state (a
  form's `{ status: "error" }`, a fallback render) must still report it:
  call `Sentry.captureException(error, { tags: { errorName } })` before
  returning. Returning the fallback state is not visible to Sentry on its
  own — only a thrown, unhandled error reaches `global-error.tsx`, so a
  caught one that doesn't call `captureException` is silently lost.
- `errorName` comes from `constants/sentry.ts#SENTRY_ERROR_NAMES`, one entry
  per catch site. The error's own message isn't enough to tell two call
  sites apart (e.g. two different `await`s both throwing `Error`), and the
  tag is what makes a Sentry issue filterable by which catch produced it.
- The user-facing message and the captured exception are two different
  strings from two different files, never built from each other. User-facing
  copy lives with the rest of a page's strings (`constants/dash.ts` and
  siblings); text for a *synthesized* `Error` at a catch site with no caught
  error of its own (an `if` branch, not a `try`) goes in
  `constants/sentry.ts#SENTRY_ERROR_MESSAGES` instead.
- Before calling `captureException`, normalize to a real `Error` instance:
  `error instanceof Error ? error : new Error(String(error))`. A raw thrown
  string or object still reaches Sentry, but as a generic wrapper with no
  useful `.message` — normalizing first keeps every capture specific.
- Audit the whole flow, not just the obvious `try/catch`: a page-level data
  fetch with no wrapper, a client component's own `async` handler, and the
  function that invokes a server action from the client (a transport failure
  never reaches the action's own error handling) are all real catch sites.
- Not every failure should become a user-facing error. A non-critical read (a
  page's supporting data, not its primary write) can degrade instead: catch
  it, report it, and fall back to an empty or partial result rather than
  taking down a page that has no `error.tsx` — the site footer's city read
  already does this.

## Data access

We read from and write to a remote database. Write API methods with the
intention that they will one day be lifted out into a separate API repo. Never
mix business logic with database logic.

When an existing database method is a poor fit — inefficient for what a new
call site needs, so that a purpose-built method would significantly improve
performance — stop and ask me to create the new method rather than reusing the
inefficient one.

