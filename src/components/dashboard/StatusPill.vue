<script setup>
import { computed } from 'vue'

const props = defineProps({
  value: { type: String, required: true },
})

const tone = computed(() => {
  const v = props.value.toLowerCase()
  if (['payé', 'paye', 'publié', 'publie', 'active', 'signé', 'signe', 'check-in', 'en vente'].includes(v)) return 'success'
  if (['en attente', 'brouillon', 'en revue', 'invité', 'invite', 'en négo', 'en nego'].includes(v)) return 'warn'
  if (['remboursé', 'rembourse', 'suspendu', 'refusé', 'refuse'].includes(v)) return 'danger'
  return 'default'
})

const cls = computed(() => {
  if (tone.value === 'success') return 'border-success/40 bg-success/10 text-success'
  if (tone.value === 'warn') return 'border-warn/40 bg-warn/10 text-warn'
  if (tone.value === 'danger') return 'border-danger/40 bg-danger/10 text-danger'
  return 'border-border bg-surface-2 text-txt'
})
</script>

<template>
  <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-semibold" :class="cls">
    <span class="h-1.5 w-1.5 rounded-full" :class="tone === 'success' ? 'bg-success' : tone === 'warn' ? 'bg-warn' : tone === 'danger' ? 'bg-danger' : 'bg-txt-2'"></span>
    {{ value }}
  </span>
</template>
