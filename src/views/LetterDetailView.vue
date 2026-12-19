<template>
  <AppShell>
    <PageHeader :title="letter.title" :back-to="{ name: 'letters' }" />
    <div class="letter-page">
      <div class="letter-paper">
        <h1 class="letter-paper__title">{{ letter.title }}</h1>
        <p class="letter-paper__date">{{ formattedDate }}</p>
        <div class="letter-paper__body">
          <p>{{ typed }}<span class="cursor" v-if="!skipped && typed.length < letter.body.length">|</span></p>
        </div>
        <button v-if="!skipped" class="letter-paper__skip" @click="skip">跳过 ›</button>
      </div>
    </div>
    <template #nav>
      <AppNav />
    </template>
  </AppShell>
</template>

<script>
import AppShell from '@/components/layout/AppShell.vue'
import AppNav from '@/components/common/AppNav.vue'
import PageHeader from '@/components/common/PageHeader.vue'
import { letters } from '@/data/letters.js'

export default {
  name: 'LetterDetailView',
  components: { AppShell, AppNav, PageHeader },
  data() {
    return {
      typed: '',
      speed: 55,
      skipped: false,
      timer: null,
    }
  },
  computed: {
    letter() {
      return letters.find(l => l.id === this.$route.params.id)
    },
    formattedDate() {
      if (!this.letter) return ''
      const [y, m, d] = this.letter.date.split('-')
      return `${parseInt(y)}年${parseInt(m)}月${parseInt(d)}日`
    },
  },
  created() {
    if (!this.letter || new Date(this.letter.unlockAt).getTime() > Date.now()) {
      this.$router.replace('/letters')
    }
  },
  mounted() {
    if (this.letter) this.startTyping()
  },
  beforeUnmount() {
    this.timer && clearInterval(this.timer)
  },
  methods: {
    startTyping() {
      const text = this.letter.body
      let i = 0
      this.timer = setInterval(() => {
        if (this.skipped) {
          this.typed = text
          clearInterval(this.timer)
          return
        }
        this.typed = text.slice(0, ++i)
        if (i >= text.length) clearInterval(this.timer)
      }, this.speed)
    },
    skip() {
      this.skipped = true
      this.typed = this.letter.body
      clearInterval(this.timer)
    },
  },
}
</script>

<style lang="less" scoped>
.letter-page {
  min-height: 100vh;
  background: radial-gradient(circle at top, rgba(255,180,200,.15), transparent 60%), @grad-night-sky;
  padding: @sp-4 @sp-5 @sp-8;
}

.letter-paper {
  max-width: 680px;
  margin: 0 auto;
  padding: @sp-7 @sp-6;
  background: linear-gradient(180deg, #f4ecd8 0%, #efe6cf 100%);
  color: #3c2e1f;
  border-radius: @radius-lg;
  box-shadow: @shadow-pop;
  font-family: 'Noto Serif SC', serif;
  line-height: 1.9;

  &__title {
    font-family: 'Caveat', cursive;
    font-size: 48px;
    color: #b03060;
    margin: 0 0 @sp-3;
    font-weight: 700;
  }

  &__date {
    font-size: @fs-small;
    color: #8b7355;
    margin: 0 0 @sp-6;
  }

  &__body {
    font-size: @fs-h3;
    color: #3c2e1f;

    p {
      margin: 0;
      white-space: pre-wrap;
    }

    .cursor {
      animation: blink 1s steps(2) infinite;
      color: #b03060;
    }
  }

  &__skip {
    margin-top: @sp-6;
    display: block;
    margin-left: auto;
    background: none;
    border: none;
    color: #b03060;
    font-size: @fs-small;
    cursor: pointer;
    opacity: 0.6;
    &:hover { opacity: 1; }
  }
}

@keyframes blink {
  50% { opacity: 0; }
}
</style>
