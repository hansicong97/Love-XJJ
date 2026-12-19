import { storage } from '@/utils/storage.js'

describe('storage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('get returns fallback when key absent', () => {
    expect(storage.get('nonexistent')).toBe(null)
    expect(storage.get('nonexistent', 'default')).toBe('default')
  })

  it('set and get roundtrips JSON', () => {
    storage.set('test', { a: 1, b: 'hello' })
    expect(storage.get('test')).toEqual({ a: 1, b: 'hello' })
  })

  it('set and get works with primitives', () => {
    storage.set('num', 42)
    expect(storage.get('num')).toBe(42)
    storage.set('bool', true)
    expect(storage.get('bool')).toBe(true)
  })

  it('remove deletes key', () => {
    storage.set('to-remove', 'value')
    storage.remove('to-remove')
    expect(storage.get('to-remove')).toBe(null)
  })

  it('get returns fallback on JSON parse error', () => {
    localStorage.setItem('love-xjj.bad-json', 'not-valid-json{')
    expect(storage.get('bad-json', 'fallback')).toBe('fallback')
  })

  it('set wraps in try-catch', () => {
    // Should not throw even with restricted localStorage
    expect(() => storage.set('key', 'val')).not.toThrow()
  })
})
