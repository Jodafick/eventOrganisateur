<script setup>
import { useToasts } from '../../stores/toasts'

const { state, dismiss } = useToasts()

const toneCls = (k) => {
  if (k === 'success') return 'border-success/40 bg-success/10 text-success'
  if (k === 'error') return 'border-danger/40 bg-danger/10 text-danger'
  if (k === 'warn') return 'border-warn/40 bg-warn/10 text-warn'
  return 'border-border bg-surface text-txt'
}

const icon = (k) => {
  if (k === 'success') return '✓'
  if (k === 'error') return '✕'
  if (k === 'warn') return '!'
  return 'ℹ'
}
</script>

<template>
  <div class="fixed top-4 right-4 z-[60] flex flex-col gap-2 max-w-sm w-full pointer-events-none">
    <transition-group
      tag="div"
      class="space-y-2"
      enter-active-class="transition duration-200"
      enter-from-class="opacity-0 translate-x-2"
      enter-to-class="opacity-100 translate-x-0"
      leave-active-class="transition duration-150 absolute"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0 translate-x-4"
    >
      <div
        v-for="t in state.items"
        :key="t.id"
        :class="['pointer-events-auto rounded-xl border px-4 py-3 shadow-lift backdrop-blur-sm flex items-start gap-3', toneCls(t.kind)]"
      >
        <div class="h-7 w-7 grid place-items-center rounded-lg bg-current/10 text-base font-black shrink-0">
          <span class="text-current">{{ icon(t.kind) }}</span>
        </div>
        <div class="min-w-0 flex-1">
          <div v-if="t.title" class="text-[11px] font-black uppercase tracking-[0.2em] opacity-80">{{ t.title }}</div>
          <div class="text-sm font-semibold">{{ t.message }}</div>
        </div>
        <button
          class="h-6 w-6 grid place-items-center rounded-md opacity-60 hover:opacity-100"
          aria-label="Fermer"
          @click="dismiss(t.id)"
        >✕</button>
      </div>
    </transition-group>
  </div>
</template>
