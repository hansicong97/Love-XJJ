<template>
  <div class="home-view">
    <Heart class="home-view__bg" />
    <div class="home-view__overlay">
      <h1 class="home-view__name" :class="{ 'home-view__name--pulse': clickCount > 0 }" @click="onNameClick">{{ couple.her.name }}</h1>
      <p class="home-view__motto">{{ couple.motto }}</p>
      <TogetherCounter :start-at="couple.startAt" compact />
      <AppButton class="home-view__cta" @click="enter">走进我们的故事 →</AppButton>
    </div>
  </div>
</template>

<script>
import Heart from '@/components/canvas/Heart.vue'
import TogetherCounter from '@/components/common/TogetherCounter.vue'
import AppButton from '@/components/common/AppButton.vue'
import couple from '@/data/couple.js'

export default {
  name: 'HomeView',
  components: { Heart, TogetherCounter, AppButton },
  data() {
    return { couple, clickCount: 0, clickTimer: null }
  },
  methods: {
    enter() {
      this.$router.push('/timeline')
    },
    onNameClick() {
      this.clickCount++
      if (this.clickCount >= 5) {
        this.$router.push('/secret')
        this.clickCount = 0
        return
      }
      clearTimeout(this.clickTimer)
      this.clickTimer = setTimeout(() => { this.clickCount = 0 }, 1500)
    },
  },
}
</script>

<style lang="less" scoped>
.home-view {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background: @grad-night-sky;

  &__bg {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }

  &__overlay {
    position: relative;
    z-index: 2;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: @sp-5;
    padding: @sp-6;
  }

  &__name {
    font-family: 'Caveat', cursive;
    font-size: @fs-display;
    color: @color-accent-rose-2;
    text-shadow: 0 0 24px rgba(255,122,162,.5);
    animation: fadeUp 1.4s ease both;
    cursor: pointer;

    &--pulse {
      animation: pulse 0.3s ease;
    }
  }

  &__motto {
    font-family: 'Noto Serif SC', serif;
    font-size: @fs-h3;
    color: @color-text-primary;
    letter-spacing: 2px;
    animation: fadeUp 1.6s .2s ease both;
  }

  &__cta {
    margin-top: @sp-4;
    animation: fadeUp 1.8s .4s ease both;
  }
}

@media (max-width: @bp-sm) {
  .home-view__name {
    font-size: 48px;
  }
}

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.08); }
}
</style>