import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api';

export const fetchLeads = createAsyncThunk('admin/fetchLeads', async () => {
  const response = await axios.get(`${BASE_URL}/leads`);
  return response.data;
});

export const fetchLeadChats = createAsyncThunk('admin/fetchLeadChats', async (number) => {
  const response = await axios.get(`${BASE_URL}/leads/${number}`);
  return response.data;
});

const adminSlice = createSlice({
  name: 'admin',
  initialState: {
    leads: [],
    selectedChat: null,
    status: 'idle',
    error: null,
  },
  reducers: {
    clearChat(state) {
      state.selectedChat = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLeads.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchLeads.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.leads = action.payload;
      })
      .addCase(fetchLeads.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(fetchLeadChats.fulfilled, (state, action) => {
        state.selectedChat = action.payload;
      });
  },
});

export const { clearChat } = adminSlice.actions;
export default adminSlice.reducer;
