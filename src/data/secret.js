/**
 * 专属密语彩蛋
 * --------------------------------------------------------------
 * ⚠️ 安全说明：
 *   - 前端哈希是"仪式感加密"，不是真正的安全机制
 *   - 不要在 reward 里放真实敏感信息
 *
 * 流程：
 *   1) 想好暗号原文（会 trim + 转小写后哈希）
 *   2) 用下方方法生成 SHA-256 填入 hash
 *   3) 用户输入时前端比对
 *
 * 生成哈希：
 *   浏览器：
 *     const t = '你的暗号';
 *     crypto.subtle.digest('SHA-256', new TextEncoder().encode(t.trim().toLowerCase()))
 *       .then(b => console.log(Array.from(new Uint8Array(b))
 *         .map(x => x.toString(16).padStart(2,'0')).join('')));
 *   Node：
 *     node -e "console.log(require('crypto').createHash('sha256').update('你的暗号'.trim().toLowerCase()).digest('hex'))"
 */

/**
 * @typedef {Object} SecretReward
 * @property {'letter'|'photo'|'video'} type
 * @property {string} title
 * @property {string} [body]
 * @property {string} [src]
 *
 * @typedef {Object} Secret
 * @property {string} id
 * @property {string} hint
 * @property {string} hash
 * @property {SecretReward} reward
 */

/**
 * 以下哈希对应的暗号（示例，上线前请替换为你们的真实暗号）：
 *   s-001 → "5201314"
 *   s-002 → "小宝贝"
 *   s-003 → "颐和园"
 */
/** @type {Secret[]} */
export const secrets = [
  {
    id: 's-001',
    hint: '一串只属于我们的数字',
    hash: 'c04d6e34aab689c5c0e68eb51753c843e032efa7c16427f8642ee07ab946e981', // 5201314
    reward: {
      type: 'letter',
      title: '第一个暗号解锁',
      body:
        '你猜到了。\n\n' +
        '520 1314——\n' +
        '从我第一次发给你的时候起，这串数字就成了我们之间的专属密码。\n\n' +
        '希望下一个 1314 天，你也在。',
    },
  },

  {
    id: 's-002',
    hint: '你最常被叫到的那个名字',
    hash: 'ed94f6a8c9bd26422f16f8f73ee679097ad5397289a11debdf840cd8bd03e090', // 小宝贝
    reward: {
      type: 'letter',
      title: '第二个暗号解锁',
      body:
        '"小宝贝" 是我从第一天起就想叫你的那个名字。\n\n' +
        '那时还不敢，\n' +
        '后来叫顺口了，\n' +
        '再后来就忘了有哪一天没叫过。',
    },
  },

  {
    id: 's-003',
    hint: '我第一次牵你手的那个地方',
    hash: '6d894d058151d20acb3f33ce997a6d6308747f1f547f99fa4b1bfc389955d4d8', // 颐和园
    reward: {
      type: 'letter',
      title: '第三个暗号解锁',
      body:
        '颐和园的十七孔桥上，秋天的风很大。\n\n' +
        '我走在你左边，\n' +
        '手背碰了你三次，\n' +
        '第四次，你把手伸进了我手心。\n\n' +
        '那是我第一次觉得——\n' +
        '原来秋天也是暖的。',
    },
  },
]
