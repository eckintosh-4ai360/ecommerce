/**
 * API Client utilities for making HTTP requests
 * Supports mock data fallback for development
 */

export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}

export interface ApiError {
  message: string;
  status: number;
  code?: string;
}

class ApiClient {
  private baseUrl: string;
  private headers: Record<string, string>;

  constructor(baseUrl: string = '/api') {
    this.baseUrl = baseUrl;
    this.headers = {
      'Content-Type': 'application/json',
    };
  }

  /**
   * Set authorization token
   */
  setAuthToken(token: string) {
    this.headers['Authorization'] = `Bearer ${token}`;
  }

  /**
   * Clear authorization token
   */
  clearAuthToken() {
    delete this.headers['Authorization'];
  }

  /**
   * Make a GET request
   */
  async get<T>(endpoint: string, options?: RequestInit): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'GET',
      ...options,
    });
  }

  /**
   * Make a POST request
   */
  async post<T>(
    endpoint: string,
    body?: unknown,
    options?: RequestInit
  ): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: body ? JSON.stringify(body) : undefined,
      ...options,
    });
  }

  /**
   * Make a PUT request
   */
  async put<T>(
    endpoint: string,
    body?: unknown,
    options?: RequestInit
  ): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: body ? JSON.stringify(body) : undefined,
      ...options,
    });
  }

  /**
   * Make a PATCH request
   */
  async patch<T>(
    endpoint: string,
    body?: unknown,
    options?: RequestInit
  ): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PATCH',
      body: body ? JSON.stringify(body) : undefined,
      ...options,
    });
  }

  /**
   * Make a DELETE request
   */
  async delete<T>(endpoint: string, options?: RequestInit): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'DELETE',
      ...options,
    });
  }

  /**
   * Make a request with error handling
   */
  private async request<T>(
    endpoint: string,
    init: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`;

    try {
      const response = await fetch(url, {
        ...init,
        headers: {
          ...this.headers,
          ...(init.headers as Record<string, string>),
        },
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      return {
        data,
        status: response.status,
      };
    } catch (error) {
      const apiError: ApiError = {
        message: error instanceof Error ? error.message : 'Unknown error',
        status: 500,
      };
      throw apiError;
    }
  }
}

// Export singleton instance
export const apiClient = new ApiClient();

/**
 * Product API endpoints
 */
export const productApi = {
  getAll: () => apiClient.get('/products'),
  getOne: (id: string) => apiClient.get(`/products/${id}`),
  create: (data: unknown) => apiClient.post('/products', data),
  update: (id: string, data: unknown) => apiClient.put(`/products/${id}`, data),
  delete: (id: string) => apiClient.delete(`/products/${id}`),
  search: (query: string) => apiClient.get(`/products/search?q=${query}`),
};

/**
 * Order API endpoints
 */
export const orderApi = {
  getAll: () => apiClient.get('/orders'),
  getOne: (id: string) => apiClient.get(`/orders/${id}`),
  create: (data: unknown) => apiClient.post('/orders', data),
  update: (id: string, data: unknown) => apiClient.patch(`/orders/${id}`, data),
  cancel: (id: string) => apiClient.post(`/orders/${id}/cancel`),
};

/**
 * Cart API endpoints
 */
export const cartApi = {
  get: () => apiClient.get('/cart'),
  add: (productId: string, quantity: number) =>
    apiClient.post('/cart', { productId, quantity }),
  remove: (productId: string) => apiClient.delete(`/cart/${productId}`),
  clear: () => apiClient.delete('/cart'),
};

/**
 * User API endpoints
 */
export const userApi = {
  getProfile: () => apiClient.get('/user/profile'),
  updateProfile: (data: unknown) => apiClient.put('/user/profile', data),
  getAddresses: () => apiClient.get('/user/addresses'),
  addAddress: (data: unknown) => apiClient.post('/user/addresses', data),
  updateAddress: (id: string, data: unknown) =>
    apiClient.put(`/user/addresses/${id}`, data),
  deleteAddress: (id: string) => apiClient.delete(`/user/addresses/${id}`),
};

/**
 * Auth API endpoints
 */
export const authApi = {
  login: (email: string, password: string) =>
    apiClient.post('/auth/login', { email, password }),
  signup: (email: string, password: string, name: string) =>
    apiClient.post('/auth/signup', { email, password, name }),
  logout: () => apiClient.post('/auth/logout'),
  refreshToken: () => apiClient.post('/auth/refresh'),
};
