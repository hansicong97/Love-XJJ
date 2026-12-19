/**
 * 记忆数据（时间线 + 地图共用的核心）
 * --------------------------------------------------------------
 * 每条记录既是时间线节点，也是地图标记。
 *
 * type 取值：
 *   - milestone     里程碑（第一次见面、表白、求婚等，建议加 pinned）
 *   - travel        旅行（建议提供 route 数组）
 *   - daily         日常
 *   - anniversary   纪念日
 *
 * Location 经纬度（WGS84）：
 *   - lng: 经度 (-180 ~ 180)
 *   - lat: 纬度 (-90 ~ 90)
 *
 * 照片：建议 /photos/m-{id}-{idx}.jpg
 */

/**
 * @typedef {Object} Location
 * @property {number} lng
 * @property {number} lat
 * @property {string} name
 * @property {string} [address]
 *
 * @typedef {Object} Memory
 * @property {string} id
 * @property {string} date
 * @property {string} [endDate]
 * @property {'milestone'|'travel'|'daily'|'anniversary'} type
 * @property {string} title
 * @property {string} description
 * @property {Location} location
 * @property {Location[]} [route]
 * @property {string[]} [photos]
 * @property {string} [songId]
 * @property {string} [color]
 * @property {boolean} [pinned]
 */

/** @type {Memory[]} */
export const memories = [
  {
    id: 'm-001',
    date: '2022-10-01',
    type: 'milestone',
    title: '第一次见面',
    description:
      '国庆的王府井人很多。你穿了一件白色的连衣裙，站在书店门口抬头看招牌。\n\n' +
      '那天我们聊了四个小时，说好下次一起去故宫。\n\n' +
      '我后来才意识到，**那天其实就是一切的开始**。',
    location: {
      lng: 116.4105,
      lat: 39.9146,
      name: '北京·王府井',
      address: '北京市东城区王府井大街',
    },
    photos: ['/photos/m-001-1.jpg'],
    pinned: true,
  },

  {
    id: 'm-002',
    date: '2022-10-05',
    type: 'daily',
    title: '说好的故宫',
    description: '从午门走到神武门，你说最喜欢的是珍宝馆里那只翠玉白菜。',
    location: {
      lng: 116.3974,
      lat: 39.9163,
      name: '北京·故宫',
      address: '北京市东城区景山前街 4 号',
    },
    photos: ['/photos/m-002-1.jpg', '/photos/m-002-2.jpg'],
  },

  {
    id: 'm-003',
    date: '2022-12-24',
    type: 'milestone',
    title: '平安夜的告白',
    description:
      '什刹海的冰面反着灯光。我攥着手心的苹果走过去的时候，手在抖。\n\n' +
      '"要不要试试——和我在一起？"\n\n' +
      '你低头笑了很久，然后说好。',
    location: {
      lng: 116.3831,
      lat: 39.9415,
      name: '北京·什刹海',
    },
    photos: ['/photos/m-003-1.jpg'],
    pinned: true,
    color: '#ffb3c7',
  },

  {
    id: 'm-004',
    date: '2023-02-14',
    type: 'milestone',
    title: '正式在一起',
    description:
      '情人节晚上 20:23，我们在故宫角楼边的长椅上互相交换了钥匙扣。\n\n' +
      '从这一天起，我们之间的每一天都有了编号。',
    location: {
      lng: 116.3906,
      lat: 39.9179,
      name: '北京·故宫角楼',
    },
    photos: ['/photos/m-004-1.jpg'],
    pinned: true,
    songId: 'song-001',
  },

  {
    id: 'm-005',
    date: '2023-05-01',
    endDate: '2023-05-05',
    type: 'travel',
    title: '五一 · 杭州之行',
    description:
      '从北京到杭州的高铁上你睡着了，脑袋靠在我肩膀上。\n\n' +
      '雷峰塔的日落、灵隐寺的钟、断桥的人潮——后来回想起来，' +
      '那五天比想象中还要长。',
    location: {
      lng: 120.1536,
      lat: 30.2875,
      name: '杭州·西湖',
    },
    route: [
      { lng: 116.3974, lat: 39.9163, name: '北京' },
      { lng: 121.4737, lat: 31.2304, name: '上海' },
      { lng: 120.1536, lat: 30.2875, name: '杭州' },
    ],
    photos: ['/photos/m-005-1.jpg', '/photos/m-005-2.jpg', '/photos/m-005-3.jpg'],
    songId: 'song-002',
  },

  {
    id: 'm-006',
    date: '2023-07-22',
    endDate: '2023-07-25',
    type: 'travel',
    title: '青岛的海',
    description:
      '第一次带你看海。你站在栈桥的栏杆边，回头叫我名字的样子——\n\n' +
      '我一辈子都记得。',
    location: {
      lng: 120.3826,
      lat: 36.0671,
      name: '青岛·栈桥',
    },
    route: [
      { lng: 116.3974, lat: 39.9163, name: '北京' },
      { lng: 120.3826, lat: 36.0671, name: '青岛' },
    ],
    photos: ['/photos/m-006-1.jpg'],
  },

  {
    id: 'm-007',
    date: '2023-10-01',
    type: 'anniversary',
    title: '初遇一周年',
    description: '又回到了王府井的那家书店。你说你还记得那天看到的招牌。',
    location: {
      lng: 116.4105,
      lat: 39.9146,
      name: '北京·王府井',
    },
    photos: ['/photos/m-007-1.jpg'],
  },

  {
    id: 'm-008',
    date: '2024-02-14',
    type: 'anniversary',
    title: '在一起一周年',
    description:
      '北京环球影城玩了一整天，你在哈利波特城堡下许了个愿。\n\n' +
      '我没问你许的是什么。',
    location: {
      lng: 116.6960,
      lat: 39.8633,
      name: '北京·环球影城',
    },
    photos: ['/photos/m-008-1.jpg', '/photos/m-008-2.jpg'],
    songId: 'song-001',
  },

  {
    id: 'm-009',
    date: '2024-05-01',
    endDate: '2024-05-06',
    type: 'travel',
    title: '成都 · 五天',
    description:
      '宽窄巷子的糖油果子、人民公园的盖碗茶、大熊猫基地蹲了一个上午。\n\n' +
      '最满足的是半夜走在玉林路上喝小酒。',
    location: {
      lng: 104.0665,
      lat: 30.5728,
      name: '成都·宽窄巷子',
    },
    route: [
      { lng: 116.3974, lat: 39.9163, name: '北京' },
      { lng: 108.9402, lat: 34.3416, name: '西安（中转）' },
      { lng: 104.0665, lat: 30.5728, name: '成都' },
    ],
    photos: ['/photos/m-009-1.jpg', '/photos/m-009-2.jpg'],
  },

  {
    id: 'm-010',
    date: '2024-08-20',
    endDate: '2024-08-23',
    type: 'travel',
    title: '重庆 · 8D 城市',
    description: '洪崖洞的灯光像被谁打翻了。你说这里像宫崎骏的世界。',
    location: {
      lng: 106.5784,
      lat: 29.5647,
      name: '重庆·洪崖洞',
    },
    route: [
      { lng: 116.3974, lat: 39.9163, name: '北京' },
      { lng: 106.5784, lat: 29.5647, name: '重庆' },
    ],
    photos: ['/photos/m-010-1.jpg'],
  },

  {
    id: 'm-011',
    date: '2024-12-25',
    endDate: '2024-12-29',
    type: 'travel',
    title: '哈尔滨的第一场雪',
    description:
      '你在中央大街吃马迭尔冰棍的样子太冷了。\n\n' +
      '索菲亚教堂广场上放起鸽子的瞬间，你哭了。',
    location: {
      lng: 126.5350,
      lat: 45.8038,
      name: '哈尔滨·中央大街',
    },
    route: [
      { lng: 116.3974, lat: 39.9163, name: '北京' },
      { lng: 126.5350, lat: 45.8038, name: '哈尔滨' },
    ],
    photos: ['/photos/m-011-1.jpg', '/photos/m-011-2.jpg'],
  },

  {
    id: 'm-012',
    date: '2025-02-14',
    endDate: '2025-02-20',
    type: 'anniversary',
    title: '两周年 · 三亚',
    description: '第二个情人节。你说希望以后每一年都能在不同的地方看海。',
    location: {
      lng: 109.5086,
      lat: 18.2528,
      name: '三亚·亚龙湾',
    },
    route: [
      { lng: 116.3974, lat: 39.9163, name: '北京' },
      { lng: 109.5086, lat: 18.2528, name: '三亚' },
    ],
    photos: ['/photos/m-012-1.jpg', '/photos/m-012-2.jpg'],
    pinned: true,
  },

  {
    id: 'm-013',
    date: '2025-05-02',
    endDate: '2025-05-05',
    type: 'travel',
    title: '西安 · 十三朝',
    description: '兵马俑、大雁塔、回民街的肉夹馍。你在城墙上骑着自行车笑得像个小孩。',
    location: {
      lng: 108.9402,
      lat: 34.3416,
      name: '西安·城墙',
    },
    route: [
      { lng: 116.3974, lat: 39.9163, name: '北京' },
      { lng: 108.9402, lat: 34.3416, name: '西安' },
    ],
    photos: ['/photos/m-013-1.jpg'],
  },

  {
    id: 'm-014',
    date: '2025-08-15',
    type: 'anniversary',
    title: '晶晶 26 岁生日',
    description: '在家给你做了长寿面。你许了三个愿望，只告诉我第三个。',
    location: {
      lng: 116.4074,
      lat: 39.9042,
      name: '北京·家',
    },
    photos: ['/photos/m-014-1.jpg'],
  },

  {
    id: 'm-015',
    date: '2025-10-01',
    type: 'anniversary',
    title: '初遇三周年',
    description:
      '国庆又来到王府井。书店已经搬走了。\n\n' +
      '但我记得那里曾经有一块招牌，你抬头看它的样子。',
    location: {
      lng: 116.4105,
      lat: 39.9146,
      name: '北京·王府井',
    },
    photos: ['/photos/m-015-1.jpg'],
  },

  {
    id: 'm-016',
    date: '2026-02-14',
    type: 'anniversary',
    title: '三周年 · 一个平常的晚上',
    description:
      '没去哪里旅行。在家做饭、看了部老电影。\n\n' +
      '你靠在我肩膀上说："这样就挺好。"',
    location: {
      lng: 116.4074,
      lat: 39.9042,
      name: '北京·家',
    },
    photos: ['/photos/m-016-1.jpg'],
    songId: 'song-001',
  },

  {
    id: 'm-017',
    date: '2026-05-01',
    endDate: '2026-05-04',
    type: 'travel',
    title: '苏州 · 园林四日',
    description:
      '拙政园、留园、平江路。\n\n' +
      '你在网师园的月到风来亭坐了很久，说下次一定要带你爸妈来。',
    location: {
      lng: 120.6196,
      lat: 31.2990,
      name: '苏州·拙政园',
    },
    route: [
      { lng: 116.3974, lat: 39.9163, name: '北京' },
      { lng: 120.6196, lat: 31.2990, name: '苏州' },
    ],
    photos: ['/photos/m-017-1.jpg', '/photos/m-017-2.jpg'],
  },
]

/** 类型 → 颜色映射 */
export const typeColorMap = {
  milestone:   '#ff7aa2',
  travel:      '#7adfff',
  daily:       '#e8c46d',
  anniversary: '#c56bff',
}

/** 升序排序后的记忆，视图层直接消费 */
export const sortedMemories = [...memories].sort(
  (a, b) => a.date.localeCompare(b.date)
)
