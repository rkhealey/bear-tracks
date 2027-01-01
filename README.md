# Bear Tracks

A nutrition tracker: the React Native app, its API, and a web playground for
trying AI APIs and animations.

## Setup

Needs Node 24 and pnpm.

```bash
nvm use
pnpm install
cp apps/api/.env.example apps/api/.env.local   # then add your OpenRouter key
```

## Commands

Run these from the top folder.

| Command              | What it does                                |
| -------------------- | ------------------------------------------- |
| `pnpm storybook`     | App screens in the browser, on port 6007    |
| `pnpm mobile`        | The app; press `i` for iOS, `a` for Android |
| `pnpm api`           | API and playground, on port 3000            |
| `pnpm storybook:api` | Playground components, on port 6006         |
| `pnpm lint`          | ESLint, for both apps                       |
| `pnpm typecheck`     | TypeScript, for both apps                   |
| `pnpm build`         | Production build of the API                 |

`pnpm --filter api db:generate` writes a migration from the database schema.

## Docs

- [Product](docs/product.md)
- [Features and decisions](docs/checklist.md)
- [Architecture](docs/architecture.md)
- [Coding standards](docs/coding_%20standards.md)
