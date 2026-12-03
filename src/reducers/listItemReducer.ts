
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface ListItem {
    name: string;
    Qty: number;
    purchased: boolean;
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
        const data = await AsyncStorage.getItem(STORAGE_KEY);
        const list: ListItem[] = data ? JSON.parse(data) : [];

        const createdItem: ListItem = {
            ...newItem,
            id: Date.now()
        };

        await AsyncStorage.setItem(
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
        const data = await AsyncStorage.getItem(STORAGE_KEY);
        const list: ListItem[] = data ? JSON.parse(data) : [];

        return list;
    }
);

// UPDATE
export const updateList = createAsyncThunk(
    'list/updateItem',
    async (updatedItem: ListItem) => {
        const data = await AsyncStorage.getItem(STORAGE_KEY);
        const list: ListItem[] = data ? JSON.parse(data) : [];

        const updatedList = list.map((item) =>
            item.id === updatedItem.id ? updatedItem : item
        );

        await AsyncStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(updatedList)
        );

        return updatedItem;
    }
);

// DELETE
export const deleteList = createAsyncThunk(
    'list/deleteItem',
    async (id: number) => {
        const data = await AsyncStorage.getItem(STORAGE_KEY);
        const list: ListItem[] = data ? JSON.parse(data) : [];

        const updatedList = list.filter((item) => item.id !== id);

        await AsyncStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(updatedList)
        );

        return id;
    }
);

// SLICE
const listSlice = createSlice({
    name: 'list',
    initialState,
    reducers: {},

    extraReducers: (builder) => {
        builder

            // ADD
            .addCase(addList.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(addList.fulfilled, (state, action) => {
                state.loading = false;
                state.list.push(action.payload);
            })
            .addCase(addList.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to add item';
            })

            // FETCH
            .addCase(fetchList.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchList.fulfilled, (state, action) => {
                state.loading = false;
                state.list = action.payload;
            })
            .addCase(fetchList.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch items';
            })

            // UPDATE
            .addCase(updateList.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateList.fulfilled, (state, action) => {
                state.loading = false;

                const index = state.list.findIndex(
                    (item) => item.id === action.payload.id
                );

                if (index !== -1) {
                    state.list[index] = action.payload;
                }
            })
            .addCase(updateList.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to update item';
            })

            // DELETE
            .addCase(deleteList.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(deleteList.fulfilled, (state, action) => {
                state.loading = false;

                state.list = state.list.filter(
                    (item) => item.id !== action.payload
                );
            })
            .addCase(deleteList.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to delete item';
            });
    }
});

export default listSlice.reducer;

