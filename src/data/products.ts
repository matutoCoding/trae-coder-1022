import { Product, CustomOrder, ExperienceCourse } from '@/types';

export const products: Product[] = [
  {
    id: 'pr1',
    name: '百子图蓝印花布门帘',
    type: '家居',
    patternName: '百子图',
    patternId: '1',
    clothType: '纯棉土布',
    size: '90cm × 150cm',
    color: '藏青色',
    colorDifference: 'ΔE 1.2',
    colorLevel: 'A',
    craftRecordIds: ['c1', 'p1', 'd1', 'dr1'],
    createTime: '2024-06-19',
    price: 680,
    stock: 12,
    sales: 36,
    status: 'in_stock',
    description: '传统百子图纹样，寓意多子多福。采用天然靛蓝染料，手工印染，每一件都是独一无二的艺术品。适合用于家居门帘、窗帘装饰。',
    imageUrls: [
      'https://picsum.photos/id/1025/400/400',
      'https://picsum.photos/id/1025/400/400',
      'https://picsum.photos/id/1025/400/400'
    ],
    tags: ['热销', '经典', '家居']
  },
  {
    id: 'pr2',
    name: '连年有余蓝印花布方巾',
    type: '配饰',
    patternName: '连年有余',
    patternId: '3',
    clothType: '纯棉细布',
    size: '55cm × 55cm',
    color: '靛蓝色',
    colorDifference: 'ΔE 1.8',
    colorLevel: 'A',
    craftRecordIds: ['c3', 'p2', 'd2', 'dr2'],
    createTime: '2024-06-20',
    price: 128,
    stock: 45,
    sales: 128,
    status: 'in_stock',
    description: '连年有余纹样，寓意年年有余。精选纯棉细布，手感柔软，可作头巾、围巾、装饰巾使用，是送礼佳品。',
    imageUrls: [
      'https://picsum.photos/id/1069/400/400',
      'https://picsum.photos/id/1069/400/400'
    ],
    tags: ['热销', '配饰', '礼品']
  },
  {
    id: 'pr3',
    name: '万字纹蓝印花布桌布',
    type: '家居',
    patternName: '万字不断头',
    patternId: '5',
    clothType: '亚麻混纺',
    size: '140cm × 180cm',
    color: '湖蓝色',
    colorDifference: 'ΔE 2.1',
    colorLevel: 'B',
    craftRecordIds: ['c3', 'p1', 'd2', 'dr1'],
    createTime: '2024-06-18',
    price: 480,
    stock: 8,
    sales: 24,
    status: 'in_stock',
    description: '万字不断头纹样，寓意万事如意、福寿绵长。亚麻混纺材质，透气耐磨，适合餐桌、书桌装饰。',
    imageUrls: [
      'https://picsum.photos/id/1043/400/400',
      'https://picsum.photos/id/1043/400/400'
    ],
    tags: ['家居', '新品']
  },
  {
    id: 'pr4',
    name: '龙凤呈祥蓝印花布旗袍',
    type: '服饰',
    patternName: '龙凤呈祥',
    patternId: '2',
    clothType: '真丝缎面',
    size: 'M/L/XL定制',
    color: '宝蓝色',
    colorDifference: 'ΔE 0.9',
    colorLevel: 'A',
    craftRecordIds: ['c2', 'p1', 'd1', 'dr1'],
    createTime: '2024-06-15',
    price: 2880,
    stock: 0,
    sales: 12,
    status: 'out_of_stock',
    description: '龙凤呈祥纹样，寓意吉祥如意。真丝缎面材质，光泽柔和，定制款旗袍，适合婚庆、晚宴等重要场合。',
    imageUrls: [
      'https://picsum.photos/id/1074/400/400',
      'https://picsum.photos/id/1074/400/400',
      'https://picsum.photos/id/1074/400/400'
    ],
    tags: ['定制', '服饰', '高端']
  },
  {
    id: 'pr5',
    name: '梅兰竹菊蓝印花布靠垫套',
    type: '家居',
    patternName: '梅兰竹菊',
    patternId: '4',
    clothType: '纯棉帆布',
    size: '45cm × 45cm',
    color: '天蓝色',
    colorDifference: 'ΔE 1.5',
    colorLevel: 'A',
    craftRecordIds: ['c1', 'p2', 'd2', 'dr2'],
    createTime: '2024-06-17',
    price: 168,
    stock: 30,
    sales: 56,
    status: 'in_stock',
    description: '梅兰竹菊四君子纹样，寓意君子之风。纯棉帆布材质，厚实耐用，一套四个，为家居增添文人雅趣。',
    imageUrls: [
      'https://picsum.photos/id/1062/400/400',
      'https://picsum.photos/id/1062/400/400'
    ],
    tags: ['家居', '热销']
  },
  {
    id: 'pr6',
    name: '五福捧寿蓝印花布寿幛',
    type: '礼品',
    patternName: '五福捧寿',
    patternId: '8',
    clothType: '纯棉贡缎',
    size: '80cm × 120cm',
    color: '藏青色',
    colorDifference: 'ΔE 1.1',
    colorLevel: 'A',
    craftRecordIds: ['c2', 'p1', 'd1', 'dr1'],
    createTime: '2024-06-16',
    price: 880,
    stock: 5,
    sales: 18,
    status: 'reserved',
    description: '五福捧寿纹样，寓意五福临门、健康长寿。纯棉贡缎材质，手感细腻，是祝寿送礼的上佳之选。',
    imageUrls: [
      'https://picsum.photos/id/1021/400/400',
      'https://picsum.photos/id/1021/400/400'
    ],
    tags: ['礼品', '祝寿']
  }
];

export const customOrders: CustomOrder[] = [
  {
    id: 'co1',
    orderNo: 'DY202406001',
    customerName: '张先生',
    customerPhone: '138****8888',
    productType: '服饰-旗袍',
    patternId: '2',
    patternName: '龙凤呈祥',
    size: 'L码定制',
    color: '宝蓝色',
    requirements: '领口做改良设计，裙摆加长5cm，内衬使用真丝面料。',
    quantity: 1,
    price: 3280,
    deposit: 1000,
    status: 'in_progress',
    progress: 60,
    createTime: '2024-06-10',
    expectedTime: '2024-07-10',
    notes: '客户用于女儿婚礼穿着，要求工期务必保证。',
    imageUrls: [
      'https://picsum.photos/id/1074/400/400'
    ]
  },
  {
    id: 'co2',
    orderNo: 'DY202406002',
    customerName: '李女士',
    customerPhone: '139****6666',
    productType: '家居-窗帘',
    patternId: '6',
    patternName: '缠枝莲',
    size: '280cm × 250cm × 2片',
    color: '湖蓝色',
    requirements: '窗帘需要做遮光处理，帘头配同色系纱幔。',
    quantity: 2,
    price: 2680,
    deposit: 800,
    status: 'pending',
    progress: 0,
    createTime: '2024-06-18',
    expectedTime: '2024-07-25',
    notes: '新房装修用，希望能提前完成。',
    imageUrls: [
      'https://picsum.photos/id/1041/400/400'
    ]
  },
  {
    id: 'co3',
    orderNo: 'DY202406003',
    customerName: '王女士',
    customerPhone: '137****5555',
    productType: '配饰-围巾',
    patternId: '10',
    patternName: '喜鹊登梅',
    size: '65cm × 180cm',
    color: '靛蓝色',
    requirements: '材质选用桑蚕丝，需手工卷边，包装要精美。',
    quantity: 5,
    price: 680,
    deposit: 1000,
    status: 'completed',
    progress: 100,
    createTime: '2024-06-05',
    expectedTime: '2024-06-20',
    actualTime: '2024-06-19',
    notes: '客户作为伴手礼赠送外宾，已完成交付。',
    imageUrls: [
      'https://picsum.photos/id/1047/400/400'
    ]
  },
  {
    id: 'co4',
    orderNo: 'DY202406004',
    customerName: '陈先生',
    customerPhone: '136****4444',
    productType: '家居-床品四件套',
    patternId: '12',
    patternName: '宝相花',
    size: '1.8米床',
    color: '藏青色',
    requirements: '面料选用长绒棉，需做预缩水处理，绣客户姓氏缩写。',
    quantity: 1,
    price: 4880,
    deposit: 1500,
    status: 'delivered',
    progress: 100,
    createTime: '2024-05-20',
    expectedTime: '2024-06-20',
    actualTime: '2024-06-18',
    notes: '客户乔迁新居礼物，非常满意已推荐朋友。',
    imageUrls: [
      'https://picsum.photos/id/1072/400/400'
    ]
  },
  {
    id: 'co5',
    orderNo: 'DY202406005',
    customerName: '刘女士',
    customerPhone: '135****3333',
    productType: '服饰-连衣裙',
    patternId: '9',
    patternName: '回纹',
    size: 'M码',
    color: '浅蓝色',
    requirements: '简约款式，腰间系带，长度到脚踝。',
    quantity: 2,
    price: 980,
    deposit: 500,
    status: 'pending',
    progress: 0,
    createTime: '2024-06-19',
    expectedTime: '2024-07-15',
    notes: '姐妹两人同款不同色，一件浅蓝色一件靛蓝色。',
    imageUrls: [
      'https://picsum.photos/id/1039/400/400'
    ]
  }
];

export const experienceCourses: ExperienceCourse[] = [
  {
    id: 'ec1',
    title: '蓝印花布初体验：刻版与刮浆',
    type: '入门体验',
    description: '了解蓝印花布的历史文化，学习基础刻版技巧，亲手完成一块小纹样花版，并体验刮浆工艺。',
    content: [
      '蓝印花布历史文化讲解',
      '认识工具与材料',
      '基础刻版技法练习',
      '完成小纹样花版雕刻',
      '刮浆防染工艺体验',
      '作品讲解与交流'
    ],
    duration: '3小时',
    price: 268,
    maxPeople: 8,
    bookedCount: 5,
    date: '2024-06-22',
    time: '14:00-17:00',
    location: '蓝印花布染坊工坊',
    instructor: '李师傅',
    imageUrl: 'https://picsum.photos/id/1025/600/400',
    status: 'upcoming'
  },
  {
    id: 'ec2',
    title: '靛蓝染制深度体验',
    type: '进阶课程',
    description: '深入了解靛蓝染料的奥秘，学习染缸养护知识，亲手完成8次浸染，制作一条属于自己的靛蓝围巾。',
    content: [
      '靛蓝染料历史与文化',
      '染缸养护知识讲解',
      '浸染与氧化原理',
      '8次浸染实操',
      '晾晒与后处理',
      '作品分享与点评'
    ],
    duration: '4小时',
    price: 388,
    maxPeople: 6,
    bookedCount: 6,
    date: '2024-06-23',
    time: '10:00-14:00',
    location: '蓝印花布染坊染缸区',
    instructor: '王师傅',
    imageUrl: 'https://picsum.photos/id/1069/600/400',
    status: 'upcoming'
  },
  {
    id: 'ec3',
    title: '非遗传承人亲授：完整工艺流程',
    type: '大师课程',
    description: '由国家级非遗传承人亲授，完整学习蓝印花布从设计到成品的全部工艺流程，是不可多得的深度学习机会。',
    content: [
      '传统纹样设计理念',
      '花版雕刻高级技巧',
      '防染浆古法调配',
      '刮浆工艺实操',
      '靛蓝染制全套流程',
      '晾晒刮灰与后处理',
      '作品点评与大师合影'
    ],
    duration: '2天',
    price: 2880,
    maxPeople: 4,
    bookedCount: 3,
    date: '2024-07-06 至 2024-07-07',
    time: '每天 09:00-17:00',
    location: '蓝印花布染坊传承基地',
    instructor: '非遗传承人 张大师',
    imageUrl: 'https://picsum.photos/id/1074/600/400',
    status: 'upcoming'
  }
];
