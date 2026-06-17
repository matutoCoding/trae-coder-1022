import { CarvingRecord, PasteRecord, DyeRecord, DryRecord, CraftSummary } from '@/types';

export const carvingRecords: CarvingRecord[] = [
  {
    id: 'c1',
    patternId: '1',
    patternName: '百子图',
    material: '柿漆油纸',
    thickness: '0.3mm',
    tool: '平口凿、圆口凿、斜口凿',
    startTime: '2024-06-15 09:00',
    endTime: '2024-06-15 17:30',
    duration: 480,
    hollowTechnique: '采用阳刻与阴刻结合，人物面部精细处用小口径圆凿，衣纹用平口凿',
    quality: 'excellent',
    notes: '百子图人物众多，需特别注意线条流畅度，童子面部表情要生动自然',
    imageUrl: 'https://picsum.photos/id/1025/400/300',
    artisan: '李师傅'
  },
  {
    id: 'c2',
    patternId: '2',
    patternName: '龙凤呈祥',
    material: '桐木板',
    thickness: '1.5mm',
    tool: '平口凿、圆口凿、三角凿',
    startTime: '2024-06-16 08:30',
    endTime: '2024-06-16 18:00',
    duration: 540,
    hollowTechnique: '龙鳞采用鱼鳞纹刻法，凤羽采用放射状线条，需注意龙爪的力量感',
    quality: 'excellent',
    notes: '龙凤纹样线条复杂，建议先在纸样上练习再正式刻版',
    imageUrl: 'https://picsum.photos/id/1074/400/300',
    artisan: '王师傅'
  },
  {
    id: 'c3',
    patternId: '5',
    patternName: '万字不断头',
    material: '柿漆油纸',
    thickness: '0.3mm',
    tool: '平口凿',
    startTime: '2024-06-17 09:00',
    endTime: '2024-06-17 11:30',
    duration: 150,
    hollowTechnique: '几何纹样需保持线条均匀，转角处要干脆利落',
    quality: 'good',
    notes: '连续纹样要注意衔接处的精准度，避免出现错位',
    imageUrl: 'https://picsum.photos/id/1043/400/300',
    artisan: '张师傅'
  }
];

export const pasteRecords: PasteRecord[] = [
  {
    id: 'p1',
    patternId: '1',
    patternName: '百子图',
    formula: '传统石灰黄豆浆',
    ingredients: {
      lime: 500,
      soybean: 300,
      water: 1000,
      other: '少量糯米粉增加粘性'
    },
    viscosity: '适中，拉起成丝不断',
    thickness: '0.5mm',
    scrapeTool: '牛角刮刀',
    clothType: '纯棉土布',
    clothSize: '150cm × 200cm',
    startTime: '2024-06-16 09:00',
    endTime: '2024-06-16 10:30',
    quality: 'excellent',
    notes: '刮浆时力度要均匀，避免出现薄厚不均的情况，人物细部要特别小心',
    imageUrl: 'https://picsum.photos/id/1025/400/300',
    artisan: '李师傅'
  },
  {
    id: 'p2',
    patternId: '3',
    patternName: '连年有余',
    formula: '改良防染浆',
    ingredients: {
      lime: 450,
      soybean: 350,
      water: 900,
      other: '加入10g滑石粉增加细腻度'
    },
    viscosity: '略稠',
    thickness: '0.6mm',
    scrapeTool: '不锈钢刮刀',
    clothType: '亚麻混纺',
    clothSize: '120cm × 180cm',
    startTime: '2024-06-17 14:00',
    endTime: '2024-06-17 15:15',
    quality: 'good',
    notes: '鱼鳞片需要刮浆饱满，确保染色后线条清晰',
    imageUrl: 'https://picsum.photos/id/1069/400/300',
    artisan: '王师傅'
  }
];

export const dyeRecords: DyeRecord[] = [
  {
    id: 'd1',
    pasteRecordId: 'p1',
    patternName: '百子图',
    indigoFormula: '传统发酵靛蓝',
    indigoContent: 3,
    temperature: 25,
    phValue: 10.5,
    dipCount: 8,
    dipRecords: [
      { order: 1, duration: 5, oxidationTime: 10, colorDepth: '浅蓝' },
      { order: 2, duration: 5, oxidationTime: 10, colorDepth: '淡蓝' },
      { order: 3, duration: 8, oxidationTime: 15, colorDepth: '天蓝' },
      { order: 4, duration: 8, oxidationTime: 15, colorDepth: '湖蓝' },
      { order: 5, duration: 10, oxidationTime: 20, colorDepth: '宝蓝' },
      { order: 6, duration: 10, oxidationTime: 20, colorDepth: '靛蓝' },
      { order: 7, duration: 12, oxidationTime: 25, colorDepth: '深蓝' },
      { order: 8, duration: 15, oxidationTime: 30, colorDepth: '藏青' }
    ],
    vatMaintenance: '每日添加麦芽糖50g，靛蓝粉20g，搅拌30分钟',
    startTime: '2024-06-17 08:00',
    endTime: '2024-06-17 16:30',
    colorResult: '纯正藏青色，花色清晰',
    quality: 'excellent',
    notes: '染缸状态良好，氧化充分，最后一次浸染后需彻底氧化再清洗',
    imageUrl: 'https://picsum.photos/id/1025/400/300',
    artisan: '李师傅'
  },
  {
    id: 'd2',
    pasteRecordId: 'p2',
    patternName: '连年有余',
    indigoFormula: '天然板蓝靛',
    indigoContent: 2.5,
    temperature: 27,
    phValue: 10.2,
    dipCount: 6,
    dipRecords: [
      { order: 1, duration: 5, oxidationTime: 10, colorDepth: '浅蓝' },
      { order: 2, duration: 6, oxidationTime: 12, colorDepth: '淡蓝' },
      { order: 3, duration: 8, oxidationTime: 15, colorDepth: '天蓝' },
      { order: 4, duration: 10, oxidationTime: 18, colorDepth: '湖蓝' },
      { order: 5, duration: 12, oxidationTime: 20, colorDepth: '宝蓝' },
      { order: 6, duration: 15, oxidationTime: 25, colorDepth: '靛蓝' }
    ],
    vatMaintenance: '添加酒糟100g，石灰50g调节pH值',
    startTime: '2024-06-18 09:00',
    endTime: '2024-06-18 14:30',
    colorResult: '明亮靛蓝色，层次分明',
    quality: 'good',
    notes: '水温略高，浸染时间适当缩短，避免上色过快导致发花',
    imageUrl: 'https://picsum.photos/id/1069/400/300',
    artisan: '王师傅'
  }
];

export const dryRecords: DryRecord[] = [
  {
    id: 'dr1',
    dyeRecordId: 'd1',
    patternName: '百子图',
    weather: '晴天',
    temperature: 28,
    humidity: 55,
    startTime: '2024-06-18 08:00',
    endTime: '2024-06-18 16:00',
    duration: 480,
    ashScrapeTool: '竹刀、毛刷',
    ashScrapeCount: 3,
    washingMethod: '清水浸泡30分钟，反复冲洗至水清澈',
    softening: '加入白醋100ml，浸泡20分钟',
    quality: 'excellent',
    notes: '晴天晾晒效果好，布面干燥均匀，刮灰彻底，图案清晰',
    imageUrl: 'https://picsum.photos/id/1025/400/300',
    artisan: '李师傅'
  },
  {
    id: 'dr2',
    dyeRecordId: 'd2',
    patternName: '连年有余',
    weather: '多云',
    temperature: 26,
    humidity: 65,
    startTime: '2024-06-19 09:00',
    endTime: '2024-06-19 18:00',
    duration: 540,
    ashScrapeTool: '竹刀、软毛刷',
    ashScrapeCount: 4,
    washingMethod: '流水冲洗，配合软刷刷洗',
    softening: '加入适量柔顺剂，手工揉搓',
    quality: 'good',
    notes: '多云天气晾晒时间延长，需注意翻面确保均匀干燥',
    imageUrl: 'https://picsum.photos/id/1069/400/300',
    artisan: '王师傅'
  }
];

export const craftSummary: CraftSummary[] = [
  {
    type: 'carving',
    name: '刻版记录',
    count: 36,
    todayCount: 2,
    description: '花版雕刻工艺记录，记录版材、工具、镂空技巧'
  },
  {
    type: 'paste',
    name: '刮浆防染',
    count: 48,
    todayCount: 3,
    description: '防染浆调配与刮浆工艺，记录配方、粘度、厚度'
  },
  {
    type: 'dye',
    name: '靛蓝染制',
    count: 52,
    todayCount: 1,
    description: '靛蓝浸染工艺，记录染缸养护、浸染次数、氧化时间'
  },
  {
    type: 'dry',
    name: '晾晒刮灰',
    count: 45,
    todayCount: 2,
    description: '晾晒刮灰工艺，记录天气、晾晒时间、刮灰次数'
  }
];
