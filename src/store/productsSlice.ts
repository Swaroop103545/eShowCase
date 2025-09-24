import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Product } from '../types';
import * as api from '../api/fakeStoreApi';

type Status = 'idle' | 'loading' | 'succeeded' | 'failed';

type ProductsState = {
  items: Product[];
  status: Status;
  error: string | null;
  categories: string[];
  categoriesStatus: Status;
  selectedCategory: string | null;
  categoryItems: Product[];
  categoryStatus: Status;
  recentlyViewed: Product[];
};

const initialState: ProductsState = {
  items: [],
  status: 'idle',
  error: null,
  categories: [],
  categoriesStatus: 'idle',
  selectedCategory: null,
  categoryItems: [],
  categoryStatus: 'idle',
  recentlyViewed: [],
};

export const getProducts = createAsyncThunk('products/getProducts', async () => {
  const res = await api.fetchProducts();
  return res;
});

export const getCategories = createAsyncThunk('products/getCategories', async () => {
  const res = await api.fetchCategories();
  return res;
});

export const getProductsByCategory = createAsyncThunk(
  'products/getProductsByCategory',
  async (category: string) => {
    const res = await api.fetchProductsByCategory(category);
    return { category, items: res };
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    clearProducts(state) {
      state.items = [];
      state.status = 'idle';
      state.error = null;
    },
    setSelectedCategory(state, action: PayloadAction<string | null>) {
      state.selectedCategory = action.payload;
    },

    addRecentlyViewed(state, action: PayloadAction<Product>) {
      const exists = state.recentlyViewed.find((p) => p.id === action.payload.id);
      if (!exists) {
        state.recentlyViewed.unshift(action.payload);
      } else {
        state.recentlyViewed = [
          action.payload,
          ...state.recentlyViewed.filter((p) => p.id !== action.payload.id),
        ];
      }

      if (state.recentlyViewed.length > 10) {
        state.recentlyViewed.pop();
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getProducts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(getProducts.fulfilled, (state, action: PayloadAction<Product[]>) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(getProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Something went wrong';
      })

      .addCase(getCategories.pending, (state) => {
        state.categoriesStatus = 'loading';
      })
      .addCase(getCategories.fulfilled, (state, action: PayloadAction<string[]>) => {
        state.categoriesStatus = 'succeeded';
        state.categories = action.payload;
        if (!state.selectedCategory && action.payload.length) {
          state.selectedCategory = action.payload[0];
        }
      })
      .addCase(getCategories.rejected, (state, action) => {
        state.categoriesStatus = 'failed';
        state.error = action.error.message ?? 'Something went wrong';
      })

      .addCase(getProductsByCategory.pending, (state) => {
        state.categoryStatus = 'loading';
      })
      .addCase(
        getProductsByCategory.fulfilled,
        (state, action: PayloadAction<{ category: string; items: Product[] }>) => {
          state.categoryStatus = 'succeeded';
          state.selectedCategory = action.payload.category;
          state.categoryItems = action.payload.items;
        }
      )
      .addCase(getProductsByCategory.rejected, (state, action) => {
        state.categoryStatus = 'failed';
        state.error = action.error.message ?? 'Something went wrong';
      });
  },
});

export const { clearProducts, setSelectedCategory, addRecentlyViewed } = productsSlice.actions;
export default productsSlice.reducer;
