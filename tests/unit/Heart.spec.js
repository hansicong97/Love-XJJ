import { mount } from '@vue/test-utils'
import Heart from '@/components/canvas/Heart.vue'

describe('HeartCanvas', () => {
  it('mounts a viewport-sized canvas and applies the opacity prop', async () => {
    jest.useFakeTimers()
    const context = jest.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({})
    let wrapper
    try {
      wrapper = mount(Heart, { attachTo: document.body })
      const canvas = wrapper.get('#flow-heart canvas').element
      expect(context).toHaveBeenCalledWith('2d')
      expect(canvas.width).toBe(window.innerWidth)
      expect(canvas.height).toBe(window.innerHeight)
      expect(wrapper.element.style.opacity).toBe('0.9')
      await wrapper.setProps({ opacity: 0.4 })
      expect(wrapper.element.style.opacity).toBe('0.4')
    } finally {
      wrapper?.unmount()
      context.mockRestore()
      jest.clearAllTimers()
      jest.useRealTimers()
    }
  })
})
