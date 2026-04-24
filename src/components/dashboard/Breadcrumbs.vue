<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const routes = router.getRoutes()

const crumbs = computed(() => {
  const trail = []
  const meta = route.meta || {}

  if (route.name !== 'dashboard') {
    trail.push({ to: '/', label: 'Dashboard' })
  }

  if (meta.parent) {
    const parent = routes.find((r) => r.name === meta.parent)
    if (parent) {
      trail.push({ to: parent.path, label: parent.meta?.label || parent.name })
    }
  }

  trail.push({ to: route.fullPath, label: meta.label || 'Page', current: true })
  return trail
})
</script>

<template>
  <nav aria-label="Fil d’Ariane" class="flex items-center gap-2 text-[12px] font-semibold text-txt-2 min-w-0 overflow-hidden">
    <template v-for="(c, i) in crumbs" :key="c.to + i">
      <span v-if="i > 0" class="opacity-60">/</span>
      <span v-if="c.current" class="truncate text-txt">{{ c.label }}</span>
      <RouterLink v-else :to="c.to" class="truncate hover:text-accent transition">{{ c.label }}</RouterLink>
    </template>
  </nav>
</template>
