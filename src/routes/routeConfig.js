/**
 * Centralized route path constants for FeeFlex.
 */
export const ROUTES = {
  PUBLIC: {
    HOME: '/',
    ABOUT: '/about',
    SERVICES: '/services',
    TUTORS: '/tutors',
    INSTITUTES: '/institutes',
    CONTACT: '/contact',
    FAQ: '/faq',
    PRIVACY_POLICY: '/privacy-policy',
  },
  AUTH: {
    LOGIN: '/login',
    REGISTER: '/register',
    FORGOT_PASSWORD: '/forgot-password',
    RESET_PASSWORD: '/reset-password',
  },
  PARENT: {
    ROOT: '/parent',
    DASHBOARD: '/parent/dashboard',
    MY_TUTORS: '/parent/tutors',
    MY_CLASSES: '/parent/classes',
    PAYMENTS: '/parent/payments',
    INSTALLMENTS: '/parent/installments',
    PROFILE: '/parent/profile',
  },
  TUTOR: {
    ROOT: '/tutor',
    DASHBOARD: '/tutor/dashboard',
    MY_STUDENTS: '/tutor/students',
    SCHEDULE: '/tutor/schedule',
    ATTENDANCE: '/tutor/attendance',
    EARNINGS: '/tutor/earnings',
    PROFILE: '/tutor/profile',
  },
  INSTITUTE: {
    ROOT: '/institute',
    DASHBOARD: '/institute/dashboard',
    STUDENTS: '/institute/students',
    FACULTY: '/institute/faculty',
    BATCHES: '/institute/batches',
    FEES: '/institute/fees',
    REPORTS: '/institute/reports',
  },
  ADMIN: {
    ROOT: '/admin',
    DASHBOARD: '/admin/dashboard',
    USERS: '/admin/users',
    TUTORS: '/admin/tutors',
    INSTITUTES: '/admin/institutes',
    PAYMENTS: '/admin/payments',
    TRANSACTIONS: '/admin/transactions',
    SETTLEMENTS: '/admin/settlements',
    SETTINGS: '/admin/settings',
  },
};
