import { memories, sortedMemories, typeColorMap } from '@/data/memories.js'

describe('memories data', () => {
  it('sortedMemories is sorted ascending by date', () => {
    for (let i = 1; i < sortedMemories.length; i++) {
      expect(sortedMemories[i].date >= sortedMemories[i - 1].date).toBe(true)
    }
  })

  it('all memory ids are unique', () => {
    const ids = sortedMemories.map(m => m.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('all memories have required fields', () => {
    sortedMemories.forEach(m => {
      expect(typeof m.id).toBe('string')
      expect(typeof m.date).toBe('string')
      expect(typeof m.type).toBe('string')
      expect(typeof m.title).toBe('string')
      expect(m.location).toBeDefined()
      expect(typeof m.location.lng).toBe('number')
      expect(typeof m.location.lat).toBe('number')
    })
  })

  it('travel memories have route array', () => {
    const travelMemories = sortedMemories.filter(m => m.type === 'travel')
    travelMemories.forEach(m => {
      expect(Array.isArray(m.route)).toBe(true)
      expect(m.route.length).toBeGreaterThan(1)
    })
  })

  it('typeColorMap has all type keys', () => {
    const types = new Set(sortedMemories.map(m => m.type))
    types.forEach(type => {
      expect(typeColorMap[type]).toBeDefined()
    })
  })

  it('coordinates are within valid range', () => {
    sortedMemories.forEach(m => {
      expect(m.location.lng).toBeGreaterThanOrEqual(-180)
      expect(m.location.lng).toBeLessThanOrEqual(180)
      expect(m.location.lat).toBeGreaterThanOrEqual(-90)
      expect(m.location.lat).toBeLessThanOrEqual(90)
    })
  })
})
