<script setup>
const props = defineProps({
  as: { type: String, default: 'button' },
  href: { type: String, default: '' },
  variant: { type: String, default: 'primary' }, // primary | secondary | ghost | pill
  size: { type: String, default: 'md' }, // sm | md | lg
  disabled: { type: Boolean, default: false },
})

const base =
  'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition duration-200 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg'

const sizes = {
  sm: 'h-9 px-3 text-sm',
  md: 'h-11 px-4 text-sm',
  lg: 'h-12 px-5 text-base',
}

const variants = {
  primary:
    'bg-accent text-white hover:brightness-110 active:brightness-95 shadow-[0_12px_40px_rgba(242,78,139,0.28)]',
  secondary:
    'bg-surface border border-border text-txt hover:border-accent/50 hover:bg-surface-2',
  ghost: 'bg-transparent text-txt hover:bg-surface-2 border border-transparent hover:border-border',
  pill: 'rounded-full border border-border bg-surface text-txt hover:border-accent/50 hover:bg-surface-2',
}
</script>

<template>
  <component
    :is="as"
    :href="as === 'a' ? href : undefined"
    :disabled="as === 'button' ? disabled : undefined"
    :aria-disabled="disabled || undefined"
    :class="[
      base,
      sizes[size] ?? sizes.md,
      variants[variant] ?? variants.primary,
      disabled ? 'opacity-50 pointer-events-none' : '',
    ]"
  >
    <slot />
  </component>
</template>

