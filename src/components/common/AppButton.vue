<template>
  <button class="app-btn" :class="[`app-btn--${variant}`, { 'app-btn--disabled': disabled }]" :disabled="disabled" v-bind="$attrs">
    <slot />
  </button>
</template>

<script>
export default {
  props: {
    variant: {
      type: String,
      default: 'primary',
      validator: v => ['primary', 'secondary', 'text'].includes(v),
    },
    disabled: { type: Boolean, default: false },
  },
}
</script>

<style lang="less" scoped>
.app-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 28px;
  border-radius: @radius-pill;
  font-size: @fs-body;
  font-family: inherit;
  cursor: pointer;
  border: none;
  transition: transform 200ms @ease-out, box-shadow 200ms @ease-out;

  &--primary {
    background: @grad-rose-aurora;
    color: #fff;
    box-shadow: 0 4px 16px rgba(255,122,162,.4);
    &:hover:not(.app-btn--disabled) {
      transform: translateY(-1px);
      box-shadow: 0 8px 24px rgba(255,122,162,.5);
    }
  }

  &--secondary {
    background: transparent;
    color: @color-accent-rose;
    border: 1px solid @color-accent-rose;
    &:hover:not(.app-btn--disabled) {
      transform: translateY(-1px);
      box-shadow: 0 4px 16px rgba(255,122,162,.2);
    }
  }

  &--text {
    background: transparent;
    color: @color-accent-rose;
    padding: 4px 8px;
    text-decoration: underline;
    &:hover:not(.app-btn--disabled) {
      opacity: 0.8;
    }
  }

  &--disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: 2px solid @color-accent-rose;
    outline-offset: 2px;
  }
}
</style>