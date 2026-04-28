export interface Product {
  id: string;
  title: string;
  price: number;
  category: string;
  image: string;
  description: string;
  rating: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  products: CartItem[];
  total: number;
  paymentMethod: 'cash' | 'card';
  status: 'pending' | 'delivered';
  date: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  isAdmin: boolean;
}

export interface CheckoutFormData {
  fullName: string;
  phone: string;
  address: string;
  paymentMethod: 'cash' | 'card';
}
