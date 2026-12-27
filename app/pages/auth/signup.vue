<script setup lang="ts">
import type { z } from 'zod'

definePageMeta({
  layout: false,
  middleware: ['guest'],
})

type UserFormData = z.infer<typeof userFormSchema>

const { r$ } = useRegleSchema(
  {
    name: '',
    dob: '',
    gender: 'male',
    phone: '',
  },
  userFormSchema
)

function showError(field: keyof UserFormData) {
  return r$[field].$dirty && r$[field].$error
}

const { status, error, execute } = useFetch('/api/user', {
  method: 'POST',
  body: r$.$value,
  immediate: false,
  watch: false,
})

async function onSubmit() {
  const { valid } = await r$.$validate()
  if (!valid || status.value === 'pending') return

  await execute()

  if (status.value === 'success') {
    await navigateTo('/')
  }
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
      <section class="flex w-full max-w-2xl flex-col gap-6 rounded-lg border border-black/15 bg-white p-6 dark:border-white/20 dark:bg-black" aria-labelledby="signup-heading">
        <header class="flex items-center justify-between gap-4 border-b border-black/10 pb-4 dark:border-white/15">
          <div class="flex items-center gap-3">
            <img src="/logo.svg" alt="" width="36" height="36" aria-hidden="true" class="shrink-0 dark:invert" />
            <div>
              <h1 id="signup-heading" class="text-lg font-bold tracking-tight">Complete your profile</h1>
              <p class="text-xs text-neutral-600 dark:text-neutral-400">Fill out your details to continue</p>
            </div>
          </div>
          <span class="rounded-full bg-black px-2.5 py-1 text-[11px] font-semibold text-white dark:bg-white dark:text-black">Step 2 of 2</span>
        </header>

        <form class="flex flex-col gap-5" novalidate @submit.prevent="onSubmit">
          <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
            <!-- Name -->
            <div class="flex flex-col gap-1.5">
              <label for="name" class="text-xs font-semibold after:ml-0.5 after:text-alert-500 after:content-['*']">Full name</label>
              <input
                id="name"
                v-model="r$.$value.name"
                type="text"
                autocomplete="name"
                placeholder="Your full name"
                class="w-full rounded-md border border-black/20 bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-neutral-400 focus:border-black focus:outline-none focus:ring-1 focus:ring-black dark:border-white/25 dark:bg-black dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-white dark:focus:ring-white"
                :aria-invalid="showError('name') ? 'true' : 'false'" />
              <p v-if="showError('name')" class="text-xs text-alert-500">{{ r$.name.$errors[0] }}</p>
            </div>

            <!-- DOB -->
            <div class="flex flex-col gap-1.5">
              <label for="dob" class="text-xs font-semibold after:ml-0.5 after:text-alert-500 after:content-['*']">Date of birth</label>
              <input
                id="dob"
                v-model="r$.$value.dob"
                type="date"
                class="w-full rounded-md border border-black/20 bg-white px-3.5 py-2.5 text-sm text-black focus:border-black focus:outline-none focus:ring-1 focus:ring-black dark:border-white/25 dark:bg-black dark:text-white dark:focus:border-white dark:focus:ring-white"
                :aria-invalid="showError('dob') ? 'true' : 'false'" />
              <p v-if="showError('dob')" class="text-xs text-alert-500">{{ r$.dob.$errors[0] }}</p>
            </div>

            <!-- Gender -->
            <fieldset class="flex flex-col gap-1.5">
              <legend class="text-xs font-semibold after:ml-0.5 after:text-alert-500 after:content-['*']">Gender</legend>
              <div class="grid grid-cols-3 gap-2">
                <label
                  v-for="option in ['male', 'female', 'other']"
                  :key="option"
                  class="flex cursor-pointer items-center justify-center rounded-md border px-3 py-2.5 text-xs font-semibold capitalize transition-colors"
                  :class="
                    r$.$value.gender === option
                      ? 'border-black bg-black text-white dark:border-white dark:bg-white dark:text-black'
                      : 'border-black/20 text-neutral-600 hover:bg-neutral-100 dark:border-white/25 dark:text-neutral-400 dark:hover:bg-neutral-900'
                  ">
                  <input v-model="r$.$value.gender" type="radio" :value="option" class="sr-only" />
                  <span>{{ option }}</span>
                </label>
              </div>
              <p v-if="showError('gender')" class="text-xs text-alert-500">{{ r$.gender.$errors[0] }}</p>
            </fieldset>

            <!-- Phone -->
            <div class="flex flex-col gap-1.5">
              <label for="phone" class="text-xs font-semibold after:ml-0.5 after:text-alert-500 after:content-['*']">Phone</label>
              <input
                id="phone"
                v-model="r$.$value.phone"
                type="tel"
                inputmode="tel"
                placeholder="+1 415 555 0198"
                class="w-full rounded-md border border-black/20 bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-neutral-400 focus:border-black focus:outline-none focus:ring-1 focus:ring-black dark:border-white/25 dark:bg-black dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-white dark:focus:ring-white"
                :aria-invalid="showError('phone') ? 'true' : 'false'" />
              <p v-if="showError('phone')" class="text-xs text-alert-500">{{ r$.phone.$errors[0] }}</p>
            </div>
          </div>

          <p v-if="error" class="text-xs text-alert-500">{{ error.message }}</p>

          <div class="flex items-center justify-end border-t border-black/10 pt-4 dark:border-white/15">
            <button
              type="submit"
              :disabled="status === 'pending'"
              class="inline-flex items-center justify-center gap-2 rounded-md bg-black px-6 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-85 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white dark:text-black dark:focus:ring-white dark:focus:ring-offset-black">
              <NuxtIcon v-if="status === 'pending'" name="local:loader" class="text-[18px]" aria-hidden="true" />
              <span>Save &amp; Continue</span>
            </button>
          </div>
        </form>
      </section>
    </main>
  </div>
</template>
