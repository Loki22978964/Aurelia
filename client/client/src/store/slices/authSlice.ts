import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { jwtDecode } from 'jwt-decode';
import type { UserRole } from '@/types';

interface JwtPayload {
    sub: string;
    name: string;
    email: string;
    'http://schemas.microsoft.com/ws/2008/06/identity/claims/role'?: UserRole;
    role?: UserRole;
    exp: number;
}

interface AuthState{
    token: string | null;
    name: string | null;
    userId: string | null;
    role: UserRole | null;
    email: string | null;
    isAuthenticated: boolean;
}

const getInitialState = (): AuthState => {
    const token = localStorage.getItem('token');

    if(!token){
        return { token: null, userId: null, role: null, email: null, isAuthenticated: false, name: null };
    }

    try{
        const decoded = jwtDecode<JwtPayload>(token);

        if(decoded.exp * 1000 < Date.now()){
            localStorage.removeItem('token');
            return { token: null, userId: null, role: null, email: null, isAuthenticated: false, name: null };
        }

        const role = decoded['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] || decoded.role || 'Customer';

        return {
            token,
            userId: decoded.sub,
            role: role as UserRole,
            email: decoded.email,
            isAuthenticated: true,
            name: decoded.name,
        }
    }
    catch{
        localStorage.removeItem('token');
    return { token: null, userId: null, role: null, email: null, isAuthenticated: false, name: null };
    }
}

export const authSlice = createSlice({
    name: 'auth',
    initialState: getInitialState(),
    reducers : {
        setCredentials: (state, action: PayloadAction<string>) => {
            const token = action.payload;
            localStorage.setItem('token', token);

            const decoded = jwtDecode<JwtPayload>(token);
            const role = decoded['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] || decoded.role || 'Customer';

            state.token = token;
            state.userId = decoded.sub;
            state.role = role as UserRole;
            state.email = decoded.email;
            state.isAuthenticated = true;
        },
        logout: (state) => {
            localStorage.removeItem('token');
            state.token = null;
            state.userId = null;
            state.role = null;
            state.email = null;
            state.isAuthenticated = false;
        }
        
    },
})

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;