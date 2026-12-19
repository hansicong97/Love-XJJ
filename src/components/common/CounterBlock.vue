<template>
  <div class="counter-block">
    <span class="counter-block__value">{{ value }}</span>
    <span class="counter-block__label">{{ label }}</span>
  </div>
</template>

<script>
export default {
  props: {
    value: { type: [Number, String], required: true },
    label: { type: String, required: true },
  },
}
</script>

<style lang="less" scoped>
.counter-block {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 60px;

  &__value {
    font-family: 'Caveat', cursive;
    font-size: @fs-display;
    font-weight: 700;
    color: @color-accent-rose;
    line-height: 1;
  }

  &__label {
    font-size: @fs-small;
    color: @color-text-secondary;
    margin-top: @sp-1;
  }
}
</style>