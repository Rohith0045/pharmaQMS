import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  theme: 'dark',
  groqApiKey: localStorage.getItem('groqApiKey') || '',
  showKeyModal: false,
  notification: null,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setGroqApiKey: (state, action) => {
      state.groqApiKey = action.payload;
      localStorage.setItem('groqApiKey', action.payload);
    },
    setShowKeyModal: (state, action) => {
      state.showKeyModal = action.payload;
    },
    setNotification: (state, action) => {
      state.notification = action.payload;
    },
    clearNotification: (state) => {
      state.notification = null;
    }
  }
});

export const { setGroqApiKey, setShowKeyModal, setNotification, clearNotification } = uiSlice.actions;
export default uiSlice.reducer;
