
export enum AppView {
  PUBLIC = 'PUBLIC',
  THEMES_GALLERY = 'THEMES_GALLERY',
  ONBOARDING = 'ONBOARDING',
  SUPER_ADMIN = 'SUPER_ADMIN',
  ORG_ADMIN = 'ORG_ADMIN',
  THEME_CUSTOMIZER = 'THEME_CUSTOMIZER',
  AUTH = 'AUTH',
  PRODUCT_DETAIL = 'PRODUCT_DETAIL',
  STORE_SETTINGS = 'STORE_SETTINGS',
  MODEL_MANAGEMENT = 'MODEL_MANAGEMENT'
}

export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ORG_ADMIN = 'ORG_ADMIN',
  THEME_ADMIN = 'THEME_ADMIN',
  CUSTOMER = 'CUSTOMER'
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  orgId?: string;
  isVerified?: boolean;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  threeDModel?: string;
  arEnabled: boolean;
  is360Enabled: boolean;
  sku?: string;
  stock?: number;
  dimensions?: {
    l: number;
    w: number;
    h: number;
  };
}

// Added ThreeDModel interface for the Model Management functionality
export interface ThreeDModel {
  id: string;
  name: string;
  format: string;
  size: string;
}

export interface StoreTheme {
  id: string;
  name: string;
  description: string;
  previewImage: string;
  category: 'Modern' | 'Classic' | 'Minimal' | 'Luxury' | 'Dark' | 'Light';
  price: number;
  isPremium: boolean;
  features: {
    ar: boolean;
    threeD: boolean;
    responsive: boolean;
  };
  styles: {
    colors: string[];
    fonts: string[];
  };
  usageCount?: number;
  isActive?: boolean;
}

export interface Tenant {
  id: string;
  name: string;
  email: string;
  status: 'pending' | 'active' | 'suspended';
  registrationDate: string;
  storeName: string;
  vatNumber: string;
  crNumber: string;
  unifiedNumber: string;
  productsCount: number;
  visitsCount: number;
}

export interface Order {
  id: string;
  customerName: string;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  date: string;
}
