import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import type { RootState } from '../store';

export interface List{
    name: string;
    Qty: number;
    id: number;
}

interface ListState{
    list: List[];
    loading: boolean;
    error: string | null;
}

const initialState: ListState = {
    list: [],
    loading: false,
    error: null
}

export const addList = createAsyncThunk(
    "list/addItem",
    async(newItem: Omit<List, 'id'>) => {
       
    }
     
);

// Helper: grabs logged-in user from Redux auth state to build a unique key
const getUserStorageKey =  (getState: () => RootState): string => {
  const user = getState().user.user; 
  if (!user) throw new Error("User not logged in");
  return `shoppingList_${user.id}`; // e.g., "shoppingList_user123"
};


// export const fetchItems = createAsyncThunk(
//   'shopping/fetchItems',
//   async (_, { getState }) => {
//     const key = getUserStorageKey(getState);
//     const savedData = localStorage.getItem(key);
//     return savedData ? JSON.parse(savedData) : [];
//   }
// );
 
const listSlice = createSlice({
    name: 'list',
    initialState,
    reducers: {

    }
})


export default listSlice.reducer;