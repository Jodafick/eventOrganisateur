<script setup>
import { computed } from 'vue'

const props = defineProps({
  points: { type: Array, required: true },
  height: { type: Number, default: 56 },
  stroke: { type: String, default: 'rgb(var(--accent))' },
  fill: { type: String, default: 'rgba(var(--accent), 0.12)' },
})

const VIEW_W = 600

const path = computed(() => {
  const pts = props.points
  if (!pts.length) return { line: '', area: '' }
  const min = Math.min(...pts)
  const max = Math.max(...pts)
  const pad = 2
  const w = VIEW_W - pad * 2
  const h = props.height - pad * 2
  const stepX = w / Math.max(1, pts.length - 1)
  const coords = pts.map((v, i) => {
    const x = pad + i * stepX
    const y = pad + h - ((v - min) / Math.max(1, max - min)) * h
    return [x, y]
  })
  const line = coords.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
  const area = `${line} L${(pad + (pts.length - 1) * stepX).toFixed(1)},${props.height - pad} L${pad},${props.height - pad} Z`
  return { line, area }
})
</script>

<template>
  <svg
    :viewBox="`0 0 ${VIEW_W} ${height}`"
    :height="height"
    width="100%"
    preserveAspectRatio="none"
    class="block w-full"
  >
    <path :d="path.area" :fill="fill" />
    <path
      :d="path.line"
      :stroke="stroke"
      stroke-width="2"
      fill="none"
      stroke-linecap="round"
      stroke-linejoin="round"
      vector-effect="non-scaling-stroke"
    />
  </svg>
</template>
