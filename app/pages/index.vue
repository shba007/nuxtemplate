<script setup lang="ts">
const title = `NuxTemplate`
const description = `Nuxt + Typescript + Tailwind + Tauri Template`

const {
  public: { siteUrl },
} = useRuntimeConfig()
const imageUrl = `${siteUrl}/preview/landscape-1.png`

useSeoMeta({
  title,
  ogTitle: title,
  twitterTitle: title,
  description,
  ogDescription: description,
  twitterDescription: description,
  ogImage: imageUrl,
  twitterImage: imageUrl,
  ogUrl: siteUrl,
})

useSchemaOrg([
  defineBreadcrumb({
    itemListElement: [{ name: 'Home', item: '/' }],
  }),
])

const { user, session } = useUserSession()
const colorMode = useColorMode()

function toggleColorMode() {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}

const loggedInDate = computed(() => {
  const s = session.value as Record<string, unknown> | null
  const raw = s?.loggedInAt ?? s?.logged_at
  if (!raw) return null
  const d = new Date(raw as string | number)
  return Number.isNaN(d.getTime()) ? null : d.toLocaleString()
})
</script>

<template>
  <div class="relative flex min-h-screen flex-col bg-white text-black dark:bg-black dark:text-white">
    <!-- Subtle architectural grid -->
    <div
      aria-hidden="true"
      class="pointer-events-none fixed inset-0 bg-[linear-gradient(rgba(0,0,0,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.04)_1px,transparent_1px)] bg-[size:48px_48px] dark:bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)]" />

    <!-- Header -->
    <header class="relative z-10 border-b border-black/10 bg-white/80 backdrop-blur-sm dark:border-white/15 dark:bg-black/80">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <NuxtLink to="/" class="inline-flex items-center gap-3 text-base font-bold tracking-tight">
          <img src="/logo.svg" alt="NuxTemplate" width="28" height="28" class="shrink-0 dark:invert" />
          <span>NuxTemplate</span>
        </NuxtLink>

        <div class="flex items-center gap-2">
          <span class="hidden rounded-sm border border-black/15 px-2 py-0.5 text-xs font-semibold dark:border-white/20 sm:inline-block">v0.2.16</span>
          <button
            type="button"
            :aria-label="colorMode.value === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
            :title="colorMode.value === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
            class="inline-flex size-8 items-center justify-center rounded-md border border-black/15 transition-colors hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-black dark:border-white/20 dark:hover:bg-neutral-900 dark:focus:ring-white"
            @click="toggleColorMode">
            <!-- Sun (shown in dark mode) -->
            <svg v-if="colorMode.value === 'dark'" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="size-4 shrink-0">
              <path
                d="M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Zm0-16a1 1 0 0 1 1 1v1a1 1 0 1 1-2 0V3a1 1 0 0 1 1-1Zm0 18a1 1 0 0 1 1 1v1a1 1 0 1 1-2 0v-1a1 1 0 0 1 1-1ZM4.22 4.22a1 1 0 0 1 1.42 0l.7.7a1 1 0 0 1-1.41 1.42l-.7-.71a1 1 0 0 1 0-1.41Zm13.44 13.44a1 1 0 0 1 1.41 0l.71.7a1 1 0 0 1-1.42 1.42l-.7-.71a1 1 0 0 1 0-1.41ZM2 12a1 1 0 0 1 1-1h1a1 1 0 1 1 0 2H3a1 1 0 0 1-1-1Zm18 0a1 1 0 0 1 1-1h1a1 1 0 1 1 0 2h-1a1 1 0 0 1-1-1ZM4.22 19.78a1 1 0 0 1 0-1.42l.71-.7a1 1 0 1 1 1.41 1.41l-.7.71a1 1 0 0 1-1.42 0ZM17.66 6.34a1 1 0 0 1 0-1.41l.7-.71a1 1 0 1 1 1.42 1.42l-.71.7a1 1 0 0 1-1.41 0Z" />
            </svg>
            <!-- Moon (shown in light mode) -->
            <svg v-else viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="size-4 shrink-0">
              <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z" />
            </svg>
          </button>
          <AuthState>
            <template #default="{ loggedIn, clear }">
              <button
                v-if="loggedIn"
                type="button"
                class="rounded-md border border-black/15 px-3 py-1.5 text-xs font-semibold transition-colors hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-black dark:border-white/20 dark:hover:bg-neutral-900 dark:focus:ring-white"
                @click="clear">
                Sign Out
              </button>
              <NuxtLink
                v-else
                to="/auth/signin"
                class="rounded-md bg-black px-3 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-85 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 dark:bg-white dark:text-black dark:focus:ring-white dark:focus:ring-offset-black">
                Sign In
              </NuxtLink>
            </template>
            <template #placeholder>
              <span class="rounded-md border border-black/15 px-3 py-1.5 text-xs font-medium opacity-50 dark:border-white/20">Loading</span>
            </template>
          </AuthState>
        </div>
      </div>
    </header>

    <!-- Main Hero -->
    <main class="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center px-6 py-16">
      <div class="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <!-- Left Copy -->
        <div class="lg:col-span-7">
          <div class="mb-5 inline-flex items-center gap-2 rounded-full border border-black/20 px-3 py-1 text-xs font-semibold dark:border-white/25">
            <span class="size-1.5 rounded-full bg-black dark:bg-white" aria-hidden="true" />
            <span>Universal Starter Template</span>
          </div>

          <h1 class="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Ship to <span class="text-neutral-500 dark:text-neutral-400">Web, Desktop &amp; Mobile</span> from one codebase</h1>

          <p class="mt-5 max-w-xl text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
            Production-ready Nuxt 4, TypeScript, Tailwind CSS, Drizzle ORM, PWA Web Push notifications, MCP tool server, and Tauri 2 signed auto-updates wired out of the box.
          </p>

          <AuthState>
            <template #default="{ loggedIn, clear }">
              <div v-if="loggedIn && user" class="mt-8 rounded-lg border border-black/15 bg-neutral-50 p-5 dark:border-white/20 dark:bg-neutral-950">
                <p class="text-sm font-semibold">Signed in as {{ user.name || user.email }}</p>
                <p v-if="loggedInDate" class="mt-1 text-xs text-neutral-600 dark:text-neutral-400">Session started {{ loggedInDate }}</p>
                <div class="mt-4 flex flex-wrap gap-2">
                  <NuxtLink to="/auth/signup" class="rounded-md bg-black px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-85 dark:bg-white dark:text-black">
                    Edit Profile
                  </NuxtLink>
                  <button
                    type="button"
                    class="rounded-md border border-black/20 px-4 py-2 text-sm font-semibold transition-colors hover:bg-neutral-100 dark:border-white/25 dark:hover:bg-neutral-900"
                    @click="clear">
                    Sign Out
                  </button>
                </div>
              </div>

              <div v-else class="mt-8 flex flex-wrap items-center gap-3">
                <NuxtLink
                  to="/auth/signin"
                  class="rounded-md bg-black px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-85 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 dark:bg-white dark:text-black dark:focus:ring-white dark:focus:ring-offset-black">
                  Get Started
                </NuxtLink>
                <NuxtLink
                  to="/auth/signup"
                  class="rounded-md border border-black/20 px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-black dark:border-white/25 dark:hover:bg-neutral-900 dark:focus:ring-white">
                  Profile Setup
                </NuxtLink>
              </div>
            </template>
            <template #placeholder>
              <div class="mt-8 h-10 w-40 rounded-md border border-black/10 bg-neutral-100 dark:border-white/10 dark:bg-neutral-900" />
            </template>
          </AuthState>

          <div class="mt-8 flex flex-wrap gap-2">
            <span class="inline-flex items-center gap-1.5 rounded-sm border border-black/15 px-2.5 py-1 text-xs font-medium dark:border-white/20">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="size-3.5 shrink-0">
                <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z" />
              </svg>
              Bun Runtime
            </span>
            <span class="inline-flex items-center gap-1.5 rounded-sm border border-black/15 px-2.5 py-1 text-xs font-medium dark:border-white/20">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="size-3.5 shrink-0">
                <path
                  d="M12 3C7.58 3 4 4.79 4 7s3.58 4 8 4 8-1.79 8-4-3.58-4-8-4Zm8 7.5c0 1.93-3.58 3.5-8 3.5s-8-1.57-8-3.5v3C4 15.43 7.58 17 12 17s8-1.57 8-3.5v-3Zm0 5c0 1.93-3.58 3.5-8 3.5s-8-1.57-8-3.5v3C4 20.43 7.58 22 12 22s8-1.57 8-3.5v-3Z" />
              </svg>
              Drizzle ORM
            </span>
            <span class="inline-flex items-center gap-1.5 rounded-sm border border-black/15 px-2.5 py-1 text-xs font-medium dark:border-white/20">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="size-3.5 shrink-0">
                <path d="M12 2 4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3Z" />
              </svg>
              OAuth + OTP
            </span>
            <span class="inline-flex items-center gap-1.5 rounded-sm border border-black/15 px-2.5 py-1 text-xs font-medium dark:border-white/20">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="size-3.5 shrink-0">
                <path d="M12 2a6 6 0 0 0-6 6v3.586l-1.707 1.707A1 1 0 0 0 5 15h14a1 1 0 0 0 .707-1.707L18 11.586V8a6 6 0 0 0-6-6Zm0 20a3 3 0 0 0 2.816-2H9.184A3 3 0 0 0 12 22Z" />
              </svg>
              Web Push
            </span>
          </div>
        </div>

        <!-- Right Spec Card -->
        <div class="rounded-lg border border-black/15 bg-white p-6 dark:border-white/20 dark:bg-black lg:col-span-5">
          <div class="flex items-center gap-4 border-b border-black/10 pb-5 dark:border-white/15">
            <img src="/logo.svg" alt="NuxTemplate mark" width="52" height="52" class="shrink-0 dark:invert" />
            <div>
              <h2 class="text-lg font-bold tracking-tight">NuxTemplate</h2>
              <p class="text-xs text-neutral-600 dark:text-neutral-400">Single-source branding &amp; builds</p>
            </div>
          </div>

          <div class="mt-5 grid grid-cols-2 gap-3">
            <div class="rounded-md border border-black/10 p-4 dark:border-white/15">
              <p class="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">Web &amp; Edge</p>
              <p class="mt-1.5 text-base font-bold">Nuxt 4.7</p>
              <p class="text-xs text-neutral-600 dark:text-neutral-400">Nitro + SSR</p>
            </div>
            <div class="rounded-md border border-black/10 p-4 dark:border-white/15">
              <p class="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">Native</p>
              <p class="mt-1.5 text-base font-bold">Tauri 2.13</p>
              <p class="text-xs text-neutral-600 dark:text-neutral-400">Signed Updates</p>
            </div>
            <div class="rounded-md border border-black/10 p-4 dark:border-white/15">
              <p class="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">Database</p>
              <p class="mt-1.5 text-base font-bold">Drizzle ORM</p>
              <p class="text-xs text-neutral-600 dark:text-neutral-400">SQLite / libSQL</p>
            </div>
            <div class="rounded-md border border-black/10 p-4 dark:border-white/15">
              <p class="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">Offline</p>
              <p class="mt-1.5 text-base font-bold">Vite PWA v2</p>
              <p class="text-xs text-neutral-600 dark:text-neutral-400">Workbox buildSW</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>
