import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';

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
     
)
 
const listSlice = createSlice({
    name: 'list',
    initialState,
    reducers: {

    }
})


export default listSlice.reducer;