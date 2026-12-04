import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Obtener todos los clientes
export const getClientes = createAsyncThunk(
    'clientes/getClientes',
    async (_, { rejectWithValue }) => {
        try {
            const response = await fetch('/clientes', {
                credentials: 'include'
            });
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message);
            }
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

const clientesSlice = createSlice({
    name: 'clientes',
    initialState: {
        data: [],
        status: 'idle',
        error: null
    },
    
    reducers: {},
    extraReducers: (builder) => {
        builder
        // Manejar los estados de la acción getClientes
            .addCase(getClientes.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(getClientes.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.data = action.payload;
            })
            .addCase(getClientes.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            });
    }
});

export default clientesSlice.reducer;