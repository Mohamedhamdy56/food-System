/** Centralized React Query keys for cache consistency. */
export const queryKeys = {
  auth: {
    me: ['auth', 'me'],
  },
  catalog: {
    menu: ['catalog', 'menu'],
    featured: ['catalog', 'featured'],
    categories: ['catalog', 'categories'],
    products: (filters) => ['catalog', 'products', filters],
    product: (id) => ['catalog', 'product', id],
  },
  orders: {
    list: ['orders', 'list'],
    detail: (id) => ['orders', 'detail', id],
    tracking: (id) => ['orders', 'tracking', id],
  },
  cart: {
    current: ['cart', 'current'],
  },
  admin: {
    dashboard: ['admin', 'dashboard'],
    orders: (filters) => ['admin', 'orders', filters],
    products: (filters) => ['admin', 'products', filters],
  },
}
