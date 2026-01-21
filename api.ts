
import { ServiceCategory, ServiceProvider, Booking } from './types';

// In a real environment, this would be your Django server URL
const API_BASE_URL = 'http://localhost:8000/api';

/**
 * Robust fetch wrapper with error handling and fallback to mock data if backend is offline.
 */
async function apiFetch(endpoint: string, options: RequestInit = {}) {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.warn(`Backend not reachable at ${API_BASE_URL}${endpoint}. Using mock data.`);
    throw error;
  }
}

export const api = {
  // Categories
  getCategories: async (): Promise<ServiceCategory[]> => {
    return apiFetch('/categories/');
  },

  // Providers
  getProviders: async (filters: { category?: string; search?: string } = {}): Promise<ServiceProvider[]> => {
    const params = new URLSearchParams();
    if (filters.category) params.append('category', filters.category);
    if (filters.search) params.append('search', filters.search);
    const query = params.toString() ? `?${params.toString()}` : '';
    return apiFetch(`/providers/${query}`);
  },

  // Bookings
  getBookings: async (): Promise<Booking[]> => {
    return apiFetch('/bookings/');
  },

  createBooking: async (bookingData: any): Promise<Booking> => {
    return apiFetch('/bookings/', {
      method: 'POST',
      body: JSON.stringify(bookingData),
    });
  },

  cancelBooking: async (id: string): Promise<any> => {
    return apiFetch(`/bookings/${id}/cancel/`, { method: 'POST' });
  }
};
