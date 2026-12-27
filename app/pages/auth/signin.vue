<script setup lang="ts">
import type * as z from 'zod'

definePageMeta({
  layout: false,
  middleware: ['guest'],
})

type EmailFormSchema = z.infer<typeof emailFormSchema>

const { r$ } = useRegleSchema({ email: '', otp: undefined }, emailFormSchema)

function showError(field: keyof EmailFormSchema) {
  return r$[field]?.$dirty && r$[field].$error
}

const { status, data, error, execute } = useFetch('/auth/email', {
  method: 'POST',
  body: r$.$value,
  immediate: false,
  watch: false,
})

const isOTPSent = computed(() => Boolean(data.value?.isSuccess))

async function onEmailSignIn() {
  const { valid } = await r$.$validate()
  if (!valid || status.value === 'pending') return

  await execute()

  if (data.value?.navigateTo) window.location.href = data.value.navigateTo
}
</script>

<template>
  <div class="flex min-h-screen flex-col bg-white text-black dark:bg-black dark:text-white">
    <header class="border-b border-black/10 dark:border-white/15">
      <div class="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <NuxtLink to="/" class="inline-flex items-center gap-2.5 text-sm font-bold tracking-tight">
          <img src="/logo.svg" alt="NuxTemplate" width="24" height="24" class="shrink-0 dark:invert" />
          <span>NuxTemplate</span>
        </NuxtLink>
        <NuxtLink to="/" class="text-xs font-medium text-neutral-600 transition-colors hover:text-black dark:text-neutral-400 dark:hover:text-white"> Back to home </NuxtLink>
      </div>
    </header>

    <main class="flex flex-1 items-center justify-center px-5 py-12">
      <section class="flex w-full max-w-md flex-col gap-5 rounded-lg border border-black/15 bg-white p-6 dark:border-white/20 dark:bg-black" aria-labelledby="login-heading">
        <header class="flex items-center gap-3">
          <img src="/logo.svg" alt="" width="36" height="36" aria-hidden="true" class="shrink-0 dark:invert" />
          <div>
            <h1 id="login-heading" class="text-lg font-bold tracking-tight">Welcome to NuxTemplate</h1>
            <p class="text-xs text-neutral-600 dark:text-neutral-400">Sign in to your account</p>
          </div>
        </header>

        <!-- Google sign-in -->
        <!-- eslint-disable link-checker/valid-route -->
        <NuxtLink
          to="/auth/google"
          external
          class="flex w-full items-center justify-center gap-2 rounded-md border border-black/20 bg-white px-4 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 dark:border-white/25 dark:bg-black dark:text-white dark:hover:bg-neutral-900 dark:focus:ring-white dark:focus:ring-offset-black"
          aria-label="Sign in with Google">
          <!-- eslint-enable link-checker/valid-route -->
          <NuxtIcon name="local:google" class="text-[16px]" aria-hidden="true" />
          <span>Sign in with Google</span>
        </NuxtLink>

        <div class="flex items-center gap-3">
          <span class="h-px flex-1 bg-black/10 dark:bg-white/15" />
          <span class="text-xs text-neutral-500">or</span>
          <span class="h-px flex-1 bg-black/10 dark:bg-white/15" />
        </div>

        <form class="flex flex-col gap-4" novalidate @submit.prevent="onEmailSignIn">
          <!-- Email field -->
          <div class="flex flex-col gap-1.5">
            <label for="email" class="text-xs font-semibold">Email</label>
            <input
              id="email"
              v-model="r$.$value.email"
              type="email"
              autocomplete="email"
              placeholder="you@example.com"
              :disabled="isOTPSent"
              class="w-full rounded-md border border-black/20 bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-neutral-400 focus:border-black focus:outline-none focus:ring-1 focus:ring-black disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/25 dark:bg-black dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-white dark:focus:ring-white"
              :aria-invalid="showError('email') ? 'true' : 'false'" />
            <p v-if="showError('email')" class="text-xs text-alert-500">{{ r$.email.$errors[0] }}</p>
          </div>

          <!-- OTP field -->
          <div v-if="isOTPSent" class="flex flex-col gap-1.5">
            <label for="otp" class="text-xs font-semibold">One-Time Passcode (OTP)</label>
            <input
              id="otp"
              v-model="r$.$value.otp"
              type="password"
              autocomplete="one-time-code"
              placeholder="Enter 8-character code"
              class="w-full rounded-md border border-black/20 bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-neutral-400 focus:border-black focus:outline-none focus:ring-1 focus:ring-black dark:border-white/25 dark:bg-black dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-white dark:focus:ring-white"
              :aria-invalid="showError('otp') ? 'true' : 'false'" />
            <p v-if="showError('otp') || error" class="text-xs text-alert-500">
              {{ r$.otp?.$errors?.[0] || error?.message }}
            </p>
          </div>

          <button
            type="submit"
            :disabled="status === 'pending'"
            class="flex w-full items-center justify-center gap-2 rounded-md bg-black px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-85 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white dark:text-black dark:focus:ring-white dark:focus:ring-offset-black">
            <NuxtIcon v-if="status === 'pending'" name="local:loader" class="text-[18px]" aria-hidden="true" />
            <span>{{ isOTPSent ? 'Verify & Sign In' : 'Continue with Email' }}</span>
          </button>
        </form>

        <p class="text-center text-xs text-neutral-500">
          By continuing, you agree to our
          <!-- eslint-disable-next-line link-checker/valid-route -->
          <NuxtLink to="/terms" class="underline hover:text-black dark:hover:text-white">Terms</NuxtLink>
          and
          <!-- eslint-disable-next-line link-checker/valid-route -->
          <NuxtLink to="/privacy" class="underline hover:text-black dark:hover:text-white">Privacy Policy</NuxtLink>.
        </p>
      </section>
    </main>
  </div>
</template>
