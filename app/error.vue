<template>
  <div class="min-h-screen flex flex-col items-center justify-center bg-[#0d0d12] text-gray-100 px-6 text-center">
    <div class="max-w-md w-full space-y-6 p-8 rounded-2xl bg-[#13131a] border border-[#A033ED]/40 shadow-2xl relative overflow-hidden">
      
      <!-- Background Glow Effect -->
      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-[#A033ED]/10 rounded-full blur-3xl pointer-events-none" aria-hidden="true"></div>

      <!-- Error Code Badge -->
      <div class="inline-flex items-center px-3 py-1 rounded-full bg-[#A033ED]/20 border border-[#A033ED]/40 text-purple-300 text-xs font-semibold uppercase tracking-wider">
        Error {{ statusCode }}
      </div>

      <!-- Heading & Description -->
      <div class="space-y-2">
        <h1 class="text-3xl font-extrabold tracking-tight text-white">
          <template v-if="isNotFound">Page Not Found <span aria-hidden="true">🌸</span></template>
          <template v-else>Something Went Wrong</template>
        </h1>
        <p class="text-sm text-gray-400">
          {{ description }}
        </p>
      </div>

      <!-- Primary Action -->
      <div class="pt-2">
        <button 
          type="button"
          @click="goTo('/')"
          class="w-full px-5 py-3 rounded-xl bg-[#A033ED] hover:bg-[#8e2cd4] text-white font-semibold text-sm transition-all shadow-lg shadow-[#A033ED]/30 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#13131a]"
        >
          Back to Home <span aria-hidden="true">🚪</span>
        </button>
      </div>

      <!-- Helpful next steps (this page renders without the site header, so offer a way back in) -->
      <nav aria-label="Helpful links" class="pt-2 border-t border-gray-800 space-y-3">
        <p class="text-xs font-semibold uppercase tracking-wider text-purple-300 pt-4">Or try one of these</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            @click="goTo('/creators')"
            class="px-4 py-2.5 rounded-xl border border-[#A033ED]/60 text-purple-200 hover:bg-[#A033ED]/15 font-semibold text-sm transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#13131a]"
          >
            Meet Our Creators
          </button>
          <button
            type="button"
            @click="goTo('/community')"
            class="px-4 py-2.5 rounded-xl border border-[#A033ED]/60 text-purple-200 hover:bg-[#A033ED]/15 font-semibold text-sm transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#13131a]"
          >
            Community Hub
          </button>
        </div>
        <a
          href="https://discord.gg/3dSeCq47nc"
          target="_blank"
          rel="noopener noreferrer"
          class="block w-full px-4 py-2.5 rounded-xl border border-[#A033ED]/60 text-purple-200 hover:bg-[#A033ED]/15 font-semibold text-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#13131a]"
        >
          {{ isNotFound ? 'Join Our Discord' : 'Let Us Know on Discord' }}
          <span class="sr-only">(opens in a new tab)</span>
        </a>
      </nav>

    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  error: Object
})

const statusCode = computed(() => props.error?.statusCode || 500)
const isNotFound = computed(() => statusCode.value === 404)

// Only show the error's own message for client errors (4xx); server errors get a
// friendly generic line instead of internal details.
const description = computed(() => {
  if (isNotFound.value) {
    return "Oops! The page you're looking for doesn't exist or has been moved."
  }
  if (statusCode.value < 500 && props.error?.message) {
    return props.error.message
  }
  return 'An unexpected error occurred on our end. Please try again in a moment.'
})

useHead({
  title: computed(() => (isNotFound.value ? 'Page Not Found' : 'Something Went Wrong') + ' | Lyra Social Group'),
  meta: [{ name: 'robots', content: 'noindex, follow' }]
})

const goTo = (path) => {
  clearError({ redirect: path })
}
</script>
