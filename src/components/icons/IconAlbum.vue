<template>
  <svg viewBox="0 0 24 24" :width="size" :height="size" fill="none" :stroke="color" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
    <circle cx="8.5" cy="8.5" r="1.5"/>
    <polyline points="21 15 16 10 5 21"/>
  </svg>
</template>

<script>
export default {
  props: {
    size: { default: 20 },
    color: { default: 'currentColor' },
  },
}
</script>