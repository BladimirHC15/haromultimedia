import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';


// Obtener todas las reservas
export const getReservas = createAsyncThunk(
    'reservas/getReservas',
    async (_, { rejectWithValue }) => {
        try {
            const response = await fetch('/reservas', {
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


// Obtener reserva por folio
export const getReservaByFolio = createAsyncThunk(
    'reservas/getReservaByFolio',
    async (folio, { rejectWithValue }) => {
        try {
            const response = await fetch(`/reservas/${folio}`);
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


// Crear reserva
export const createReserva = createAsyncThunk(
    'reservas/createReserva',
    async (reserva, { rejectWithValue }) => {
        try {
            const response = await fetch('/reservas', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify(reserva)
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


// Actualizar reserva
export const updateReserva = createAsyncThunk(
    'reservas/updateReserva',
    async ({ id, datos }, { rejectWithValue }) => {
        try {
            const response = await fetch(`/reservas/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify(datos)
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


// Eliminar reserva
export const deleteReserva = createAsyncThunk(
    'reservas/deleteReserva',
    async (id, { rejectWithValue }) => {
        try {
            const response = await fetch(`/cambioReservas/${id}`, {
                method: 'DELETE',
                credentials: 'include'
            });
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message);
            }
            return id;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);


// Verificar disponibilidad
export const verificarDisponibilidad = createAsyncThunk(
    'reservas/verificarDisponibilidad',
    async (fecha, { rejectWithValue }) => {
        try {
            const response = await fetch(
                '/reservas/verificar-disponibilidad',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        fecha
                    })
                }
            );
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



const reservasSlice = createSlice({
    name: 'reservas',
    initialState: {
        data: [],
        selectedReserva: null,
        disponible: null,
        loading: false,
        error: null
    },

    reducers: {
        limpiarReserva: (state) => {
            state.selectedReserva = null;
        }
    },

    extraReducers: (builder) => {
        builder
            // GET RESERVAS

            .addCase(getReservas.pending, (state) => {
                state.loading = true;
            })

            .addCase(getReservas.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload;
            })

            .addCase(getReservas.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // GET BY FOLIO

            .addCase(getReservaByFolio.fulfilled, (state, action) => {
                state.selectedReserva = action.payload;
            })

            // CREAR RESERVA

            .addCase(createReserva.fulfilled, (state, action) => {
                state.data.push(action.payload.reserva);
            })

            // UPDATE

            .addCase(updateReserva.fulfilled, (state, action) => {
                const index = state.data.findIndex(
                    r => r.id === action.payload.id
                );
                if (index !== -1) {
                    state.data[index] = action.payload;

                }
            })

            // DELETE

            .addCase(deleteReserva.fulfilled, (state, action) => {
                state.data = state.data.filter(
                    r => r.id !== action.payload
                );
            })

            // DISPONIBILIDAD

            .addCase(verificarDisponibilidad.fulfilled, (state, action) => {
                state.disponible = action.payload.disponible;
            })

    }

});


export const {
    limpiarReserva

} = reservasSlice.actions;


export default reservasSlice.reducer;