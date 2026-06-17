import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import {
  Pattern,
  CarvingRecord,
  PasteRecord,
  DyeRecord,
  DryRecord,
  Product,
  CustomOrder,
  ExperienceCourse
} from '@/types';
import { patterns as initialPatterns } from '@/data/patterns';
import {
  carvingRecords as initialCarvingRecords,
  pasteRecords as initialPasteRecords,
  dyeRecords as initialDyeRecords,
  dryRecords as initialDryRecords
} from '@/data/craftRecords';
import {
  products as initialProducts,
  customOrders as initialOrders,
  experienceCourses as initialCourses
} from '@/data/products';

export interface BookingRecord {
  id: string;
  courseId: string;
  courseTitle: string;
  customerName: string;
  customerPhone: string;
  people: number;
  bookTime: string;
}

interface AppState {
  patterns: Pattern[];
  carvingRecords: CarvingRecord[];
  pasteRecords: PasteRecord[];
  dyeRecords: DyeRecord[];
  dryRecords: DryRecord[];
  products: Product[];
  orders: CustomOrder[];
  courses: ExperienceCourse[];
  bookings: BookingRecord[];

  addPattern: (pattern: Omit<Pattern, 'id' | 'createTime' | 'usageCount'>) => void;
  addCarvingRecord: (record: Omit<CarvingRecord, 'id'>) => void;
  addPasteRecord: (record: Omit<PasteRecord, 'id'>) => void;
  addDyeRecord: (record: Omit<DyeRecord, 'id'>) => void;
  addDryRecord: (record: Omit<DryRecord, 'id'>) => void;
  addProduct: (product: Omit<Product, 'id' | 'createTime' | 'sales' | 'status'>) => void;
  addOrder: (order: Omit<CustomOrder, 'id' | 'orderNo' | 'status' | 'progress' | 'createTime'>) => void;

  advanceOrderStatus: (orderId: string) => void;
  updateOrderDeposit: (orderId: string, newDeposit: number) => void;

  bookCourse: (courseId: string, customerName: string, customerPhone: string, people: number) => { success: boolean; message: string };
  getBookingsByPhone: (phone: string) => BookingRecord[];

  resetAll: () => void;
}

const generateId = () => Math.random().toString(36).substring(2, 10) + Date.now().toString(36);

const generateOrderNo = () => {
  const date = new Date();
  const dateStr = `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${String(date.getDate()).padStart(2, '0')}`;
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `BL${dateStr}${random}`;
};

const statusOrder: CustomOrder['status'][] = ['pending', 'in_progress', 'completed', 'delivered'];

const progressMap: Record<CustomOrder['status'], number> = {
  pending: 0,
  in_progress: 50,
  completed: 80,
  delivered: 100,
  cancelled: 0
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      patterns: initialPatterns,
      carvingRecords: initialCarvingRecords,
      pasteRecords: initialPasteRecords,
      dyeRecords: initialDyeRecords,
      dryRecords: initialDryRecords,
      products: initialProducts,
      orders: initialOrders,
      courses: initialCourses,
      bookings: [],

      addPattern: (pattern) =>
        set((state) => ({
          patterns: [
            {
              ...pattern,
              id: generateId(),
              createTime: new Date().toISOString().split('T')[0],
              usageCount: 0
            },
            ...state.patterns
          ]
        })),

      addCarvingRecord: (record) =>
        set((state) => ({
          carvingRecords: [{ ...record, id: generateId() }, ...state.carvingRecords]
        })),

      addPasteRecord: (record) =>
        set((state) => ({
          pasteRecords: [{ ...record, id: generateId() }, ...state.pasteRecords]
        })),

      addDyeRecord: (record) =>
        set((state) => ({
          dyeRecords: [{ ...record, id: generateId() }, ...state.dyeRecords]
        })),

      addDryRecord: (record) =>
        set((state) => ({
          dryRecords: [{ ...record, id: generateId() }, ...state.dryRecords]
        })),

      addProduct: (product) =>
        set((state) => ({
          products: [
            {
              ...product,
              id: generateId(),
              createTime: new Date().toISOString().split('T')[0],
              sales: 0,
              status: product.stock > 0 ? 'in_stock' : 'out_of_stock'
            },
            ...state.products
          ]
        })),

      addOrder: (order) =>
        set((state) => ({
          orders: [
            {
              ...order,
              id: generateId(),
              orderNo: generateOrderNo(),
              status: 'pending',
              progress: 0,
              createTime: new Date().toISOString().split('T')[0]
            },
            ...state.orders
          ]
        })),

      advanceOrderStatus: (orderId) =>
        set((state) => {
          const orders = state.orders.map((order) => {
            if (order.id !== orderId) return order;
            if (order.status === 'cancelled' || order.status === 'delivered') return order;

            const currentIndex = statusOrder.indexOf(order.status);
            if (currentIndex < 0 || currentIndex >= statusOrder.length - 1) return order;

            const nextStatus = statusOrder[currentIndex + 1];
            return {
              ...order,
              status: nextStatus,
              progress: progressMap[nextStatus],
              actualTime: nextStatus === 'delivered' ? new Date().toISOString().split('T')[0] : order.actualTime
            };
          });
          return { orders };
        }),

      updateOrderDeposit: (orderId, newDeposit) =>
        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === orderId ? { ...order, deposit: newDeposit } : order
          )
        })),

      bookCourse: (courseId, customerName, customerPhone, people) => {
        const state = get();
        const course = state.courses.find((c) => c.id === courseId);

        if (!course) {
          return { success: false, message: '课程不存在' };
        }

        if (course.bookedCount + people > course.maxPeople) {
          const available = course.maxPeople - course.bookedCount;
          return { success: false, message: `名额不足，仅剩${available}个名额` };
        }

        const booking: BookingRecord = {
          id: generateId(),
          courseId,
          courseTitle: course.title,
          customerName,
          customerPhone,
          people,
          bookTime: new Date().toISOString()
        };

        set((state) => ({
          courses: state.courses.map((c) =>
            c.id === courseId ? { ...c, bookedCount: c.bookedCount + people } : c
          ),
          bookings: [booking, ...state.bookings]
        }));

        return { success: true, message: `预约成功！已预约${people}个名额` };
      },

      getBookingsByPhone: (phone) => {
        return get().bookings.filter((b) => b.customerPhone === phone);
      },

      resetAll: () =>
        set({
          patterns: initialPatterns,
          carvingRecords: initialCarvingRecords,
          pasteRecords: initialPasteRecords,
          dyeRecords: initialDyeRecords,
          dryRecords: initialDryRecords,
          products: initialProducts,
          orders: initialOrders,
          courses: initialCourses,
          bookings: []
        })
    }),
    {
      name: 'blue-calico-store',
      storage: createJSONStorage(() => {
        if (typeof window !== 'undefined') {
          return {
            getItem: (name) => window.localStorage.getItem(name),
            setItem: (name, value) => window.localStorage.setItem(name, value),
            removeItem: (name) => window.localStorage.removeItem(name)
          };
        }
        return {
          getItem: () => null,
          setItem: () => {},
          removeItem: () => {}
        };
      })
    }
  )
);
