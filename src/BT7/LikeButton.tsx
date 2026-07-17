import { useGetPostsQuery, useLikePostMutation } from "./postApi";

export default function LikeButton() {
  const { data, isLoading } = useGetPostsQuery(undefined);
  const [likePost] = useLikePostMutation();

  if (isLoading) return <p>Đang tải bài viết...</p>;

  const post = data?.posts[0];

  const handleLike = () => {
    // Bấm một cái là chạy hàm Optimistic Update ngay
    if (post) {
      likePost(post.id);
    }
  };

  return (
    <div
      style={{
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "8px",
        width: "400px",
      }}
    >
      <h4 style={{ margin: "0 0 10px 0" }}>{post?.title}</h4>
      <p style={{ color: "gray", fontSize: "14px" }}>{post?.body}</p>

      <button
        onClick={handleLike}
        style={{
          padding: "10px 20px",
          backgroundColor: post?.isLiked ? "#2563eb" : "#e5e7eb",
          color: post?.isLiked ? "white" : "black",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        {post?.isLiked ? "Đã Thích" : "👍 Thích"}
      </button>
    </div>
  );
}
