import { Donation, User } from './data';

// API Base URL - should match your Django backend
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api';

// Types for API responses
export interface AuthResponse {
  user: User;
  access: string;
  refresh: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface SignupRequest {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  role: 'Donor' | 'Receiver';
  phone?: string;
  address?: string;
}

export interface DonationCreateRequest {
  food_name: string;
  quantity: string;
  category: 'Produce' | 'Baked Goods' | 'Dairy' | 'Canned Goods' | 'Prepared Meal';
  best_before_date: string;
  image?: File;
}

export interface DonationUpdateRequest {
  food_name?: string;
  quantity?: string;
  category?: 'Produce' | 'Baked Goods' | 'Dairy' | 'Canned Goods' | 'Prepared Meal';
  best_before_date?: string;
  status?: 'Available' | 'Claimed' | 'PickedUp' | 'Expired';
  image?: File;
}

export interface DashboardStats {
  active_donations: number;
  total_donations: number;
  claims_this_month: number;
}

export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
}

// API Client class
class ApiClient {
  private baseURL: string;
  private accessToken: string | null = null;
  private refreshToken: string | null = null;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
    this.loadTokens();
  }

  private loadTokens() {
    if (typeof window !== 'undefined') {
      this.accessToken = localStorage.getItem('access_token');
      this.refreshToken = localStorage.getItem('refresh_token');
    }
  }

  private saveTokens(access: string, refresh: string) {
    this.accessToken = access;
    this.refreshToken = refresh;
    if (typeof window !== 'undefined') {
      localStorage.setItem('access_token', access);
      localStorage.setItem('refresh_token', refresh);
    }
  }

  private clearTokens() {
    this.accessToken = null;
    this.refreshToken = null;
    if (typeof window !== 'undefined') {
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
    }
  }

  private async refreshAccessToken(): Promise<boolean> {
    if (!this.refreshToken) return false;

    try {
      const response = await fetch(`${this.baseURL}/auth/token/refresh/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ refresh: this.refreshToken }),
      });

      if (response.ok) {
        const data = await response.json();
        this.saveTokens(data.access, this.refreshToken!);
        return true;
      }
    } catch (error) {
      console.error('Token refresh failed:', error);
    }

    this.clearTokens();
    return false;
  }

  private async makeRequest<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (this.accessToken) {
      headers.Authorization = `Bearer ${this.accessToken}`;
    }

    const config: RequestInit = {
      ...options,
      headers,
    };

    let response = await fetch(url, config);

    // If unauthorized, try to refresh token
    if (response.status === 401 && this.refreshToken) {
      const refreshed = await this.refreshAccessToken();
      if (refreshed) {
        // Retry with new token
        headers.Authorization = `Bearer ${this.accessToken}`;
        response = await fetch(url, { ...config, headers });
      }
    }

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: 'An error occurred' }));
      throw new Error(errorData.message || `HTTP ${response.status}`);
    }

    return response.json();
  }

  // Authentication methods
  async login(credentials: LoginRequest): Promise<AuthResponse> {
    const response = await this.makeRequest<AuthResponse>('/auth/login/', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });

    this.saveTokens(response.access, response.refresh);
    return response;
  }

  async signup(userData: SignupRequest): Promise<AuthResponse> {
    const response = await this.makeRequest<AuthResponse>('/auth/signup/', {
      method: 'POST',
      body: JSON.stringify(userData),
    });

    this.saveTokens(response.access, response.refresh);
    return response;
  }

  async logout(): Promise<void> {
    try {
      await this.makeRequest('/auth/logout/', { method: 'POST' });
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      this.clearTokens();
    }
  }

  async getCurrentUser(): Promise<User> {
    return this.makeRequest<User>('/auth/session/');
  }

  // User methods
  async getUsers(): Promise<User[]> {
    return this.makeRequest<User[]>('/users/');
  }

  async getUser(userId: string): Promise<User> {
    return this.makeRequest<User>(`/users/${userId}/`);
  }

  async updateUser(userId: string, userData: Partial<User>): Promise<User> {
    return this.makeRequest<User>(`/users/${userId}/`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  }

  // Donation methods
  async getDonations(params?: { status?: string; donor_id?: string }): Promise<Donation[]> {
    const queryParams = new URLSearchParams();
    if (params?.status) queryParams.append('status', params.status);
    if (params?.donor_id) queryParams.append('donor_id', params.donor_id);

    const query = queryParams.toString();
    return this.makeRequest<Donation[]>(`/donations/${query ? `?${query}` : ''}`);
  }

  async getDonation(donationId: string): Promise<Donation> {
    return this.makeRequest<Donation>(`/donations/${donationId}/`);
  }

  async createDonation(donationData: DonationCreateRequest): Promise<Donation> {
    const formData = new FormData();

    Object.entries(donationData).forEach(([key, value]) => {
      if (value !== undefined) {
        if (value instanceof File) {
          formData.append(key, value);
        } else {
          formData.append(key, String(value));
        }
      }
    });

    return this.makeRequest<Donation>('/donations/', {
      method: 'POST',
      headers: {}, // Let browser set content-type for FormData
      body: formData,
    });
  }

  async updateDonation(donationId: string, donationData: DonationUpdateRequest): Promise<Donation> {
    const formData = new FormData();

    Object.entries(donationData).forEach(([key, value]) => {
      if (value !== undefined) {
        if (value instanceof File) {
          formData.append(key, value);
        } else {
          formData.append(key, String(value));
        }
      }
    });

    return this.makeRequest<Donation>(`/donations/${donationId}/`, {
      method: 'PUT',
      headers: {}, // Let browser set content-type for FormData
      body: formData,
    });
  }

  async deleteDonation(donationId: string): Promise<void> {
    await this.makeRequest(`/donations/${donationId}/`, {
      method: 'DELETE',
    });
  }

  async claimDonation(donationId: string): Promise<Donation> {
    return this.makeRequest<Donation>(`/donations/${donationId}/claim/`, {
      method: 'POST',
    });
  }

  // Admin methods
  async createUser(userData: SignupRequest & { role: User['role'] }): Promise<User> {
    return this.makeRequest<User>('/admin/users/', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async updateUserVerification(userId: string, isVerified: boolean): Promise<User> {
    return this.makeRequest<User>(`/admin/users/${userId}/verification/`, {
      method: 'PUT',
      body: JSON.stringify({ is_verified: isVerified }),
    });
  }

  async updateUserSubscription(userId: string, subscriptionStatus: User['subscriptionStatus']): Promise<User> {
    return this.makeRequest<User>(`/admin/users/${userId}/subscription/`, {
      method: 'PUT',
      body: JSON.stringify({ subscription_status: subscriptionStatus }),
    });
  }

  async deleteUser(userId: string): Promise<void> {
    await this.makeRequest(`/admin/users/${userId}/`, {
      method: 'DELETE',
    });
  }

  async updatePlatformSettings(settings: { pro_plan_price: number }): Promise<{ pro_plan_price: number }> {
    return this.makeRequest<{ pro_plan_price: number }>('/admin/settings/', {
      method: 'PUT',
      body: JSON.stringify(settings),
    });
  }

  // Dashboard methods
  async getDashboardStats(): Promise<DashboardStats> {
    return this.makeRequest<DashboardStats>('/dashboard/stats/');
  }

  // Utility methods
  isAuthenticated(): boolean {
    return !!this.accessToken;
  }

  getAccessToken(): string | null {
    return this.accessToken;
  }
}

// Export singleton instance
export const apiClient = new ApiClient(API_BASE_URL);

// Export types
export type { Donation, User };
