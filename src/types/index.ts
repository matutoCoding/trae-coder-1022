export interface Pattern {
  id: string;
  name: string;
  category: string;
  meaning: string;
  description: string;
  origin: string;
  difficulty: 'easy' | 'medium' | 'hard';
  imageUrl: string;
  createTime: string;
  usageCount: number;
  tags: string[];
}

export interface CarvingRecord {
  id: string;
  patternId: string;
  patternName: string;
  material: string;
  thickness: string;
  tool: string;
  startTime: string;
  endTime: string;
  duration: number;
  hollowTechnique: string;
  quality: 'excellent' | 'good' | 'normal';
  notes: string;
  imageUrl: string;
  artisan: string;
}

export interface PasteRecord {
  id: string;
  patternId: string;
  patternName: string;
  formula: string;
  ingredients: {
    lime: number;
    soybean: number;
    water: number;
    other: string;
  };
  viscosity: string;
  thickness: string;
  scrapeTool: string;
  clothType: string;
  clothSize: string;
  startTime: string;
  endTime: string;
  quality: 'excellent' | 'good' | 'normal';
  notes: string;
  imageUrl: string;
  artisan: string;
}

export interface DyeRecord {
  id: string;
  pasteRecordId: string;
  patternName: string;
  indigoFormula: string;
  indigoContent: number;
  temperature: number;
  phValue: number;
  dipCount: number;
  dipRecords: {
    order: number;
    duration: number;
    oxidationTime: number;
    colorDepth: string;
  }[];
  vatMaintenance: string;
  startTime: string;
  endTime: string;
  colorResult: string;
  quality: 'excellent' | 'good' | 'normal';
  notes: string;
  imageUrl: string;
  artisan: string;
}

export interface DryRecord {
  id: string;
  dyeRecordId: string;
  patternName: string;
  weather: string;
  temperature: number;
  humidity: number;
  startTime: string;
  endTime: string;
  duration: number;
  ashScrapeTool: string;
  ashScrapeCount: number;
  washingMethod: string;
  softening: string;
  quality: 'excellent' | 'good' | 'normal';
  notes: string;
  imageUrl: string;
  artisan: string;
}

export interface Product {
  id: string;
  name: string;
  type: string;
  patternName: string;
  patternId: string;
  clothType: string;
  size: string;
  color: string;
  colorDifference: string;
  colorLevel: 'A' | 'B' | 'C';
  craftRecordIds: string[];
  createTime: string;
  price: number;
  stock: number;
  sales: number;
  status: 'in_stock' | 'out_of_stock' | 'reserved';
  description: string;
  imageUrls: string[];
  tags: string[];
}

export interface CustomOrder {
  id: string;
  orderNo: string;
  customerName: string;
  customerPhone: string;
  productType: string;
  patternId: string;
  patternName: string;
  size: string;
  color: string;
  requirements: string;
  quantity: number;
  price: number;
  deposit: number;
  status: 'pending' | 'in_progress' | 'completed' | 'delivered' | 'cancelled';
  progress: number;
  createTime: string;
  expectedTime: string;
  actualTime?: string;
  notes: string;
  imageUrls: string[];
}

export interface ExperienceCourse {
  id: string;
  title: string;
  type: string;
  description: string;
  content: string[];
  duration: string;
  price: number;
  maxPeople: number;
  bookedCount: number;
  date: string;
  time: string;
  location: string;
  instructor: string;
  imageUrl: string;
  status: 'upcoming' | 'ongoing' | 'completed';
}

export type CraftType = 'carving' | 'paste' | 'dye' | 'dry';

export interface CraftSummary {
  type: CraftType;
  name: string;
  count: number;
  todayCount: number;
  description: string;
}
