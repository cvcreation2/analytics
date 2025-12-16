import { User, LoginResponse } from '../types';

const USE_MOCK = true;

// Mock user for demonstration
const MOCK_USER: User = {
  id: 'usr_123',
  email: 'demo@lumina.ai',
  name: 'Demo User'
};

export const login = async (email: string, password: string): Promise<LoginResponse> => {
  if (USE_MOCK) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (password === 'password') { // Simple mock validation
          resolve({
            token: 'mock-jwt-token-xyz-123',
            user: { ...MOCK_USER, email }
          });
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 800);
    });
  }

  // Real backend implementation
  const response = await fetch('/api/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ username: email, password })
  });

  if (!response.ok) throw new Error('Login failed');
  return response.json();
};

export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

export const getStoredUser = (): User | null => {
  const userStr = localStorage.getItem('user');
  return userStr ? JSON.parse(userStr) : null;
};