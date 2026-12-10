import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, UserRole } from '../types';

interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  theme: 'light' | 'dark';
  sidebarCollapsed: boolean;
  mobileSidebarOpen: boolean;
  login: (credentials: { email: string; password: string }) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  toggleTheme: () => void;
  toggleSidebar: () => void;
  toggleMobileSidebar: () => void;
}

// Demo accounts
const demoAccounts: Record<string, { password: string; user: User }> = {
  'student@pravaha.edu': {
    password: 'student123',
    user: {
      id: 's1', name: 'Lavanya Sharma', email: 'student@pravaha.edu',
      role: 'student' as UserRole, department: 'Computer Science',
      initials: 'LS', avatar: undefined
    }
  },
  'faculty@pravaha.edu': {
    password: 'faculty123',
    user: {
      id: 'f1', name: 'Dr. Ramesh Kumar', email: 'faculty@pravaha.edu',
      role: 'faculty' as UserRole, department: 'Computer Science',
      initials: 'RK', avatar: undefined
    }
  },
  'admin@pravaha.edu': {
    password: 'admin123',
    user: {
      id: 'a1', name: 'Dr. Principal HOD', email: 'admin@pravaha.edu',
      role: 'admin' as UserRole, department: 'Administration',
      initials: 'PH', avatar: undefined
    }
  },
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      theme: 'dark',
      sidebarCollapsed: false,
      mobileSidebarOpen: false,

      login: async ({ email, password }) => {
        // Simulate network delay
        await new Promise(r => setTimeout(r, 800));
        const account = demoAccounts[email.toLowerCase()];
        if (account && account.password === password) {
          set({ user: account.user, isAuthenticated: true });
          // Apply theme
          const theme = get().theme;
          document.documentElement.setAttribute('data-theme', theme);
          return { success: true };
        }
        return { success: false, error: 'Invalid email or password' };
      },

      logout: () => {
        set({ user: null, isAuthenticated: false });
      },

      toggleTheme: () => {
        set(state => {
          const next = state.theme === 'dark' ? 'light' : 'dark';
          document.documentElement.setAttribute('data-theme', next);
          return { theme: next };
        });
      },

      toggleSidebar: () => set(state => ({ sidebarCollapsed: !state.sidebarCollapsed })),
      toggleMobileSidebar: () => set(state => ({ mobileSidebarOpen: !state.mobileSidebarOpen })),
    }),
    {
      name: 'pravaha-auth',
      onRehydrateStorage: () => (state) => {
        if (state?.theme) {
          document.documentElement.setAttribute('data-theme', state.theme);
        }
      }
    }
  )
);

// Notification store
interface NotificationStore {
  notifications: import('../types').Notification[];
  unreadCount: number;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
}

export const useNotificationStore = create<NotificationStore>()((set) => ({
  notifications: [],
  unreadCount: 0,
  markAsRead: (id) => set(state => ({
    notifications: state.notifications.map(n => n.id === id ? { ...n, read: true } : n),
    unreadCount: Math.max(0, state.unreadCount - 1),
  })),
  markAllAsRead: () => set(state => ({
    notifications: state.notifications.map(n => ({ ...n, read: true })),
    unreadCount: 0,
  })),
}));

// Toast store
interface Toast {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  message?: string;
}

interface ToastStore {
  toasts: Toast[];
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
}

export const useToastStore = create<ToastStore>()((set) => ({
  toasts: [],
  addToast: (toast) => {
    const id = Math.random().toString(36).substr(2, 9);
    set(state => ({ toasts: [...state.toasts, { ...toast, id }] }));
    setTimeout(() => {
      set(state => ({ toasts: state.toasts.filter(t => t.id !== id) }));
    }, 4000);
  },
  removeToast: (id) => set(state => ({ toasts: state.toasts.filter(t => t.id !== id) })),
}));
