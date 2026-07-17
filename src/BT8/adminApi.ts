import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const adminApi = createApi({
  reducerPath: "adminApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://dummyjson.com/" }),
  tagTypes: ["Product"], // Khai báo hệ thống Tag
  endpoints: (builder) => ({
    getAdminProducts: builder.query({
      query: () => "products?limit=5",
      providesTags: ["Product"], // Cấp phát Tag cho cache danh sách
    }),

    deleteProduct: builder.mutation({
      query: (id) => ({
        url: `products/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Product"], // Xóa Tag cũ ép gọi lại API lấy danh sách mới
    }),
  }),
});

export const { useGetAdminProductsQuery, useDeleteProductMutation } = adminApi;
