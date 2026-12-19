<template>
  <transition name="fade">
    <div v-if="show" class="celebration">
      <div class="celebration__particles">
        <span
          v-for="i in 30"
          :key="i"
          class="celebration__particle"
          :style="particleStyle(i)"
        >{{ particles[i % 4] }}</span>
      </div>
      <div class="celebration__text">我们做到了 💞</div>
    </div>
  </transition>
</template>

<script>
export default {
  props: {
    show: { type: Boolean, default: false },
  },
  data() {
    return {
      particles: ['💖', '💞', '✨', '🌸'],
    }
  },
  methods: {
    particleStyle(i) {
      const x = Math.random() * 100
      const delay = Math.random() * 2
      const dur = 3 + Math.random() * 2
      const size = 16 + Math.random() * 20
      return {
        left: `${x}%`,
        animationDelay: `${delay}s`,
        animationDuration: `${dur}s`,
        fontSize: `${size}px`,
      }
    },
  },
}
</script>

<style lang="less" scoped>
.celebration {
  position: fixed;
  inset: 0;
  z-index: 500;
  pointer-events: none;
  display: flex;
  align-items: center;
  justify-content: center;

  &__particles {
    position: absolute;
    inset: 0;
    overflow: hidden;
  }

  &__particle {
    position: absolute;
    top: -40px;
    animation: fall linear forwards;
    opacity: 0;
  }

  &__text {
    font-family: 'Caveat', cursive;
    font-size: @fs-h1;
    color: @color-accent-rose;
    text-shadow: 0 0 24px rgba(255,122,162,.6);
    position: relative;
    z-index: 1;
  }
}

@keyframes fall {
  0% {
    opacity: 1;
    transform: translateY(0) rotate(0deg);
  }
  100% {
    opacity: 0;
    transform: translateY(110vh) rotate(360deg);
  }
}
</style>
