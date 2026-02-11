import type { Product, Order } from '@/types'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

// Create headers with token if available
function getHeaders(): HeadersInit {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  }

  const token = localStorage.getItem('auth_token')
  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  return headers
}

// Auth API
export const authApi = {
  async register(data: { name: string; email: string; password: string; password_confirmation: string }) {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    })
    if (!response.ok) throw new Error('Registration failed')
    return response.json()
  },

  async login(email: string, password: string) {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ email, password }),
    })
    if (!response.ok) throw new Error('Login failed')
    const data = await response.json()
    if (data.token) {
      localStorage.setItem('auth_token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))
    }
    return data
  },

  async logout() {
    try {
      await fetch(`${API_URL}/auth/logout`, {
        method: 'POST',
        headers: getHeaders(),
      })
    } finally {
      localStorage.removeItem('auth_token')
      localStorage.removeItem('user')
    }
  },

  async getMe() {
    const response = await fetch(`${API_URL}/auth/me`, {
      method: 'GET',
      headers: getHeaders(),
    })
    if (!response.ok) throw new Error('Failed to fetch user')
    return response.json()
  },
}

// Products API
export const productsApi = {
  async getAll(): Promise<Product[]> {
    const response = await fetch(`${API_URL}/products`, {
      method: 'GET',
      headers: getHeaders(),
    })
    if (!response.ok) throw new Error('Failed to fetch products')
    return response.json()
  },

  async getById(id: string): Promise<Product> {
    const response = await fetch(`${API_URL}/products/${id}`, {
      method: 'GET',
      headers: getHeaders(),
    })
    if (!response.ok) throw new Error('Failed to fetch product')
    return response.json()
  },

  async create(data: Omit<Product, 'id'>): Promise<Product> {
    const response = await fetch(`${API_URL}/products`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    })
    if (!response.ok) throw new Error('Failed to create product')
    return response.json()
  },

  async update(id: string, data: Partial<Product>): Promise<Product> {
    const response = await fetch(`${API_URL}/products/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    })
    if (!response.ok) throw new Error('Failed to update product')
    return response.json()
  },

  async delete(id: string): Promise<void> {
    const response = await fetch(`${API_URL}/products/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    })
    if (!response.ok) throw new Error('Failed to delete product')
  },
}

// Orders API
export const ordersApi = {
  async getAll(): Promise<Order[]> {
    const response = await fetch(`${API_URL}/orders`, {
      method: 'GET',
      headers: getHeaders(),
    })
    if (!response.ok) throw new Error('Failed to fetch orders')
    return response.json()
  },

  async getById(id: string): Promise<Order> {
    const response = await fetch(`${API_URL}/orders/${id}`, {
      method: 'GET',
      headers: getHeaders(),
    })
    if (!response.ok) throw new Error('Failed to fetch order')
    return response.json()
  },

  async create(data: any): Promise<Order> {
    const response = await fetch(`${API_URL}/orders`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    })
    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.message || 'Failed to create order')
    }
    return response.json()
  },

  async update(id: string, data: Partial<Order>): Promise<Order> {
    const response = await fetch(`${API_URL}/orders/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    })
    if (!response.ok) throw new Error('Failed to update order')
    return response.json()
  },

  async delete(id: string): Promise<void> {
    const response = await fetch(`${API_URL}/orders/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    })
    if (!response.ok) throw new Error('Failed to delete order')
  },
}

// Cashiers API
export const cashiersApi = {
  async getAll() {
    const response = await fetch(`${API_URL}/cashiers`, {
      method: 'GET',
      headers: getHeaders(),
    })
    if (!response.ok) throw new Error('Failed to fetch cashiers')
    return response.json()
  },

  async getById(id: string) {
    const response = await fetch(`${API_URL}/cashiers/${id}`, {
      method: 'GET',
      headers: getHeaders(),
    })
    if (!response.ok) throw new Error('Failed to fetch cashier')
    return response.json()
  },

  async create(data: any) {
    const response = await fetch(`${API_URL}/cashiers`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    })
    if (!response.ok) throw new Error('Failed to create cashier')
    return response.json()
  },

  async update(id: string, data: any) {
    const response = await fetch(`${API_URL}/cashiers/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    })
    if (!response.ok) throw new Error('Failed to update cashier')
    return response.json()
  },

  async delete(id: string) {
    const response = await fetch(`${API_URL}/cashiers/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    })
    if (!response.ok) throw new Error('Failed to delete cashier')
  },
}
