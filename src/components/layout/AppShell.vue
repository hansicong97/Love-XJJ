<template>
  <div class="app-shell" :class="{ 'app-shell--hide-nav': hideNav }">
    <div class="app-shell__bg" />
    <div class="app-shell__content">
      <slot />
    </div>
    <slot name="nav" />
  </div>
</template>

<script>
export default {
  props: {
    hideNav: { type: Boolean, default: false },
  },
}
</script>

<style lang="less" scoped>
.app-shell {
  min-height: 100vh;
  position: relative;
  display: flex;
  flex-direction: column;

  &__bg {
    position: fixed;
    inset: 0;
    background: @grad-night-sky;
    z-index: -1;
  }

  &__content {
    flex: 1;
    padding-bottom: 80px; // space for mobile nav
  }
}
</style>