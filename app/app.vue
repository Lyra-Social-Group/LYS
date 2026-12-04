<script setup>
const siteUrl = 'https://lyrasocialgroup.tech'
const route = useRoute()

const canonicalUrl = computed(() => {
  const path = routePath(route.path)
  return `${siteUrl}${path}`
})

function routePath(path) {
  if (!path || path === '/') {
    return '/'
  }
  return path.endsWith('/') ? path.slice(0, -1) : path
}

useSeoMeta({
  ogUrl: canonicalUrl
})

useHead({
  link: [
    { rel: 'canonical', href: canonicalUrl }
  ]
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
