export interface Product {
  id: string
  name: string
  price: number
  category: string
  image: string
  stock: number
  description?: string
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface Order {
  id: string
  items: CartItem[]
  total: number
  paymentMethod: 'cash' | 'card' | 'mobile'
  timestamp: Date
  status: 'completed' | 'pending' | 'cancelled'
}

export type PaymentMethod = 'cash' | 'card' | 'mobile'
