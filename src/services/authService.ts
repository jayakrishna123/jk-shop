import type { User } from '../store/userSlice';

// Simulated API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

const MOCK_USER: User = {
    id: 'u_12345',
    name: 'John Doe',
    email: 'john@example.com',
    isPremium: true,
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200'
};

export const authService = {
    login: async (email: string, password: string): Promise<{ user: User; token: string }> => {
        await delay(1000); // Simulate network request

        // For demo purposes, allow any login if email contains '@' and password length > 5
        if (email.includes('@') && password.length > 5) {
            return {
                user: { ...MOCK_USER, email },
                token: 'mock_jwt_token_xyz123'
            };
        }
        throw new Error('Invalid credentials. Try again.');
    },

    register: async (name: string, email: string, password: string): Promise<{ user: User; token: string }> => {
        await delay(1500);

        if (email && password.length > 5 && name) {
            return {
                user: { ...MOCK_USER, name, email },
                token: 'mock_jwt_token_register_789'
            };
        }
        throw new Error('Registration failed. Please check your details.');
    },

    logout: async () => {
        await delay(500);
    }
};
