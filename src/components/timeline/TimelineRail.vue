<template>
  <div class="timeline-rail">
    <div class="timeline-rail__line" />
    <div class="timeline-rail__items">
      <TimelineCard
        v-for="mem in memories"
        :key="mem.id"
        :memory="mem"
        :active="mem.id === active"
        :ref="el => { if (el) cardRefs[mem.id] = el }"
        @click="select(mem)"
      />
    </div>
  </div>
</template>

<script>
import TimelineCard from './TimelineCard.vue'

export default {
  components: { TimelineCard },
  props: {
    memories: { type: Array, required: true },
    active: { type: String, default: null },
  },
  emits: ['select'],
  data() {
    return { cardRefs: {}, observer: null }
  },
  watch: {
    active(id) {
      if (id && this.cardRefs[id]) {
        this.cardRefs[id].$el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    },
  },
  mounted() {
    this.setupObserver()
  },
  beforeUnmount() {
    this.observer && this.observer.disconnect()
  },
  methods: {
    select(mem) {
      this.$emit('select', mem)
    },
    setupObserver() {
      const els = Object.values(this.cardRefs).map(c => c.$el)
      if (!els.length) return
      this.observer = new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              const id = entry.target.dataset.id
              // auto-select on scroll (optional, can be disabled)
            }
          })
        },
        { threshold: 0.5 }
      )
      els.forEach(el => this.observer.observe(el))
    },
  },
}
</script>

<style lang="less" scoped>
.timeline-rail {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow-y: auto;
  padding: @sp-4 @sp-5;

  &__line {
    position: absolute;
    left: 27px;
    top: 0;
    bottom: 0;
    width: 2px;
    background: linear-gradient(180deg, #ff7aa2 0%, #c56bff 50%, #7adfff 100%);
    border-radius: 2px;
  }

  &__items {
    display: flex;
    flex-direction: column;
    gap: @sp-3;
    padding-left: @sp-3;
  }
}
</style>
