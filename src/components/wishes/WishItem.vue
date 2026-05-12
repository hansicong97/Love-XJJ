<template>
  <div class="wish-item" :class="{ 'wish-item--done': wish.done }" @click="$emit('toggle')">
    <span class="wish-item__icon">{{ wish.icon }}</span>
    <span class="wish-item__text">{{ wish.text }}</span>
    <div class="wish-item__check">
      <span v-if="wish.done" class="wish-item__check-inner">✓</span>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    wish: { type: Object, required: true },
  },
  emits: ['toggle'],
}
</script>

<style lang="less" scoped>
.wish-item {
  display: flex;
  align-items: center;
  gap: @sp-4;
  padding: @sp-4 @sp-5;
  background: @color-bg-elev-1;
  border-radius: @radius-md;
  cursor: pointer;
  transition: transform 200ms @ease-out, background 200ms @ease-out;

  &:hover {
    background: @color-bg-elev-2;
  }

  &--done {
    .wish-item__text {
      text-decoration: line-through;
      color: @color-text-muted;
    }
  }

  &__icon {
    font-size: 28px;
    flex-shrink: 0;
  }

  &__text {
    flex: 1;
    font-size: @fs-body;
    color: @color-text-primary;
    transition: color 200ms @ease-out, text-decoration 200ms @ease-out;
  }

  &__check {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    border: 2px solid @color-text-muted;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: border-color 200ms @ease-out, background 200ms @ease-out;
    flex-shrink: 0;

    &-inner {
      color: #fff;
      font-size: 12px;
      font-weight: 700;
    }
  }

  &--done &__check {
    background: @color-accent-rose;
    border-color: @color-accent-rose;
  }
}
</style>
