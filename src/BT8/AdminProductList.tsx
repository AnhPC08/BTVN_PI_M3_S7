import { useGetAdminProductsQuery, useDeleteProductMutation } from "./adminApi";

export default function AdminProductList() {
  const { data, isLoading } = useGetAdminProductsQuery(undefined);
  const [deleteProduct, { isLoading: isDeleting }] = useDeleteProductMutation();

  if (isLoading) return <p>Đang tải danh sách...</p>;

  const handleDelete = async (id: number) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) {
      try {
        // Hàm unwrap() giúp ném ra lỗi nếu API thất bại, hoặc đi tiếp nếu mã 200 thành công
        await deleteProduct(id).unwrap();
        alert("Xóa thành công!"); // Giao tiếp thân thiện khi hợp lệ
      } catch (error) {
        alert("Có lỗi xảy ra, xóa thất bại!");
      }
    }
  };

  return (
    <div
      style={{ padding: "20px", border: "1px solid #ccc", borderRadius: "8px" }}
    >
      <ul>
        {data?.products?.map((product: any) => (
          <li key={product.id} style={{ marginBottom: "10px" }}>
            {product.title}
            <button
              onClick={() => handleDelete(product.id)}
              disabled={isDeleting}
              style={{ marginLeft: "15px", color: "red", cursor: "pointer" }}
            >
              Xóa
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
