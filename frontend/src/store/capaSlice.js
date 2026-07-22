import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

import { API_BASE } from './apiConfig';

export const fetchCapas = createAsyncThunk('capa/fetchCapas', async (_, { rejectWithValue }) => {
  try {
    const response = await axios.get(`${API_BASE}/capa/`);
    return response.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.detail || err.message);
  }
});

export const updateCapaStatus = createAsyncThunk('capa/updateCapaStatus', async ({ id, capaData }, { rejectWithValue }) => {
  try {
    const response = await axios.patch(`${API_BASE}/capa/${id}`, capaData);
    return response.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.detail || err.message);
  }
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
