import { mount } from '@vue/test-utils'
import TogetherCounter from '@/components/common/TogetherCounter.vue'

describe('TogetherCounter', () => {
  const startAt = '2023-02-14T20:23:00+08:00'

  it('accepts startAt prop', () => {
    const wrapper = mount(TogetherCounter, { props: { startAt } })
    expect(wrapper.props('startAt')).toBe(startAt)
  })

  it('renders four counter blocks', () => {
    const wrapper = mount(TogetherCounter, { props: { startAt } })
    expect(wrapper.findAllComponents({ name: 'CounterBlock' }).length).toBe(4)
  })

  it('does not crash on mount', () => {
    expect(() => mount(TogetherCounter, { props: { startAt } })).not.toThrow()
  })
})
