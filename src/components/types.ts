// src/components/types.ts

// نوع البيانات الخاص بعنصر القائمة في السايدبار أو النافبار
export interface NavigationItem {
    id: string;
    titleKey: string;
    icon: string;
    path: string;
    badgeCount?: number; // علامة استفهام تعني أن الميزة اختيارية
  }
  
  // يمكنك إضافة أنواع أخرى هنا مستقبلاً، مثل بيانات المستخدم
  export interface UserProfile {
    name: string;
    email: string;
    role: 'admin' | 'user';
  }