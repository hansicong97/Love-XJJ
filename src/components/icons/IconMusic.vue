<template>
  <svg viewBox="0 0 24 24" :width="size" :height="size" fill="none" :stroke="color" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M9 18V5l12-2v13"/>
    <circle cx="6" cy="18" r="3"/>
    <circle cx="18" cy="16" r="3"/>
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