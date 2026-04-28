import type { Product, Order, CheckoutFormData, CartItem } from './types';
import { products as mockProducts, orders as mockOrders } from './mockData';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

let products = [...mockProducts];
let orders = [...mockOrders];

export const api = {
  products: {
    getAll: async (): Promise<Product[]> => {
      await delay(300);
      return products;
    },
    getById: async (id: string): Promise<Product | undefined> => {
      await delay(200);
      return products.find(p => p.id === id);
    },
    create: async (product: Omit<Product, 'id'>): Promise<Product> => {
      await delay(300);
      const newProduct: Product = {
        ...product,
        id: `${Date.now()}`,
      };
      products.push(newProduct);
      return newProduct;
    },
    update: async (id: string, data: Partial<Product>): Promise<Product> => {
      await delay(300);
      const index = products.findIndex(p => p.id === id);
      if (index === -1) throw new Error('Product not found');
      products[index] = { ...products[index], ...data };
      return products[index];
    },
    delete: async (id: string): Promise<void> => {
      await delay(300);
      products = products.filter(p => p.id !== id);
    },
  },
  orders: {
    getAll: async (): Promise<Order[]> => {
      await delay(300);
      return orders.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    },
    create: async (data: CheckoutFormData, cartItems: CartItem[]): Promise<Order> => {
      await delay(500);
      const newOrder: Order = {
        id: `ORD-${String(orders.length + 1).padStart(3, '0')}`,
        customerName: data.fullName,
        phone: data.phone,
        address: data.address,
        products: cartItems,
        total: cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
        paymentMethod: data.paymentMethod,
        status: 'pending',
        date: new Date().toISOString().split('T')[0],
      };
      orders.push(newOrder);
      return newOrder;
    },
    updateStatus: async (id: string, status: 'pending' | 'delivered'): Promise<Order> => {
      await delay(300);
      const index = orders.findIndex(o => o.id === id);
      if (index === -1) throw new Error('Order not found');
      orders[index].status = status;
      return orders[index];
    },
  },
};
