<template>
  <AppShell>
    <PageHeader title="专属密语" subtitle="只有我们知道的暗号" back-to="/" />
    <div class="secret">
      <div class="secret__icon">💞</div>
      <p class="secret__hint">提示：{{ currentHint }}</p>

      <div class="secret__input-wrap" :class="{ 'secret__input-wrap--shake': shaking }">
        <input
          v-model="input"
          class="secret__input"
          placeholder="输入暗号..."
          @keydown.enter="submit"
        />
      </div>

      <div class="secret__btns">
        <AppButton @click="submit">打开</AppButton>
        <AppButton variant="secondary" @click="nextHint">换一条提示</AppButton>
      </div>

      <!-- Reward -->
      <transition name="slide-up">
        <div v-if="reward" class="secret__reward">
          <h2 class="secret__reward-title">{{ reward.title }}</h2>
          <p class="secret__reward-body">{{ reward.body }}</p>
        </div>
      </transition>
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
import AppButton from '@/components/common/AppButton.vue'
import { secrets } from '@/data/secret.js'
import { storage } from '@/utils/storage.js'

export default {
  name: 'SecretView',
  components: { AppShell, AppNav, PageHeader, AppButton },
  data() {
    return {
      input: '',
      shaking: false,
      hintIndex: 0,
      reward: null,
    }
  },
  computed: {
    currentHint() {
      if (this.reward) return ''
      return secrets[this.hintIndex % secrets.length].hint
    },
    unlocked() {
      return storage.get('secrets.unlocked') || {}
    },
  },
  mounted() {
    // Check if any secret already unlocked
    secrets.forEach(s => {
      if (this.unlocked[s.id]) {
        this.reward = s.reward
      }
    })
  },
  methods: {
    nextHint() {
      this.hintIndex++
    },
    async sha256(text) {
      const data = new TextEncoder().encode(text.trim().toLowerCase())
      const buf = await crypto.subtle.digest('SHA-256', data)
      return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('')
    },
    async submit() {
      if (!this.input) return
      const h = await this.sha256(this.input)
      const matched = secrets.find(
        s => s.hash === h && !this.unlocked[s.id]
      )
      if (matched) {
        const all = { ...this.unlocked, [matched.id]: true }
        storage.set('secrets.unlocked', all)
        this.reward = matched.reward
      } else {
        this.shaking = true
        setTimeout(() => (this.shaking = false), 600)
        this.input = ''
      }
    },
  },
}
</script>

<style lang="less" scoped>
.secret {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: @sp-7 @sp-6;
  gap: @sp-5;

  &__icon {
    font-size: 64px;
  }

  &__hint {
    font-size: @fs-body;
    color: @color-text-secondary;
    text-align: center;
  }

  &__input-wrap {
    width: 100%;
    max-width: 320px;

    &--shake {
      animation: shake 0.5s ease;
    }
  }

  &__input {
    width: 100%;
    padding: 12px @sp-5;
    background: @color-bg-elev-2;
    border: 1px solid @color-line;
    border-radius: @radius-pill;
    color: @color-text-primary;
    font-size: @fs-body;
    text-align: center;
    outline: none;
    box-sizing: border-box;

    &:focus {
      border-color: @color-accent-rose;
    }

    &::placeholder {
      color: @color-text-muted;
    }
  }

  &__btns {
    display: flex;
    gap: @sp-4;
    flex-wrap: wrap;
    justify-content: center;
  }

  &__reward {
    background: @color-bg-elev-1;
    border-radius: @radius-lg;
    padding: @sp-6;
    max-width: 400px;
    width: 100%;
    text-align: center;
    box-shadow: @shadow-card;
  }

  &__reward-title {
    font-family: 'Caveat', cursive;
    font-size: @fs-h1;
    color: @color-accent-rose-2;
    margin: 0 0 @sp-4;
  }

  &__reward-body {
    font-size: @fs-body;
    color: @color-text-primary;
    line-height: 1.8;
    white-space: pre-wrap;
    margin: 0;
  }
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20%, 60% { transform: translateX(-6px); }
  40%, 80% { transform: translateX(6px); }
}
</style>
