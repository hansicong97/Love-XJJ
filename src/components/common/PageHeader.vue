<template>
  <div class="page-header">
    <div class="page-header__back" v-if="backTo !== null" @click="handleBack">
      <IconBack :size="20" />
    </div>
    <div class="page-header__content">
      <h1 class="page-header__title">{{ title }}</h1>
      <p class="page-header__subtitle" v-if="subtitle">{{ subtitle }}</p>
    </div>
  </div>
</template>

<script>
import IconBack from '@/components/icons/IconBack.vue'

export default {
  components: { IconBack },
  props: {
    title: { type: String, required: true },
    subtitle: { type: String, default: '' },
    backTo: { type: [String, Object], default: null },
  },
  methods: {
    handleBack() {
      if (this.backTo) {
        this.$router.push(this.backTo)
      } else {
        this.$router.back()
      }
    },
  },
}
</script>

<style lang="less" scoped>
.page-header {
  display: flex;
  align-items: center;
  padding: @sp-4 @sp-5;
  gap: @sp-4;

  &__back {
    cursor: pointer;
    color: @color-text-secondary;
    padding: @sp-2;
    border-radius: @radius-sm;
    transition: color 200ms;
    &:hover { color: @color-text-primary; }
  }

  &__content {
    flex: 1;
  }

  &__title {
    font-size: @fs-h2;
    font-weight: 600;
    color: @color-text-primary;
    margin: 0;
  }

  &__subtitle {
    font-size: @fs-small;
    color: @color-text-secondary;
    margin: @sp-1 0 0;
  }
}
</style>