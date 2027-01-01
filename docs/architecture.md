# Architecture

One repo, two apps:

| Path              | What it is                                                      |
| ----------------- | --------------------------------------------------------------- |
| `apps/api/`       | Next.js: the API, plus a web playground for AI and animation.   |
| `apps/mobile/`    | Expo: the React Native app people install.                      |
| `packages/shared/` | API error codes and design tokens, used by both.               |

They deploy separately. The mobile app never imports from `apps/api`: it uses
the HTTP API, and anything both need goes in `packages/shared`.

Paths below are inside `apps/api/` unless they say otherwise.

| Path               | What goes there                                               |
| ------------------ | ------------------------------------------------------------- |
| `app/api/v1/`      | HTTP endpoints. The contract with the mobile app.             |
| `app/playground/`  | One folder per experiment, linked from `app/page.tsx`.        |
| `server/`          | Logic behind the endpoints. Imports `server-only`.            |
| `server/db/`       | Database client and Drizzle schema. No `server-only` in the schema: drizzle-kit loads it. |
| `ui/`              | Web primitives for the playground, with stories beside them.  |
| `constants/`       | Strings and settings.                                         |

## Mobile app

| Path in `apps/mobile/` | What goes there                                         |
| ---------------------- | ------------------------------------------------------- |
| `src/app/`             | Routes only. Every file here is a screen in Expo Router. |
| `src/screens/`         | One folder per screen, with its components and stories. |
| `src/ui/`              | Native primitives, with stories beside them.            |
| `src/constants/`       | Strings and settings.                                   |

- **Build screens here, in Storybook.** Storybook runs the real React Native
  components in the browser, so an approved screen is the one that ships. Don't
  build a web version first.
- **Screens take data through props** and don't fetch. The route file does
  that, so every state can have a story.
- **Set `parameters: { phone: true }`** on a screen's stories to show it at
  phone size.
- **The browser is a close preview, not proof.** Check the camera, keyboard,
  gestures and safe areas in a simulator or on a phone.
- **NativeWind 5 is a release candidate.** Keep `nativewind`,
  `react-native-css` and `lightningcss` on the exact versions in
  `package.json`, and re-test on iOS and Android when changing them.

## API rules

- **The mobile app can only call route handlers.** Server functions
  (`"use server"`) are tied to this app's own build, so use them only for
  things the playground alone needs. If the mobile app needs it, it goes in
  `app/api/v1/`.
- **Keep route handlers thin.** They check access, validate input and call
  into `server/`. Logic in `server/` takes plain arguments, not a `Request`.
- **Don't break `v1`.** Old versions of the mobile app stay installed. Adding
  fields is fine; removing or changing them needs a new version.
- **Errors** are `{ "error": { "code", "message" } }`, defined in
  `constants/api-errors.ts`. Clients branch on `code`, and every code is listed
  in `packages/shared/src/api-error-codes.ts`.
- **Secrets stay here.** Keys go in `.env.local`, are read only in `server/`,
  and never get a `NEXT_PUBLIC_` prefix. Nothing secret ships in the native
  app, because anyone can extract it from the bundle.

## Auth: not built yet

The plan is in `docs/product.md`.

`POST /api/v1/chat` and `POST /api/v1/meals/analyze` spend OpenRouter credit, so
they return 503 `auth_not_configured` in production builds. Replace that check
with real auth and rate limiting before deploying them. Any new endpoint that costs money needs
the same guard until then.

## AI

- Calls go through OpenRouter using the Vercel AI SDK (`ai`, version 7) and
  `@openrouter/ai-sdk-provider`. Use the provider in
  `server/ai/openrouter.ts`. A bare `"provider/model"` string would go to
  Vercel AI Gateway instead.
- The model, instructions and limits are in `constants/ai.ts`.
- SDK 7 differs from earlier versions. Its docs are in `node_modules/ai/docs/`.
- `/api/v1/chat` takes `{ messages: UIMessage[] }` and streams the AI SDK's UI
  message protocol. Once streaming starts the status is already 200, so later
  failures arrive as an `error` event in the stream.

- `/api/v1/meals/analyze` takes a multipart form with a `photo` (JPEG, PNG or
  WebP, up to 5 MB) and returns `PhotoAnalysis` from `packages/shared`. The
  optional `model` field is for comparing models in the playground; the mobile
  app should leave it out.
- Photos only go to providers that keep no data (`zdr` in
  `server/ai/analyze-photo.ts`). The OpenRouter account must also be set to
  **ZDR only**, or it still allows storage for abuse checks.

From the mobile app, use `useChat` with Expo's streaming `fetch`:

```tsx
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { fetch as expoFetch } from "expo/fetch";

const transport = new DefaultChatTransport({
  api: `${API_URL}/api/v1/chat`,
  fetch: expoFetch as unknown as typeof globalThis.fetch,
});

const { messages, sendMessage } = useChat({ transport });
```

On a physical phone, `API_URL` must be your computer's network address, not
`localhost`.

## Rive

- The web uses `@rive-app/react-webgl2`. The mobile app will need Rive's React
  Native runtime. The same `.riv` files work in both.
- The file and state machine names are in `constants/character.ts`. It
  currently points at a Rive sample, not our character.
- Use state machines and data binding. Rive has deprecated playing animations
  by name and Rive Events.

## Database

- Query through `db` in `server/db/client.ts`. It uses `pg` with Vercel's
  `attachDatabasePool`, over Neon's pooled `DATABASE_URL`.
- To change the schema, edit `server/db/schema/`, then run `pnpm db:generate`
  and `pnpm db:migrate` in `apps/api`. Migrations use `DATABASE_URL_UNPOOLED`
  from `.env.local`, which currently points at the production branch.
- `neon.ts` holds the Neon branch settings, applied with `neon deploy`.

## Storybook

Each app has its own. Storybook builds with Vite, while Next uses Turbopack and
Expo uses Metro, so Tailwind is wired up twice in each app. Keep every Tailwind
package in the repo on the same version.

## Still to decide

- Error reporting: `server/report-error.ts` only logs for now
