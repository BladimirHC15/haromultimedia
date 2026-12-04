import { configureStore } from '@reduxjs/toolkit';
import reservasReducer from '../features/reservas/reservasSlice.js';
import clientesReducer from '../features/clientes/clientesSlice.js';


export const store = configureStore({

    reducer: {
        reservas: reservasReducer,
        clientes: clientesReducer
    }

});