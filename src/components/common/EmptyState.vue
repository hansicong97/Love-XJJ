<template>
  <div class="empty-state">
    <div class="empty-state__icon">
      <slot name="icon" />
    </div>
    <p class="empty-state__text">{{ text }}</p>
  </div>
</template>

<script>
export default {
  props: {
    text: { type: String, default: '暂无内容' },
  },
}
</script>

<style lang="less" scoped>
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: @sp-8 @sp-5;
  text-align: center;

  &__icon {
    font-size: 48px;
    margin-bottom: @sp-4;
    opacity: 0.4;
  }

  &__text {
    color: @color-text-muted;
    font-size: @fs-body;
  }
}
</style>