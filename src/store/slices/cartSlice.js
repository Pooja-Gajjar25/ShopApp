import { createSlice } from '@reduxjs/toolkit';

const FREE_DELIVERY_THRESHOLD = 100;

const findItemIndex = (items, productId) =>
  items.findIndex((item) => item.productId === productId);

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
  },
  reducers: {
    addToCart: (state, action) => {
      const { product, selectedColor } = action.payload;
      const index = findItemIndex(state.items, product.id);

      if (index >= 0) {
        state.items[index].quantity += 1;
        if (selectedColor) {
          state.items[index].selectedColor = selectedColor;
        }
      } else {
        state.items.push({
          productId: product.id,
          product,
          quantity: 1,
          selectedColor: selectedColor || product.colors[0],
        });
      }
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(
        (item) => item.productId !== action.payload
      );
    },
    incrementQuantity: (state, action) => {
      const index = findItemIndex(state.items, action.payload);
      if (index >= 0) {
        state.items[index].quantity += 1;
      }
    },
    decrementQuantity: (state, action) => {
      const index = findItemIndex(state.items, action.payload);
      if (index >= 0) {
        if (state.items[index].quantity <= 1) {
          state.items.splice(index, 1);
        } else {
          state.items[index].quantity -= 1;
        }
      }
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
  clearCart,
} = cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;

export const selectCartCount = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0);

export const selectCartSubtotal = (state) =>
  state.cart.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

export const selectCartTotal = (state) => selectCartSubtotal(state);

export const selectHasFreeDelivery = (state) =>
  selectCartSubtotal(state) >= FREE_DELIVERY_THRESHOLD;

export const selectAmountForFreeDelivery = (state) =>
  Math.max(0, FREE_DELIVERY_THRESHOLD - selectCartSubtotal(state));

export const selectIsInCart = (productId) => (state) =>
  state.cart.items.some((item) => item.productId === productId);

export default cartSlice.reducer;
