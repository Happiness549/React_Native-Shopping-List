
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { RootState } from '../store';

export interface ListItem {
    name: string;
    Qty: number;
    id: number;
}

interface ListState {
    list: ListItem[];
    loading: boolean;
    error: string | null;
}

const initialState: ListState = {
    list: [],
    loading: false,
    error: null
};

const STORAGE_KEY = 'list';

// CREATE
export const addList = createAsyncThunk(
    'list/addItem',
    async (newItem: Omit<ListItem, 'id'>) => {
        const list: ListItem[] = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || '[]'
        );

        const createdItem = {
            ...newItem,
            id: Date.now()
        };

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify([...list, createdItem])
        );

        return createdItem;
    }
);

// READ
export const fetchList = createAsyncThunk(
    'list/fetchList',
    async () => {
        const list: ListItem[] = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || '[]'
        );

        return list;
    }
);

// UPDATE
export const updateList = createAsyncThunk(
    'list/updateItem',
    async (updatedItem: ListItem) => {
        const list: ListItem[] = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || '[]'
        );

        const updatedList = list.map((item) =>
            item.id === updatedItem.id ? updatedItem : item
        );

        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));

        return updatedItem;
    }
);

// DELETE
export const deleteList = createAsyncThunk(
    'list/deleteItem',
    async (id: number) => {
        const list: ListItem[] = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || '[]'
        );

        const updatedList = list.filter((item) => item.id !== id);

        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));

        return id;
    }
);

const listSlice = createSlice({
    name: 'list',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            // ADD
            .addCase(addList.fulfilled, (state, action) => {
                state.list.push(action.payload);
            })

            // FETCH
            .addCase(fetchList.fulfilled, (state, action) => {
                state.list = action.payload;
            })

            // UPDATE
            .addCase(updateList.fulfilled, (state, action) => {
                const index = state.list.findIndex(
                    (item) => item.id === action.payload.id
                );

                if (index !== -1) {
                    state.list[index] = action.payload;
                }
            })

            // DELETE
            .addCase(deleteList.fulfilled, (state, action) => {
                state.list = state.list.filter(
                    (item) => item.id !== action.payload
                );
            });
    }
});

export default listSlice.reducer;
