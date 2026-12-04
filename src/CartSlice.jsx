import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: []
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // Add a new plant, or increase its quantity if it is already in the cart.
    addItem: (state, action) => {
      const plant = action.payload;
      const existingItem = state.items.find((item) => item.id === plant.id);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...plant, quantity: 1 });
      }
    },

    // Remove a plant completely from the cart.
    removeItem: (state, action) => {
      const plantId = action.payload;
      state.items = state.items.filter((item) => item.id !== plantId);
    },

    // Set a plant's quantity. A quantity of zero removes that plant.
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.items.find((plant) => plant.id === id);

      if (item) {
        if (quantity <= 0) {
          state.items = state.items.filter((plant) => plant.id !== id);
        } else {
          item.quantity = quantity;
        }
      }
    }
  }
});

export const { addItem, removeItem, updateQuantity } = cartSlice.actions;
export default cartSlice.reducer;
