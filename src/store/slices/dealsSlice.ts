import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { Deal } from '../../data/mockDeals';
import { dealService } from '../../services/dealService';

export const fetchDeals = createAsyncThunk(
  'deals/fetchDeals',
  async (filters?: { search?: string; riskLevel?: string; industry?: string }) => {
    return await dealService.getDeals(filters);
  }
);

interface DealsState {
  data: Deal[];
  loading: boolean;
  error: string | null;
}

const initialState: DealsState = {
  data: [],
  loading: false,
  error: null,
};

const dealsSlice = createSlice({
  name: 'deals',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDeals.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDeals.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchDeals.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch deals';
      });
  },
});

export default dealsSlice.reducer;
