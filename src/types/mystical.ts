export interface Student {
  id: string;
  name: string;
  email: string;
  country: string;
  photo: string;
  packageId: string;
  enrolledAt: Date;
  paymentStatus: 'pending' | 'completed' | 'failed';
  paymentMethod?: 'stripe' | 'paypal';
}

export interface MysticalPackage {
  id: string;
  name: string;
  price: number;
  description: string;
  features: string[];
  modules: number;
  color: string;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  duration: string;
  packageIds: string[];
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  title: string;
  content: string;
  duration: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: Date;
  packageIds: string[];
}

export type PageType = 'landing' | 'register' | 'emailVerification' | 'packages' | 'payment' | 'dashboard' | 'login';
