<template>
  <div class="app-card" v-bind="$attrs">
    <slot />
  </div>
</template>

<script>
export default {}
</script>

<style lang="less" scoped>
.app-card {
  background: @color-bg-elev-1;
  border-radius: @radius-lg;
  padding: @sp-5;
  box-shadow: @shadow-card;
  transition: transform 350ms @ease-out, box-shadow 350ms @ease-out;

  &:hover {
    transform: translateY(-4px);
    box-shadow: @shadow-pop;
  }
}
</style>