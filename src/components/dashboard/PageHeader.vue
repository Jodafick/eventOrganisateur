<script setup>
defineProps({
  eyebrow: { type: String, required: true },
  title: { type: String, required: true },
  desc: { type: String, default: '' },
})
</script>

<template>
  <header class="rounded-2xl border border-border bg-surface p-6 lg:p-8">
    <div class="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
      <div class="min-w-0">
        <div class="text-[12px] font-black uppercase tracking-[0.3em] text-accent">{{ eyebrow }}</div>
        <div class="mt-3 text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-txt leading-[1.05]">{{ title }}</div>
        <p v-if="desc" class="mt-3 text-txt-2 max-w-[70ch]">{{ desc }}</p>
      </div>
      <div v-if="$slots.actions" class="flex flex-wrap gap-2 lg:shrink-0">
        <slot name="actions" />
      </div>
    </div>
    <div v-if="$slots.default" class="mt-6">
      <slot />
    </div>
  </header>
</template>
