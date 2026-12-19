/**
 * 双方信息 + 关系起点
 * --------------------------------------------------------------
 * 全局只读数据。被入口页倒计时、纪念日提醒等使用。
 *
 * 必填字段：
 *   - her.name / him.name
 *   - startAt（在一起的精确时刻，必须 ISO 8601 含时区）
 *   - motto（首页主标语）
 *
 * 可选字段：
 *   - alias（昵称）
 *   - anniversaries[]（额外纪念日）
 */

export default {
  // === 必填：双方称呼 ===
  her: {
    name: '晶晶',
    alias: '小宝贝',
  },
  him: {
    name: '远航',
    alias: '笨笨',
  },

  // === 必填：在一起的精确时刻 ===
  // 格式必须是带时区的 ISO 8601。中国大陆请使用 +08:00。
  // 这个值决定了入口页"已经在一起 X 天"的起算点。
  startAt: '2023-02-14T20:23:00+08:00',

  // === 必填：首页主标语 ===
  motto: '愿我们的故事，一直写下去。',

  // === 可选：纪念日清单 ===
  // type 字段建议从下表中选：
  //   meet / together / birthday-her / birthday-him / custom
  anniversaries: [
    { type: 'meet',         date: '2022-10-01', label: '初遇' },
    { type: 'together',     date: '2023-02-14', label: '在一起' },
    { type: 'birthday-her', date: '1999-08-15', label: '晶晶的生日' },
    { type: 'birthday-him', date: '1998-05-20', label: '远航的生日' },
    { type: 'custom',       date: '2022-12-24', label: '平安夜的告白' },
  ],
}
