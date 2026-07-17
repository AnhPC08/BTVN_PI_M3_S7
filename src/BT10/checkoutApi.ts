import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const checkoutApi = createApi({
  reducerPath: "checkoutApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://dummyjson.com/" }),
  endpoints: (builder) => ({
    // Gọi API để tạo đơn hàng mới
    submitOrder: builder.mutation({
      query: (orderData) => ({
        url: "carts/add",
        method: "POST",
        body: orderData,
      }),
    }),
  }),
});

export const { useSubmitOrderMutation } = checkoutApi;
