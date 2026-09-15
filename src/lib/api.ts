import {
  Trip,
  OptimizationMetrics,
  Destination,
  AuthResponse,
  AuthUser,
  LoginCredentials,
  RegisterCredentials,
  AdminUserSummary,
  AdminStats,
  UserUsage,
  PurchaseCreditResponse,
  RazorpayOrderResponse,
  RazorpayVerifyResponse,
} from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

// Track whether we believe the user is authenticated (cookie is set by server)
let isLoggedIn = false;

export function setAuthToken(token: string | null) {
  // Token is now stored in an httpOnly cookie by the server.
  // We only track login state in memory for the frontend.
  isLoggedIn = token !== null;
}

export function getAuthToken(): string | null {
  // The actual token lives in the httpOnly cookie managed by the browser.
  // We return a truthy sentinel when we believe we're logged in,
  // so that initAuth will attempt to validate the session via /me.
  return isLoggedIn ? 'cookie' : null;
}

// On first page load we don't know if a cookie exists, so we
// optimistically try /me once. This flag tracks that.
let firstLoad = true;
export function shouldAttemptAuthCheck(): boolean {
  if (firstLoad) {
    firstLoad = false;
    return true;
  }
  return isLoggedIn;
}

function getHeaders(extraHeaders: Record<string, string> = {}): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...extraHeaders,
  };
  return headers;
}

export interface LocationSuggestion {
  name: string;
  subTitle: string;
  city: string;
  area?: string;
  latitude?: number;
  longitude?: number;
}

export interface GeocodeResult {
  locality?: string;
  suburb?: string;
  city: string;
  state?: string;
  country: string;
  formattedName: string;
  latitude: number;
  longitude: number;
}

export const api = {
  // Authentication
  async register(payload: RegisterCredentials): Promise<AuthResponse> {
    const res = await fetch(`${API_BASE_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Failed to register');
    }
    return data.data;
  },

  async login(payload: LoginCredentials): Promise<AuthResponse> {
    const res = await fetch(`${API_BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Failed to sign in');
    }
    return data.data;
  },

  async logout(): Promise<void> {
    await fetch(`${API_BASE_URL}/api/auth/logout`, {
      method: 'POST',
      credentials: 'include',
    });
  },

  async getMe(): Promise<AuthUser> {
    const res = await fetch(`${API_BASE_URL}/api/auth/me`, {
      headers: getHeaders(),
      credentials: 'include',
      cache: 'no-store',
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Failed to load user session');
    }
    return data.data;
  },

  async getUsage(): Promise<UserUsage> {
    const res = await fetch(`${API_BASE_URL}/api/auth/usage`, {
      headers: getHeaders(),
      credentials: 'include',
      cache: 'no-store',
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Failed to load itinerary usage');
    }
    return data.data;
  },

  async purchaseCredit(payload: { credits?: number; paymentMethod?: string }): Promise<PurchaseCreditResponse> {
    const res = await fetch(`${API_BASE_URL}/api/auth/purchase-credit`, {
      method: 'POST',
      headers: getHeaders(),
      credentials: 'include',
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Failed to process itinerary credit payment');
    }
    return data.data;
  },

  // Razorpay Payment Gateway
  async createRazorpayOrder(credits: number = 1): Promise<RazorpayOrderResponse> {
    const res = await fetch(`${API_BASE_URL}/api/payment/create-order`, {
      method: 'POST',
      headers: getHeaders(),
      credentials: 'include',
      body: JSON.stringify({ credits }),
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Failed to create payment order');
    }
    return data.data;
  },

  async verifyRazorpayPayment(payload: {
    razorpay_order_id: string;
    razorpay_payment_id: string;
    razorpay_signature: string;
    credits: number;
  }): Promise<RazorpayVerifyResponse> {
    const res = await fetch(`${API_BASE_URL}/api/payment/verify`, {
      method: 'POST',
      headers: getHeaders(),
      credentials: 'include',
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Payment verification failed');
    }
    return data.data;
  },

  async listUsers(): Promise<AdminUserSummary[]> {
    const res = await fetch(`${API_BASE_URL}/api/auth/users`, {
      headers: getHeaders(),
      credentials: 'include',
      cache: 'no-store',
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Failed to load user list');
    }
    return data.data;
  },

  async getAdminStats(): Promise<AdminStats> {
    const res = await fetch(`${API_BASE_URL}/api/auth/stats`, {
      headers: getHeaders(),
      credentials: 'include',
      cache: 'no-store',
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Failed to load admin statistics');
    }
    return data.data;
  },


  // Trips & Itineraries
  async createTrip(payload: {
    destination: string;
    duration: number;
    preferences: {
      interests: string[];
      budget?: string;
      transport: string;
      pace: string;
      customPrompt?: string;
      userLocation?: {
        latitude: number;
        longitude: number;
        area?: string;
        city?: string;
      };
    };
  }): Promise<Trip> {
    const res = await fetch(`${API_BASE_URL}/api/trips`, {
      method: 'POST',
      headers: getHeaders(),
      credentials: 'include',
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to create trip');
    }

    const data = await res.json();
    return data.data;
  },

  async getTrip(tripId: string): Promise<Trip> {
    const res = await fetch(`${API_BASE_URL}/api/trips/${tripId}`, {
      headers: getHeaders(),
      credentials: 'include',
      cache: 'no-store',
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to fetch trip');
    }

    const data = await res.json();
    return data.data;
  },

  async listTrips(): Promise<Trip[]> {
    const res = await fetch(`${API_BASE_URL}/api/trips`, {
      headers: getHeaders(),
      credentials: 'include',
      cache: 'no-store',
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Failed to fetch trips');
    }

    const data = await res.json();
    return data.data;
  },

  async deleteTrip(tripId: string): Promise<boolean> {
    const res = await fetch(`${API_BASE_URL}/api/trips/${tripId}`, {
      method: 'DELETE',
      headers: getHeaders(),
      credentials: 'include',
    });

    return res.ok;
  },

  async optimizeTrip(tripId: string): Promise<{ trip: Trip; optimization: OptimizationMetrics }> {
    const res = await fetch(`${API_BASE_URL}/api/trips/${tripId}/optimize`, {
      method: 'POST',
      headers: getHeaders(),
      credentials: 'include',
      body: JSON.stringify({ focus: 'minimize_travel' }),
    });

    if (!res.ok) {
      throw new Error('Failed to optimize trip');
    }

    const data = await res.json();
    return data.data;
  },

  async modifyActivity(
    tripId: string,
    day: number,
    activityId: string,
    action: 'replace' | 'remove',
    prompt?: string
  ): Promise<Trip> {
    const res = await fetch(`${API_BASE_URL}/api/trips/${tripId}/modify-activity`, {
      method: 'POST',
      headers: getHeaders(),
      credentials: 'include',
      body: JSON.stringify({ tripId, day, activityId, action, prompt }),
    });

    if (!res.ok) {
      throw new Error('Failed to modify activity');
    }

    const data = await res.json();
    return data.data;
  },

  async sendAgentMessage(tripId: string, message: string): Promise<{ reply: string; trip: Trip }> {
    const res = await fetch(`${API_BASE_URL}/api/agent/${tripId}/message`, {
      method: 'POST',
      headers: getHeaders(),
      credentials: 'include',
      body: JSON.stringify({ message }),
    });

    if (!res.ok) {
      throw new Error('Failed to send message');
    }

    const data = await res.json();
    return data.data;
  },

  async getPopularDestinations(): Promise<Destination[]> {
    const res = await fetch(`${API_BASE_URL}/api/places/destinations`, {
      credentials: 'include',
      cache: 'no-store',
    });

    if (!res.ok) {
      return [];
    }

    const data = await res.json();
    return data.data;
  },

  async reverseGeocode(lat: number, lng: number): Promise<GeocodeResult> {
    const res = await fetch(`${API_BASE_URL}/api/places/reverse-geocode?lat=${lat}&lng=${lng}`, {
      credentials: 'include',
      cache: 'no-store',
    });

    if (!res.ok) {
      throw new Error('Failed to reverse geocode location');
    }

    const data = await res.json();
    return data.data;
  },

  async autocompleteLocations(query: string): Promise<LocationSuggestion[]> {
    const res = await fetch(`${API_BASE_URL}/api/places/autocomplete?query=${encodeURIComponent(query)}`, {
      credentials: 'include',
      cache: 'no-store',
    });

    if (!res.ok) {
      return [];
    }

    const data = await res.json();
    return data.data || [];
  },
};
