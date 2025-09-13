import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { User, UserProfile } from '../types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  register: (userData: Partial<User>) => Promise<void>;
  updateProfile: (profile: Partial<UserProfile>) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => {
      console.log('Auth store initializing...');
      return {
        user: null,
        isAuthenticated: false,
        isLoading: false,

        login: async (email: string, _password: string) => {
          set({ isLoading: true });
          try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            // Mock user data - in real app, this would come from API
            const mockUser: User = {
              id: '1',
              email,
              name: email.split('@')[0],
              role: 'individual',
              avatar: '',
              profile: {
                age: 25,
                bio: 'Focused on emotional wellness and personal growth',
                interests: ['meditation', 'journaling', 'team building'],
                goals: ['improve self-awareness', 'build better relationships'],
                experienceLevel: 'beginner',
                timezone: 'UTC',
                preferredLanguage: 'en'
              },
              createdAt: new Date(),
              lastActive: new Date()
            };
            
            set({ user: mockUser, isAuthenticated: true, isLoading: false });
          } catch (error) {
            set({ isLoading: false });
            throw error;
          }
        },

        logout: () => {
          set({ user: null, isAuthenticated: false });
        },

        register: async (userData: Partial<User>) => {
          set({ isLoading: true });
          try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            const newUser: User = {
              id: Date.now().toString(),
              email: userData.email || '',
              name: userData.name || '',
              role: userData.role || 'individual',
              avatar: userData.avatar,
              profile: userData.profile || {
                interests: [],
                goals: [],
                experienceLevel: 'beginner',
                timezone: 'UTC',
                preferredLanguage: 'en'
              },
              createdAt: new Date(),
              lastActive: new Date()
            };
            
            set({ user: newUser, isAuthenticated: true, isLoading: false });
          } catch (error) {
            set({ isLoading: false });
            throw error;
          }
        },

        updateProfile: (profile: Partial<UserProfile>) => {
          const { user } = get();
          if (user) {
            set({
              user: {
                ...user,
                profile: { ...user.profile, ...profile }
              }
            });
          }
        }
      };
    },
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated })
    }
  )
);
