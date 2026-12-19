<template>
  <div class="countdown">
    <slot />
  </div>
</template>

<script>
export default {}
</script>

<style lang="less" scoped>
.countdown {
  display: flex;
  gap: @sp-5;
}
</style>