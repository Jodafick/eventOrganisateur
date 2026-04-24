<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

const props = defineProps({
  to: { type: [String, Object], required: true },
  label: { type: String, required: true },
  icon: { type: String, default: '' },
  exact: { type: Boolean, default: false },
  badge: { type: [String, Number], default: '' },
  collapsed: { type: Boolean, default: false },
})

const route = useRoute()

const isActive = computed(() => {
  const target = typeof props.to === 'string' ? props.to : props.to.path
  if (!target) return false
  if (props.exact || target === '/') return route.path === target
  return route.path === target || route.path.startsWith(`${target}/`)
})
</script>

<template>
  <RouterLink
    :to="to"
    :title="collapsed ? label : undefined"
    class="group flex items-center gap-3 rounded-lg px-3 h-10 transition border"
    :class="[
      isActive
        ? 'bg-accent/10 text-accent border-accent/30'
        : 'text-txt hover:bg-surface-2 border-transparent',
      collapsed ? 'justify-center px-0' : '',
    ]"
  >
    <span class="text-base leading-none shrink-0" :class="isActive ? 'opacity-100' : 'opacity-70'">{{ icon }}</span>
    <span v-if="!collapsed" class="text-sm font-semibold truncate flex-1">{{ label }}</span>
    <span
      v-if="!collapsed && badge"
      class="px-1.5 py-0.5 rounded-md border text-[10px] font-black tabular-nums"
      :class="isActive ? 'border-accent/40 text-accent bg-accent/10' : 'border-border text-txt-2 bg-surface-2'"
    >{{ badge }}</span>
  </RouterLink>
</template>
