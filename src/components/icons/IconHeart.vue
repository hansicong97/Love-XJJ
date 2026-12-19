<template>
  <svg viewBox="0 0 24 24" :width="size" :height="size" :fill="color">
    <path d="M12 21s-7-4.534-9.5-9.029C.93 8.5 2.92 5 6.5 5c2 0 3.5 1 5.5 3 2-2 3.5-3 5.5-3 3.58 0 5.57 3.5 4 6.971C19 16.466 12 21 12 21z"/>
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