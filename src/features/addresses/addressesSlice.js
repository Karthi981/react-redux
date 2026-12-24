import { createSlice } from "@reduxjs/toolkit";

const addressesSlice = createSlice({
  
  name: "addresses",
  initialState: { items: [] },
  
  
  reducers: {
    addAddress: (state, action) => {
      state.items.push(action.payload);
    },
    updateAddress: (state, action) => {
      const index = state.items.findIndex((item) => item.id === action.payload.id);
      if (index !== -1) state.items[index] = action.payload;
    },
    deleteAddress: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    }
  }
});


export const { addAddress, updateAddress, deleteAddress } = addressesSlice.actions;

export default addressesSlice.reducer;
