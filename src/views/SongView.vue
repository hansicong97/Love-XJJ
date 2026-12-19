<template>
  <AppShell>
    <PageHeader :title="'我们的歌'" :subtitle="`当前 ${currentIndex + 1} / ${songs.length}`" back-to="/" />

    <div class="song-page" v-if="currentSong">
      <div class="song-page__left">
        <!-- Rotating cover -->
        <div
          class="song-cover"
          :class="{ 'song-cover--playing': playing }"
          :style="{ backgroundImage: `url(${currentSong.cover})` }"
          @click="togglePlay"
        >
          <div class="song-cover__shine" />
        </div>

        <!-- Song info -->
        <div class="song-info">
          <h2 class="song-info__title">{{ currentSong.title }}</h2>
          <p class="song-info__artist">{{ currentSong.artist }}</p>
          <p class="song-info__story">{{ currentSong.story }}</p>
        </div>
      </div>

      <!-- Lyrics -->
      <div class="song-page__lyrics" ref="lyricEl">
        <p
          v-for="(line, i) in currentSong.lyrics"
          :key="i"
          class="lyric-line"
          :class="{ 'lyric-line--active': i === activeIndex }"
        >{{ line.text }}</p>
      </div>

      <!-- Controls -->
      <div class="song-controls">
        <div class="song-controls__progress">
          <span class="song-controls__time">{{ formatTime(time) }}</span>
          <input
            type="range"
            class="song-controls__seek"
            :min="0"
            :max="duration || 1"
            :value="time"
            step="0.1"
            @input="seek($event.target.value)"
          />
          <span class="song-controls__time">{{ formatTime(duration) }}</span>
        </div>

        <div class="song-controls__btns">
          <button class="song-controls__btn" @click="prev" :disabled="currentIndex === 0">⏮</button>
          <button class="song-controls__btn song-controls__btn--play" @click="togglePlay">
            {{ playing ? '⏸' : '▶' }}
          </button>
          <button class="song-controls__btn" @click="next" :disabled="currentIndex === songs.length - 1">⏭</button>
        </div>

        <div class="song-controls__volume">
          <span>🔊</span>
          <input
            type="range"
            class="song-controls__seek"
            :min="0"
            :max="1"
            :value="volume"
            step="0.01"
            @input="setVolume($event.target.value)"
          />
        </div>
      </div>
    </div>

    <div v-else class="song-empty">
      <p>还没有歌曲，点击下方按钮添加一首吧</p>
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

export default {
  name: 'SongView',
  components: { AppShell, AppNav, PageHeader },
  data() {
    return {
      songs: this.$store.getters['audio/list'],
    }
  },
  computed: {
    currentSong() { return this.$store.getters['audio/current'] },
    playing() { return this.$store.state.audio.playing },
    time() { return this.$store.state.audio.time },
    duration() { return this.$store.state.audio.duration },
    volume() { return this.$store.state.audio.volume },
    currentIndex() {
      if (!this.currentSong) return 0
      return this.songs.findIndex(s => s.id === this.currentSong.id)
    },
    activeIndex() {
      if (!this.currentSong) return -1
      const ls = this.currentSong.lyrics
      for (let i = ls.length - 1; i >= 0; i--) {
        if (this.time >= ls[i].time) return i
      }
      return -1
    },
  },
  watch: {
    activeIndex(i) {
      this.scrollLyric(i)
    },
  },
  mounted() {
    if (!this.currentSong && this.songs.length > 0) {
      this.$store.dispatch('audio/play', this.songs[0].id)
    }
  },
  methods: {
    togglePlay() {
      this.$store.dispatch('audio/toggle')
    },
    prev() {
      if (this.currentIndex > 0) {
        this.$store.dispatch('audio/play', this.songs[this.currentIndex - 1].id)
      }
    },
    next() {
      if (this.currentIndex < this.songs.length - 1) {
        this.$store.dispatch('audio/play', this.songs[this.currentIndex + 1].id)
      }
    },
    seek(v) {
      const audio = document.querySelector('audio')
      if (audio) audio.currentTime = parseFloat(v)
    },
    setVolume(v) {
      this.$store.commit('audio/setVolume', parseFloat(v))
    },
    scrollLyric(i) {
      const el = this.$refs.lyricEl?.children[i]
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    },
    formatTime(s) {
      if (!s || isNaN(s)) return '0:00'
      const m = Math.floor(s / 60)
      const sec = Math.floor(s % 60)
      return `${m}:${sec.toString().padStart(2, '0')}`
    },
  },
}
</script>

<style lang="less" scoped>
.song-page {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 1fr auto;
  height: calc(100vh - 140px);
  gap: @sp-5;
  padding: @sp-4 @sp-5;

  @media (max-width: @bp-md) {
    grid-template-columns: 1fr;
    grid-template-rows: auto 1fr auto;
    height: auto;
    overflow-y: auto;
  }

  &__left {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: @sp-5;
    padding-top: @sp-4;
  }

  &__lyrics {
    overflow-y: auto;
    padding: @sp-6 @sp-4;
    display: flex;
    flex-direction: column;
    gap: @sp-4;

    &::-webkit-scrollbar { width: 4px; }
    &::-webkit-scrollbar-track { background: transparent; }
    &::-webkit-scrollbar-thumb { background: @color-line; border-radius: 2px; }
  }
}

.song-cover {
  width: 240px;
  height: 240px;
  border-radius: 50%;
  background-size: cover;
  background-position: center;
  animation: spin 18s linear infinite;
  animation-play-state: paused;
  box-shadow: 0 0 60px rgba(255,122,162,.3);
  cursor: pointer;
  position: relative;

  &--playing {
    animation-play-state: running;
  }

  &__shine {
    position: absolute;
    inset: -10px;
    border-radius: 50%;
    background: conic-gradient(from 0deg, transparent 0%, rgba(255,255,255,.15) 25%, transparent 50%);
    animation: shine 4s linear infinite;
    pointer-events: none;
  }

  @media (max-width: @bp-md) {
    width: 160px;
    height: 160px;
  }
}

.song-info {
  text-align: center;
  max-width: 300px;

  &__title {
    font-family: 'Caveat', cursive;
    font-size: @fs-h1;
    color: @color-accent-rose-2;
    margin: 0 0 @sp-2;
  }

  &__artist {
    font-size: @fs-small;
    color: @color-text-muted;
    margin: 0 0 @sp-4;
  }

  &__story {
    font-size: @fs-small;
    color: @color-text-secondary;
    line-height: 1.6;
    margin: 0;
  }
}

.lyric-line {
  font-size: @fs-body;
  color: @color-text-muted;
  text-align: center;
  transition: color 300ms @ease-out, font-size 300ms @ease-out;
  line-height: 1.5;
  padding: @sp-2 0;

  &--active {
    color: @color-accent-rose;
    font-size: @fs-h3;
    font-weight: 600;
  }
}

.song-controls {
  grid-column: 1 / -1;
  padding: @sp-4 @sp-6;
  background: @color-bg-elev-1;
  border-radius: @radius-lg;
  display: flex;
  flex-direction: column;
  gap: @sp-4;

  &__progress {
    display: flex;
    align-items: center;
    gap: @sp-3;
  }

  &__time {
    font-size: @fs-tiny;
    color: @color-text-muted;
    font-family: ui-monospace, Consolas, monospace;
    min-width: 36px;
  }

  &__seek {
    flex: 1;
    height: 4px;
    appearance: none;
    background: @color-bg-elev-2;
    border-radius: 2px;
    cursor: pointer;

    &::-webkit-slider-thumb {
      appearance: none;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: @color-accent-rose;
      cursor: pointer;
    }
  }

  &__btns {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: @sp-6;
  }

  &__btn {
    background: none;
    border: none;
    font-size: 24px;
    cursor: pointer;
    color: @color-text-secondary;
    padding: @sp-2;
    transition: color 200ms, transform 200ms;

    &:hover:not(:disabled) {
      color: @color-accent-rose;
      transform: scale(1.1);
    }

    &:disabled {
      opacity: 0.3;
      cursor: default;
    }

    &--play {
      width: 56px;
      height: 56px;
      border-radius: 50%;
      background: @grad-rose-aurora;
      color: #fff;
      font-size: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 16px rgba(255,122,162,.4);
    }
  }

  &__volume {
    display: flex;
    align-items: center;
    gap: @sp-3;
    font-size: @fs-small;
    color: @color-text-secondary;
    max-width: 200px;
    margin: 0 auto;
  }
}

.song-empty {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 50vh;
  color: @color-text-muted;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

@keyframes shine {
  to { transform: rotate(360deg); }
}
</style>
