import { RootState } from '@/store';
import {createSlice, createAsyncThunk,type PayloadAction} from '@reduxjs/toolkit'
import {getUser, saveUser, removeUser} from '../utils/localStorage'

export interface UserData{
    id: number;
    name: string;
    surname: string;
    email: string;
    password: string;
    
}

export interface signupForm{
    name: string;
    surname: string; 
    email: string;
    password: string;
    
}

export interface AuthState{
    user: UserData | null;
    signupForm: signupForm;
    loading: boolean;
    error: string | null;
    success: string | null;
}

const initialState: AuthState = {
    user: null,
    loading: false,
    error: null,
    success: null,
    signupForm: {
        name: '',
        surname: '',
        email: '',
        password: '',
        
    },
    
}



export const AuthRegistration = createAsyncThunk(
  'auth/registration',
  async (newUser: Omit<UserData, 'id'>) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');

    if (users.some((user: UserData) => user.email === newUser.email)) {
      throw new Error('User already exists');
    }

   const createdUser = { ...newUser, id: Date.now() };
    localStorage.setItem('users', JSON.stringify([...users, createdUser]));
    saveUser({ user: createdUser });

    return createdUser;
  }
);



const signUpSlice = createSlice({
    name: "users",
    initialState,
    reducers: {
        updatedInputField: (state, action: PayloadAction<{
        field: keyof signupForm;
        value: string;
    }>
) => {
        state.signupForm[action.payload.field] = action.payload.value;
        },

        resetForm: (state) => {
      state.signupForm = { 
        name: '', 
        surname: '', 
        email: '', 
        password: '',
        
    };
    },
    },

    extraReducers: (builder) => {
        builder
        .addCase(AuthRegistration.pending, (state) => {
            state.loading = true;
            state.error = null;
            state.success = null;
        })

        .addCase(AuthRegistration.fulfilled, (state, action) => {
            state.loading = false;
            state.success = "Account created successfully"
            state.user = action.payload
        
        })

        .addCase(AuthRegistration.rejected, (state,action) => {
            state.loading = false;
            state.error = action.error.message || "SignUp failed.";

        });

    },
});

export const {updatedInputField, resetForm} = signUpSlice.actions

export default signUpSlice.reducer