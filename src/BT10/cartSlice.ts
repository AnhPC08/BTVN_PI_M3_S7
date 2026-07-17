import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface CartState {
  items: any[];
  address: string;
}

const initialState: CartState = {
  items: [],
  address: "",
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<any>) => {
      state.items.push(action.payload);
    },
    setAddress: (state, action: PayloadAction<string>) => {
      state.address = action.payload;
    },
    clearCart: (state) => {
      state.items = [];
      state.address = "";
    },
  },
});

export const { addToCart, setAddress, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
