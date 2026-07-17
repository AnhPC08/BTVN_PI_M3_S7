import { configureStore } from "@reduxjs/toolkit";
import searchReducer from "../BT5/searchSlice";
import { productApi } from "../BT5/productApi";
import { postApi } from "../BT7/postApi";
import { adminApi } from "../BT8/adminApi";
import { rtkQueryErrorLogger } from "./errorMiddleware";
import cartReducer from "../BT10/cartSlice";
import { checkoutApi } from "../BT10/checkoutApi";

export const store = configureStore({
  reducer: {
    search: searchReducer,
    cart: cartReducer,
    [productApi.reducerPath]: productApi.reducer,
    [postApi.reducerPath]: postApi.reducer,
    [adminApi.reducerPath]: adminApi.reducer,
    [checkoutApi.reducerPath]: checkoutApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      productApi.middleware,
      postApi.middleware,
      adminApi.middleware,
      checkoutApi.middleware,
      rtkQueryErrorLogger,
    ),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
