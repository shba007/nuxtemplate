<script setup lang="ts">
import iconLogo from '~/assets/icons/logo.svg'

const { $pwa } = useNuxtApp()
const { proxy: gaProxy } = useScriptGoogleAnalytics()

function onInstall() {
  gaProxy.gtag('event', 'install')
  $pwa?.install()
}
</script>

<template>
  <div v-if="$pwa?.showInstallPrompt && !$pwa?.offlineReady && !$pwa?.needRefresh" class="fixed bottom-4 left-1/2 z-50 -translate-x-1/2" role="alert">
    <button
      type="button"
      aria-label="Install NuxTemplate app"
      title="Install NuxTemplate app"
      class="inline-flex items-center gap-2 rounded-full border border-black/15 bg-black px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 dark:border-white/20 dark:bg-white dark:text-black dark:hover:bg-neutral-200 dark:focus:ring-white dark:focus:ring-offset-black"
      @click="onInstall">
      <img :src="iconLogo" alt="" width="18" height="18" aria-hidden="true" class="shrink-0 dark:invert" />
      <span>Install App</span>
    </button>
  </div>
</template>
