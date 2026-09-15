export type UserRole = 'user' | 'admin';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  paidCredits?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface UserUsage {
  userId: string;
  role: UserRole;
  totalTrips: number;
  freeLimit: number;
  freeRemaining: number;
  paidCredits: number;
  costPerItinerary: number;
  currency: string;
  canGenerate: boolean;
}

export interface PurchaseCreditResponse {
  transactionId: string;
  creditsAdded: number;
  totalCredits: number;
  amountPaid: number;
  currency: string;
  paymentMethod: string;
  timestamp: string;
  message: string;
}

export interface RazorpayOrderResponse {
  orderId: string;
  amount: number;
  currency: string;
  keyId: string;
  credits: number;
  amountDisplay: number;
}

export interface RazorpayVerifyResponse {
  transactionId: string;
  razorpayOrderId: string;
  creditsAdded: number;
  totalCredits: number;
  amountPaid: number;
  currency: string;
  paymentMethod: string;
  timestamp: string;
  message: string;
}

export interface AuthResponse {
  user: AuthUser;
  token: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
  role?: UserRole;
  adminSecret?: string;
}

export interface AdminUserSummary {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  paidCredits?: number;
  tripCount: number;
  lastActive?: string;
  createdAt?: string;
}

export interface AdminStats {
  totalUsers: number;
  adminCount?: number;
  isSingleAdminEnforced?: boolean;
  totalTrips: number;
  totalActivities: number;
  totalPaidTrips?: number;
  estimatedRevenue?: number;
  currency?: string;
  recentTrips: any[];
}

