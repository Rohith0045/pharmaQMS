import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

import { API_BASE } from './apiConfig';

const getHeaders = (getState) => {
  const apiKey = getState().ui.groqApiKey;
  const headers = { 'Content-Type': 'application/json' };
  if (apiKey) {
    headers['X-Groq-Api-Key'] = apiKey;
  }
  return headers;
};

export const fetchComplaints = createAsyncThunk(
  'complaints/fetchComplaints',
  async (filters = {}, { rejectWithValue }) => {
    try {
      const params = new URLSearchParams();
      if (filters.risk_level) params.append('risk_level', filters.risk_level);
      if (filters.status) params.append('status', filters.status);
      if (filters.product_type) params.append('product_type', filters.product_type);
      if (filters.search) params.append('search', filters.search);

      const response = await axios.get(`${API_BASE}/complaints/?${params.toString()}`);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.detail || err.message);
    }
  }
);

export const fetchComplaintById = createAsyncThunk(
  'complaints/fetchComplaintById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_BASE}/complaints/${id}`);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.detail || err.message);
    }
  }
);

export const createComplaint = createAsyncThunk(
  'complaints/createComplaint',
  async (complaintData, { getState, rejectWithValue }) => {
    try {
      const headers = getHeaders(getState);
      const response = await axios.post(`${API_BASE}/complaints/`, complaintData, { headers });
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.detail || err.message);
    }
  }
);

export const uploadComplaintDocument = createAsyncThunk(
  'complaints/uploadComplaintDocument',
  async (formData, { getState, rejectWithValue }) => {
    try {
      const apiKey = getState().ui.groqApiKey;
      const headers = {};
      if (apiKey) {
        headers['X-Groq-Api-Key'] = apiKey;
      }
      const response = await axios.post(`${API_BASE}/complaints/upload`, formData, {
        headers: { ...headers, 'Content-Type': 'multipart/form-data' }
      });
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.detail || err.message);
    }
  }
);

export const reanalyzeComplaint = createAsyncThunk(
  'complaints/reanalyzeComplaint',
  async (id, { getState, rejectWithValue }) => {
    try {
      const headers = getHeaders(getState);
      const response = await axios.post(`${API_BASE}/complaints/${id}/reanalyze`, {}, { headers });
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.detail || err.message);
    }
  }
);

const complaintSlice = createSlice({
  name: 'complaints',
  initialState: {
    items: [],
    selectedComplaint: null,
    loading: false,
    aiAnalyzing: false,
    error: null,
    filters: {
      risk_level: '',
      status: '',
      product_type: '',
      search: ''
    }
  },
  reducers: {
    setFilter: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearSelectedComplaint: (state) => {
      state.selectedComplaint = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchComplaints.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchComplaints.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchComplaints.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(fetchComplaintById.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchComplaintById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedComplaint = action.payload;
      })
      .addCase(createComplaint.pending, (state) => {
        state.aiAnalyzing = true;
      })
      .addCase(createComplaint.fulfilled, (state, action) => {
        state.aiAnalyzing = false;
        state.items.unshift(action.payload);
        state.selectedComplaint = action.payload;
      })
      .addCase(createComplaint.rejected, (state, action) => {
        state.aiAnalyzing = false;
        state.error = action.error.message;
      })
      .addCase(uploadComplaintDocument.pending, (state) => {
        state.aiAnalyzing = true;
      })
      .addCase(uploadComplaintDocument.fulfilled, (state, action) => {
        state.aiAnalyzing = false;
        state.items.unshift(action.payload);
        state.selectedComplaint = action.payload;
      })
      .addCase(uploadComplaintDocument.rejected, (state, action) => {
        state.aiAnalyzing = false;
        state.error = action.error.message;
      })
      .addCase(reanalyzeComplaint.pending, (state) => {
        state.aiAnalyzing = true;
      })
      .addCase(reanalyzeComplaint.fulfilled, (state, action) => {
        state.aiAnalyzing = false;
        state.selectedComplaint = action.payload;
      });
  }
});

export const { setFilter, clearSelectedComplaint } = complaintSlice.actions;
export default complaintSlice.reducer;
