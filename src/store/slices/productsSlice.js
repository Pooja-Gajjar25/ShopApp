import { createSelector, createSlice } from '@reduxjs/toolkit';
import { products } from '../../data/products';

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    category: 'All',
    searchQuery: '',
  },
  reducers: {
    setCategory: (state, action) => {
      state.category = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    resetFilters: (state) => {
      state.category = 'All';
      state.searchQuery = '';
    },
  },
});

export const { setCategory, setSearchQuery, resetFilters } =
  productsSlice.actions;

const selectProductsState = (state) => state.products;

export const selectCategory = createSelector(
  selectProductsState,
  (productsState) => productsState.category
);

export const selectSearchQuery = createSelector(
  selectProductsState,
  (productsState) => productsState.searchQuery
);

export const selectFilteredProducts = createSelector(
  [selectCategory, selectSearchQuery],
  (category, searchQuery) => {
    const query = searchQuery.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        category === 'All' || product.category === category;
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }
);

export default productsSlice.reducer;
