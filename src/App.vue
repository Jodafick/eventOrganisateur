<script setup>
import { onMounted } from 'vue'
import { RouterView } from 'vue-router'
import ToastContainer from './components/ui/ToastContainer.vue'
import { useTheme } from './composables/useTheme'

const { applyInitialTheme } = useTheme()

onMounted(() => {
  applyInitialTheme()
})
</script>

<template>
  <div class="min-h-dvh bg-bg text-txt">
    <RouterView />
    <ToastContainer />
  </div>
</template>
