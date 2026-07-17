import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const postApi = createApi({
  reducerPath: "postApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://dummyjson.com/" }),
  endpoints: (builder) => ({
    // Query lấy dữ liệu bài viết ban đầu
    getPosts: builder.query({
      query: () => "posts?limit=1",
    }),

    // Mutation để Like bài viết
    likePost: builder.mutation({
      query: (postId) => ({
        url: `posts/${postId}`,
        method: "PUT",
      }),
      // TRIỂN KHAI OPTIMISTIC UPDATE TẠI ĐÂY
      async onQueryStarted(postId, { dispatch, queryFulfilled }) {
        // 1. Cập nhật UI ngay lập tức trước khi API chạy xong
        const patchResult = dispatch(
          postApi.util.updateQueryData("getPosts", undefined, (draft: any) => {
            const post = draft.posts.find((p: any) => p.id === postId);
            if (post) {
              post.isLiked = !post.isLiked; // Đổi màu ngay lập tức
            }
          }),
        );

        try {
          // 2. Chờ API thật chạy
          await queryFulfilled;
        } catch {
          // 3. Nếu API lỗi -> Rollback lại trạng thái cũ
          patchResult.undo();
        }
      },
    }),
  }),
});

export const { useGetPostsQuery, useLikePostMutation } = postApi;
