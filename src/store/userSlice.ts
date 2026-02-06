import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface User {
    id: string;
    name: string;
    email: string;
    isPremium?: boolean;
    avatar?: string;
}

interface UserState {
    currentUser: User | null;
    isAuthenticated: boolean;
    token: string | null;
}

const initialState: UserState = {
    currentUser: null,
    isAuthenticated: false,
    token: null,
};

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        loginSuccess: (state, action: PayloadAction<{ user: User; token: string }>) => {
            state.currentUser = action.payload.user;
            state.token = action.payload.token;
            state.isAuthenticated = true;
        },
        logout: (state) => {
            state.currentUser = null;
            state.token = null;
            state.isAuthenticated = false;
        },
        updateProfile: (state, action: PayloadAction<Partial<User>>) => {
            if (state.currentUser) {
                state.currentUser = { ...state.currentUser, ...action.payload };
            }
        }
    },
});

export const { loginSuccess, logout, updateProfile } = userSlice.actions;
export default userSlice.reducer;
