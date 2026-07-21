import { configureStore } from '@reduxjs/toolkit';
import uiReducer from './uiSlice';
import complaintReducer from './complaintSlice';
import capaReducer from './capaSlice';

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    complaints: complaintReducer,
    capa: capaReducer,
  },
});
