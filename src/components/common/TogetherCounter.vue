<template>
  <div class="together-counter">
    <CounterBlock :value="days" label="天" />
    <CounterBlock :value="hours" label="时" />
    <CounterBlock :value="minutes" label="分" />
    <CounterBlock :value="seconds" label="秒" />
  </div>
</template>

<script>
import CounterBlock from './CounterBlock.vue'

export default {
  components: { CounterBlock },
  props: {
    startAt: { type: String, required: true },
  },
  data() {
    return {
      now: Date.now(),
      timer: null,
    }
  },
  computed: {
    elapsed() {
      return this.now - new Date(this.startAt).getTime()
    },
    days() {
      return Math.floor(this.elapsed / 86400000)
    },
    hours() {
      return Math.floor((this.elapsed % 86400000) / 3600000)
    },
    minutes() {
      return Math.floor((this.elapsed % 3600000) / 60000)
    },
    seconds() {
      return Math.floor((this.elapsed % 60000) / 1000)
    },
  },
  mounted() {
    this.timer = setInterval(() => {
      this.now = Date.now()
    }, 1000)
  },
  beforeDestroy() {
    clearInterval(this.timer)
  },
}
</script>

<style lang="less" scoped>
.together-counter {
  display: flex;
  gap: @sp-5;
  justify-content: center;
}
</style>