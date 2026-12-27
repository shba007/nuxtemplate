<p align="center">
  <img src="./public/logo.svg" alt="NuxTemplate Logo" width="80" height="80" />
</p>

<h1 align="center">NuxTemplate</h1>

<p align="center">
  <strong>Universal Full-Stack Application Template powered by Nuxt 4, TypeScript, Tailwind CSS, Drizzle ORM, and Tauri 2</strong>
</p>

<p align="center">
  <a href="https://github.com/shba007/nuxtemplate/releases"><img src="https://img.shields.io/github/v/release/shba007/nuxtemplate?style=flat-square&color=000000" alt="GitHub Release" /></a>
  <a href="https://github.com/shba007/nuxtemplate/actions/workflows/integrate.yml"><img src="https://img.shields.io/github/actions/workflow/status/shba007/nuxtemplate/integrate.yml?style=flat-square&label=CI" alt="CI Status" /></a>
  <a href="https://github.com/shba007/nuxtemplate/actions/workflows/deploy.yml"><img src="https://img.shields.io/github/actions/workflow/status/shba007/nuxtemplate/deploy.yml?style=flat-square&label=CD" alt="CD Status" /></a>
  <a href="./LICENSE"><img src="https://img.shields.io/github/license/shba007/nuxtemplate?style=flat-square&color=000000" alt="License: MIT" /></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Nuxt-4.7-000000?style=flat-square&logo=nuxt&logoColor=white" alt="Nuxt 4" />
  <img src="https://img.shields.io/badge/Tauri-2.13-000000?style=flat-square&logo=tauri&logoColor=white" alt="Tauri 2" />
  <img src="https://img.shields.io/badge/Bun-1.5-000000?style=flat-square&logo=bun&logoColor=white" alt="Bun" />
  <img src="https://img.shields.io/badge/Drizzle_ORM-0.45-000000?style=flat-square&logo=drizzle&logoColor=white" alt="Drizzle ORM" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-000000?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/TypeScript-6.0-000000?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
</p>

---

**NuxTemplate** is a starter template for shipping universal applications across **Web (SSR/Nitro)**, **Desktop (macOS ARM, Windows, Linux via Tauri 2)**, and **Mobile (Android)** from a single Vue 3 / Nuxt 4 codebase. It includes signed desktop auto-updates, an offline-capable PWA service worker with Web Push notifications, Google OAuth 2.0 + email OTP authentication, Drizzle ORM with SQLite/libSQL, an MCP tool server, and automated GitHub Actions CI/CD pipelines.

<p align="center">
  <img src="./public/preview/demo.gif" alt="NuxTemplate Demo" width="800" />
</p>

### Features

- **Cross-Platform Targets**: Ship simultaneously to Web (SSR/Nitro), Desktop (macOS Apple Silicon, Windows, Linux), and Mobile (Android APK & AAB).
- **Signed Auto-Updates**: Built-in `useAppUpdater` composable checking GitHub Releases with Minisign verification.
- **Offline PWA & Web Push**: Vite PWA v2 (`buildSW` with Workbox) caching strategy and Web Push subscription/send endpoints.
- **Authentication & User Sync**: Google OAuth 2.0 and two-step passwordless email OTP via `nuxt-auth-utils`, paired with Notion user profile sync.
- **Drizzle ORM (SQLite / libSQL)**: Type-safe schema, generated SQL migrations, and idempotent seed script via `@libsql/client`.
- **MCP Server Integration**: Built-in Model Context Protocol tool server powered by `@nuxtjs/mcp-toolkit` and Zod.

---

## Quick Start

1. **Scaffold or clone the template:**

   ```bash
   bunx giget@latest gh:shba007/nuxtemplate#main my-app
   cd my-app
   ```

2. **Install dependencies and configure environment:**

   ```bash
   bun install
   cp .env.example .env
   ```

3. **Start development:**

   | Target           | Command                    | Notes                                   |
   | :--------------- | :------------------------- | :-------------------------------------- |
   | Web (SSR)        | `bun run dev`              | Runs at `http://localhost:3000`         |
   | Desktop (Tauri)  | `bun run tauri:dev`        | Launches native window with HMR         |
   | Mobile (Android) | `bun run tauri:dev:mobile` | Runs on connected device or emulator    |
   | Database Push    | `bun run db:push`          | Applies Drizzle schema to SQLite/libSQL |

---

## Project Customization

When starting a new project from this template, replace the following identifiers:

| File                           | Target Fields / Keys                                                              | Purpose                                                  |
| :----------------------------- | :-------------------------------------------------------------------------------- | :------------------------------------------------------- |
| `package.json`                 | `name`, `description`, `author`, `repository.url`, `docker:build`, `docker:start` | Package metadata and Docker image tag                    |
| `nuxt.config.ts`               | `site.name`, `site.url`, `mcp.name`, `pwa.manifest`                               | SEO metadata, MCP server name, and PWA manifest          |
| `tailwind.config.ts`           | `theme.fontFamily`, `theme.colors`                                                | Brand typography and color tokens                        |
| `public/logo.svg`              | Canonical vector mark                                                             | Sole source of truth; sync all derived icons after edits |
| `src-tauri/Cargo.toml`         | `[package]` `name`, `description`, `authors`, `repository`                        | Rust crate metadata                                      |
| `src-tauri/tauri.conf.json`    | `productName`, `identifier`, `app.windows[0].title`, `plugins.updater`            | Bundle ID, window title, and updater endpoints/pubkey    |
| `.github/workflows/deploy.yml` | Android `asset_name` entries                                                      | Release artifact filenames (`.apk` / `.aab`)             |

Generate all desktop, iOS, and Android icons from `public/logo.svg`:

```bash
bunx @tauri-apps/cli icon ./public/logo.svg
cp ./src-tauri/icons/icon.ico ./public/favicon.ico
```

---

## Programmatic API

### `useAppUpdater(options?: UseAppUpdaterOptions)`

Checks for, downloads, and installs signed Tauri desktop updates via `@tauri-apps/plugin-updater`.

```ts
const { isChecking, updateAvailable, progress, version, checkForUpdates, downloadAndInstall } = useAppUpdater({
  checkOnStartup: true,
  autoInstall: false,
})
```

| Option / Return                | Type                  | Default / Description                                           |
| :----------------------------- | :-------------------- | :-------------------------------------------------------------- |
| `checkOnStartup`               | `boolean`             | `true` — triggers update check on mount                         |
| `autoInstall`                  | `boolean`             | `false` — downloads and relaunches automatically when available |
| `isChecking` / `isDownloading` | `Ref<boolean>`        | Active update request state                                     |
| `updateAvailable`              | `Ref<boolean>`        | Whether a newer signed release was found                        |
| `progress`                     | `Ref<number>`         | Download percentage (`0`–`100`)                                 |
| `version` / `releaseNotes`     | `Ref<string \| null>` | Remote release version and notes                                |
| `error`                        | `Ref<string \| null>` | Last updater error message                                      |

### Server Endpoints

| Endpoint                                 |  Method  |   Auth   | Purpose                                           |
| :--------------------------------------- | :------: | :------: | :------------------------------------------------ |
| `/api/health`                            |  `GET`   |  Public  | Returns `{ status, version, buildTime, node }`    |
| `/auth/google`                           |  `GET`   |  Public  | Google OAuth 2.0 callback & session creation      |
| `/auth/email`                            |  `POST`  |  Public  | Two-step email OTP generation & verification      |
| `/api/user`                              |  `POST`  | Required | Updates user profile in Notion (`userFormSchema`) |
| `/api/notification/push/subscribe`       |  `POST`  |  Public  | Stores a browser `PushSubscription`               |
| `/api/notification/push/send`            |  `POST`  | Internal | Broadcasts push notification to all subscribers   |
| `/api/notification/push/:id/send`        |  `POST`  | Internal | Sends push notification to one subscription ID    |
| `/api/notification/push/:id/unsubscribe` | `DELETE` |  Public  | Deletes a stored push subscription                |
| `/api/__sitemap__/urls`                  |  `GET`   |  Public  | Dynamic sitemap provider for `@nuxtjs/seo`        |
| `/mcp`                                   |  `POST`  |  Public  | MCP server exposing the `test` tool               |

### Postman Workspace

`postman/` holds the API collections, environments, spec, mock, dataset, and MCP toolset. Open the repository folder in Postman, or run the collection with the Postman CLI:

```bash
postman collection run "./postman/collections/RESTful API" --environment "./postman/environments/Development.environment.yaml"
```

See [`WORKSPACE-README.md`](./postman/documents/WORKSPACE-README.md) before running the sign-in and push requests, because they can reach real users and services.

---

## Code Signing & Release Setup

### Desktop Updater (Minisign)

1. Generate keypair: `bunx @tauri-apps/cli signer generate -w ./src-tauri/app-sign.key`
2. Paste the public key into `src-tauri/tauri.conf.json` under `plugins.updater.pubkey`.
3. Add `TAURI_SIGNING_PRIVATE_KEY` and `TAURI_SIGNING_PRIVATE_KEY_PASSWORD` to GitHub repository secrets.

### Android Release Keystore

1. Generate keystore: `cd src-tauri/gen/android && keytool -genkey -v -keystore release-keystore.jks -keyalg RSA -keysize 2048 -validity 10000 -alias release-key`
2. Base64-encode `release-keystore.jks` into `ANDROID_KEY_BASE64`, and set `ANDROID_KEY_ALIAS` and `ANDROID_KEY_PASSWORD`.
3. For local Android builds, create `src-tauri/gen/android/keystore.properties` with `keyAlias`, `password`, and `storeFile=../release-keystore.jks`.

### GitHub Actions Secrets & Variables

| Name                                 |   Type   | Description                                         |
| :----------------------------------- | :------: | :-------------------------------------------------- |
| `USERNAME`                           | Variable | Container registry username                         |
| `SITE_URL`                           | Variable | Production site URL passed to Docker & Tauri builds |
| `DATABASE_URL`                       | Variable | Database connection string for CI                   |
| `GH_PAT`                             |  Secret  | GitHub token for release creation                   |
| `TAURI_SIGNING_PRIVATE_KEY`          |  Secret  | Minisign private key for desktop updater bundles    |
| `TAURI_SIGNING_PRIVATE_KEY_PASSWORD` |  Secret  | Passphrase for the Minisign private key             |
| `ANDROID_KEY_ALIAS`                  |  Secret  | Alias inside `release-keystore.jks`                 |
| `ANDROID_KEY_PASSWORD`               |  Secret  | Keystore password                                   |
| `ANDROID_KEY_BASE64`                 |  Secret  | Base64-encoded `release-keystore.jks`               |

---

## Docker Deployment

### Environment Setup

Copy `.env.example` to `.env` and populate values (generate `NUXT_APP_SECRET` with `openssl rand -base64 32`):

| Variable                                  | Required | Description                                             |
| :---------------------------------------- | :------: | :------------------------------------------------------ |
| `NODE_ENV`                                |   Yes    | Runtime environment (`development` \| `production`)     |
| `NUXT_PUBLIC_SITE_URL`                    |   Yes    | Canonical public URL                                    |
| `NUXT_APP_SECRET`                         |   Yes    | ≥ 32-char secret for session sealing & OG image signing |
| `NUXT_OAUTH_GOOGLE_CLIENT_ID`             | Optional | Google OAuth Client ID                                  |
| `NUXT_OAUTH_GOOGLE_CLIENT_SECRET`         | Optional | Google OAuth Client Secret                              |
| `NUXT_OAUTH_GOOGLE_REDIRECT_URL`          | Optional | Authorized OAuth redirect URL                           |
| `DATABASE_URL`                            |   Yes    | Drizzle/libSQL connection string (e.g. `file:./dev.db`) |
| `NOTION_API_KEY`                          | Optional | Notion integration token                                |
| `NUXT_PRIVATE_NOTION_DB_ID`               | Optional | Target Notion database ID mapping                       |
| `NUXT_PRIVATE_EMAIL_API_URL`              | Optional | External email API endpoint for OTP dispatch            |
| `NUXT_PRIVATE_EMAIL_API_KEY`              | Optional | Bearer token for the email API                          |
| `NUXT_PUBLIC_VAPID_KEY`                   | Optional | Public VAPID key for Web Push                           |
| `NUXT_PRIVATE_VAPID_KEY`                  | Optional | Private VAPID key for signing Web Push payloads         |
| `NUXT_PRIVATE_VAPID_SUBJECT`              | Optional | `mailto:` VAPID subject address                         |
| `NUXT_PRIVATE_SERVER_VALIDATION_KEY`      | Optional | Bearer token for push sends; refused when it is empty   |
| `NUXT_PUBLIC_SCRIPTS_GOOGLE_ANALYTICS_ID` | Optional | Google Analytics Measurement ID                         |

### Local Build & Test (`docker-compose.yml`)

```bash
# Validate both compose files with zero missing-var warnings
docker compose --env-file .env.example config --quiet
docker compose --env-file .env.example -f docker-compose.prod.yml config --quiet

# Build and start locally on http://localhost:4000
docker compose up -d --build
docker compose ps
curl http://localhost:4000/api/health
```

### Production Swarm Stack (`docker-compose.prod.yml`)

> [!NOTE]
> Docker Swarm ignores `.env` files — export your environment variables into the shell before deploying.

```bash
docker swarm init --advertise-addr <MANAGER-IP>
mkdir -p /root/nuxtemplate/.data
chown -R 1000:1000 /root/nuxtemplate/.data
set -a; source .env; set +a
docker stack deploy --compose-file docker-compose.prod.yml nuxtemplate
```

- **Builder stage**: Installs Node 24 alongside Bun in `oven/bun:1-alpine`, runs `bun install --frozen-lockfile --ignore-scripts`, declares `ARG SITE_URL`, and builds with `NITRO_PRESET=bun` under Node.
- **Non-root runner**: Runs as `USER bun` with `COPY --from=builder --chown=bun:bun /app/.output ./.output` and a built-in `HEALTHCHECK` against `http://127.0.0.1:3000/api/health`.
- **Persistent data**: `/app/.data` stores sign-in codes and push subscriptions; it is the `app-data` volume locally and `/root/nuxtemplate/.data` (owned by UID 1000) in production.
- **Explicit env mapping**: Both Compose files map every required key explicitly via `${VAR}` (no `env_file:` or `:-` defaults).

---

<details>
<summary><strong>Local Development &amp; Architecture Notes</strong></summary>

- **Requirements**: Bun `>= 1.5.0`, Node.js `^22.11.0 || ^24.14.0`, and Rust (`edition = "2024"`) for Tauri builds.
- **Directory Layout**:
  - `app/` — Nuxt 4 UI layer (`pages/`, `components/`, `composables/`, `middleware/`, `plugins/`, `assets/icons/`).
  - `server/` — Nitro API routes, auth handlers, MCP tools, Drizzle `database/` schema/migrations/seed, and `utils/`.
  - `shared/` — Shared Zod schemas and universal utilities.
  - `public/` — Static assets, canonical `logo.svg`, generated `pwa/` icons & screenshots, `preview/` media, and service worker source.
  - `postman/` — Postman collections, environments, spec, mock, dataset, and MCP toolset.
  - `src-tauri/` — Tauri 2 desktop and Android configuration, capabilities, and generated icons.
- **Git Hooks & Code Style**: Husky runs Betterleaks secret scanning, Oxlint, Oxfmt (via Vite-Plus), and Commitlint (Conventional Commits) on commit.

</details>

---

## License

Published under the [MIT](./LICENSE) license.

<br>

<a href="https://github.com/shba007/nuxtemplate/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=shba007/nuxtemplate" alt="Contributors" />
</a>