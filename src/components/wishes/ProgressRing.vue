<template>
  <svg class="ring" :width="size" :height="size" viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="45" class="ring-bg" />
    <circle
      cx="50" cy="50" r="45"
      class="ring-fg"
      :stroke-dasharray="circ"
      :stroke-dashoffset="offset"
      transform="rotate(-90 50 50)"
    />
    <text x="50" y="54" text-anchor="middle" class="ring-text">
      {{ percent }}%
    </text>
  </svg>
</template>

<script>
export default {
  props: {
    value: { type: Number, default: 0 },
    size: { type: Number, default: 120 },
  },
  computed: {
    circ() { return 2 * Math.PI * 45 },
    offset() { return this.circ * (1 - this.value) },
    percent() { return Math.round(this.value * 100) },
  },
}
</script>

<style lang="less" scoped>
.ring {
  display: block;
  margin: 0 auto;

  &-bg {
    fill: none;
    stroke: @color-bg-elev-2;
    stroke-width: 8;
  }

  &-fg {
    fill: none;
    stroke: @color-accent-rose;
    stroke-width: 8;
    stroke-linecap: round;
    transition: stroke-dashoffset 500ms @ease-out;
  }

  &-text {
    fill: @color-accent-rose;
    font-family: 'Caveat', cursive;
    font-size: 24px;
    font-weight: 700;
  }
}
</style>
