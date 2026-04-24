<script setup>
defineProps({
  label: { type: String, required: true },
  value: { type: [String, Number], required: true },
  sub: { type: String, default: '' },
  trend: { type: String, default: '' },
  tone: { type: String, default: 'default' },
})
</script>

<template>
  <div class="rounded-2xl border border-border bg-surface p-4 sm:p-5 min-w-0 overflow-hidden">
    <div class="flex items-center justify-between gap-2">
      <div class="text-[10px] sm:text-[11px] font-black uppercase tracking-[0.25em] text-txt-2 truncate">{{ label }}</div>
      <span
        v-if="trend"
        class="shrink-0 text-[10px] sm:text-[11px] font-black uppercase tracking-[0.2em]"
        :class="tone === 'success' ? 'text-success' : tone === 'danger' ? 'text-danger' : tone === 'warn' ? 'text-warn' : 'text-accent'"
      >{{ trend }}</span>
    </div>
    <div class="mt-2 text-xl sm:text-2xl lg:text-3xl font-black tracking-tight text-txt tabular-nums leading-tight break-words">
      {{ value }}
    </div>
    <div v-if="sub" class="mt-1 text-xs sm:text-sm text-txt-2 truncate">{{ sub }}</div>
  </div>
</template>
