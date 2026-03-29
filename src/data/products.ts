export type Product = {
  id: string
  title: string
  subtitle: string
  price: number
  originPrice?: number
  image: string
  tag?: string
  /** 详情页展示文案 */
  detail?: string
}

export const banners = [
  { id: 'b1', title: '春季焕新', subtitle: '满299减50', image: 'https://picsum.photos/seed/mallb1/800/360' },
  { id: 'b2', title: '数码专场', subtitle: '限时 24h', image: 'https://picsum.photos/seed/mallb2/800/360' },
  { id: 'b3', title: '生活好物', subtitle: '第二件半价', image: 'https://picsum.photos/seed/mallb3/800/360' },
]

export const categories = [
  { id: 'c1', name: '推荐', icon: '✦' },
  { id: 'c2', name: '数码', icon: '⌘' },
  { id: 'c3', name: '服饰', icon: '◎' },
  { id: 'c4', name: '美妆', icon: '◇' },
  { id: 'c5', name: '家居', icon: '▢' },
  { id: 'c6', name: '食品', icon: '◈' },
  { id: 'c7', name: '母婴', icon: '○' },
  { id: 'c8', name: '更多', icon: '···' },
]

export const products: Product[] = [
  {
    id: 'p1',
    title: '无线降噪耳机 Pro',
    subtitle: '40h 续航 · 通透模式',
    price: 899,
    originPrice: 1299,
    image: 'https://picsum.photos/seed/p1/400/400',
    tag: '热卖',
    detail:
      '混合主动降噪，通透模式一键切换。单次续航约 8 小时，配合充电盒最长约 40 小时。支持空间音频与多设备无缝切换。',
  },
  {
    id: 'p2',
    title: '极简双肩包',
    subtitle: '防泼水面料',
    price: 268,
    image: 'https://picsum.photos/seed/p2/400/400',
    detail: '轻量化背负系统，防泼水面料，独立电脑隔层。适合日常通勤与短途出行。',
  },
  {
    id: 'p3',
    title: '智能手表 S9',
    subtitle: '血氧心率监测',
    price: 1599,
    originPrice: 1899,
    image: 'https://picsum.photos/seed/p3/400/400',
    tag: '新品',
    detail: '全天候显示，血氧与心率监测，支持多种运动模式。续航可达 18 小时，充电更快。',
  },
  {
    id: 'p4',
    title: '香薰蜡烛套装',
    subtitle: '三味礼盒',
    price: 128,
    image: 'https://picsum.photos/seed/p4/400/400',
    detail: '三款香型组合：雪松、柑橘、薰衣草。大豆蜡基，燃烧更干净，适合卧室与书房。',
  },
  {
    id: 'p5',
    title: '机械键盘 87 键',
    subtitle: '热插拔轴体',
    price: 459,
    originPrice: 599,
    image: 'https://picsum.photos/seed/p5/400/400',
    detail: '紧凑 87 配列，热插拔轴座，RGB 背光可调。PBT 键帽，打字手感稳定。',
  },
  {
    id: 'p6',
    title: '保温杯 500ml',
    subtitle: '12h 保温',
    price: 89,
    image: 'https://picsum.photos/seed/p6/400/400',
    detail: '真空双层结构，12 小时保温保冷。食品级不锈钢内胆，一键开合杯盖。',
  },
]

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}
