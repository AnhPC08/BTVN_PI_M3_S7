import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const productApi = createApi({
  reducerPath: "productApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://dummyjson.com/" }), // Dùng API giả để test
  endpoints: (builder) => ({
    getProducts: builder.query({
      query: (searchTerm: string) => `products/search?q=${searchTerm}`,
    }),
  }),
});

export const { useGetProductsQuery } = productApi;
