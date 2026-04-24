import { reactive } from 'vue'

const state = reactive({ items: [] })

let seq = 0

function push(kind, message, opts = {}) {
  const id = ++seq
  state.items.push({ id, kind, message, title: opts.title || '' })
  const timeout = opts.timeout ?? 3200
  if (timeout > 0) {
    setTimeout(() => dismiss(id), timeout)
  }
  return id
}

function dismiss(id) {
  state.items = state.items.filter((t) => t.id !== id)
}

export function useToasts() {
  return {
    items: () => state.items,
    state,
    success: (m, o) => push('success', m, o),
    error: (m, o) => push('error', m, o),
    info: (m, o) => push('info', m, o),
    warn: (m, o) => push('warn', m, o),
    dismiss,
  }
}
