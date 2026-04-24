import { computed, ref } from 'vue'

const STORAGE_KEY = 'eventflow-theme'

function getInitialTheme() {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === 'dark' || saved === 'light') return saved
  const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)')?.matches
  return prefersDark ? 'dark' : 'light'
}

function setHtmlTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme)
}

export function useTheme() {
  const theme = ref('dark')

  function applyInitialTheme() {
    const t = getInitialTheme()
    theme.value = t
    setHtmlTheme(t)
  }

  function setTheme(next) {
    theme.value = next
    localStorage.setItem(STORAGE_KEY, next)
    setHtmlTheme(next)
  }

  function toggleTheme() {
    setTheme(theme.value === 'dark' ? 'light' : 'dark')
  }

  return {
    theme: computed(() => theme.value),
    applyInitialTheme,
    setTheme,
    toggleTheme,
  }
}

