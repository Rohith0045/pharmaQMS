import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_BASE = window.location.hostname === 'localhost' ? 'http://localhost:8000/api' : '/api';

export const fetchCapas = createAsyncThunk('capa/fetchCapas', async () => {
  const response = await axios.get(`${API_BASE}/capa/`);
  return response.data;
});

export const updateCapaStatus = createAsyncThunk('capa/updateCapaStatus', async ({ id, capaData }) => {
  const response = await axios.patch(`${API_BASE}/capa/${id}`, capaData);
  return response.data;
});

const capaSlice = createSlice({
  name: 'capa',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCapas.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCapas.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchCapas.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(updateCapaStatus.fulfilled, (state, action) => {
        const index = state.items.findIndex((c) => c.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      });
  },
});

export default capaSlice.reducer;
