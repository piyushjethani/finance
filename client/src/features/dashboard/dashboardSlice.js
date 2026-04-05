import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

const initialState = {
  stats: null,
  monthlyData: [],
  categoriesData: [],
  adminStats: null,
  isError: false,
  isSuccess: false,
  isLoading: false,
  message: '',
};

export const getDashboardStats = createAsyncThunk('dashboard/getStats', async (_, thunkAPI) => {
  try {
    const response = await api.get('/dashboard/stats');
    return response.data;
  } catch (error) {
    const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
    return thunkAPI.rejectWithValue(message);
  }
});

export const getMonthlyData = createAsyncThunk('dashboard/getMonthly', async (year, thunkAPI) => {
  try {
    const response = await api.get(`/dashboard/monthly?year=${year || new Date().getFullYear()}`);
    return response.data;
  } catch (error) {
    const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
    return thunkAPI.rejectWithValue(message);
  }
});

export const getCategoriesData = createAsyncThunk('dashboard/getCategories', async (_, thunkAPI) => {
  try {
    const response = await api.get('/dashboard/categories');
    return response.data;
  } catch (error) {
    const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
    return thunkAPI.rejectWithValue(message);
  }
});

export const getAdminStats = createAsyncThunk('dashboard/getAdminStats', async (_, thunkAPI) => {
  try {
    const response = await api.get('/dashboard/admin');
    return response.data;
  } catch (error) {
    const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
    return thunkAPI.rejectWithValue(message);
  }
});

export const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    reset: (state) => {
      state.isError = false;
      state.isSuccess = false;
      state.isLoading = false;
      state.message = '';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getDashboardStats.pending, (state) => { state.isLoading = true; })
      .addCase(getDashboardStats.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.stats = action.payload;
      })
      .addCase(getDashboardStats.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(getMonthlyData.fulfilled, (state, action) => {
        state.monthlyData = action.payload;
      })
      .addCase(getCategoriesData.fulfilled, (state, action) => {
        state.categoriesData = action.payload;
      })
      .addCase(getAdminStats.fulfilled, (state, action) => {
        state.adminStats = action.payload;
      });
  },
});

export const { reset } = dashboardSlice.actions;
export default dashboardSlice.reducer;
