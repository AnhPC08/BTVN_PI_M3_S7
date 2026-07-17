import { useDispatch, useSelector } from "react-redux";
import { addToCart, setAddress, clearCart } from "./cartSlice";
import { useSubmitOrderMutation } from "./checkoutApi";
import { useGetAdminProductsQuery } from "../BT8/adminApi";
import type { RootState } from "../store/store";

export default function CheckoutFlow() {
  const dispatch = useDispatch();

  // 1. Server State: Lấy danh sách sản phẩm
  const { data: productsData, isLoading: isLoadingProducts } =
    useGetAdminProductsQuery(undefined);

  // 2. Client State: Lấy dữ liệu Giỏ hàng và Địa chỉ
  const { items, address } = useSelector((state: RootState) => state.cart);

  // 3. Server State: Hàm gửi đơn hàng
  const [submitOrder, { isLoading: isSubmitting }] = useSubmitOrderMutation();

  const handleCheckout = async () => {
    if (items.length === 0) return alert("Giỏ hàng trống!");
    if (!address.trim()) return alert("Vui lòng nhập địa chỉ!");

    const orderData = {
      userId: 1, // ID ảo để test với dummyjson
      products: items.map((item) => ({ id: item.id, quantity: 1 })),
      address: address,
    };

    try {
      await submitOrder(orderData).unwrap();
      alert("Thanh toán thành công! Đơn hàng đã được tạo.");
      // Xóa giỏ hàng sau khi thành công
      dispatch(clearCart());
    } catch (error) {
      alert("Thanh toán thất bại!");
    }
  };

  if (isLoadingProducts) return <p>Đang tải cửa hàng...</p>;

  return (
    <div style={{ display: "flex", gap: "40px" }}>
      <div style={{ width: "50%" }}>
        <h4>Danh sách sản phẩm</h4>
        <ul>
          {productsData?.products?.map((product: any) => (
            <li key={product.id} style={{ marginBottom: "10px" }}>
              {product.title}
              <button
                onClick={() => dispatch(addToCart(product))}
                style={{ marginLeft: "10px", cursor: "pointer" }}
              >
                Thêm vào giỏ
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div
        style={{
          width: "50%",
          padding: "20px",
          border: "1px solid #ccc",
          borderRadius: "8px",
        }}
      >
        <h4>Giỏ hàng của bạn ({items.length} sản phẩm)</h4>
        <ul style={{ minHeight: "100px" }}>
          {items.map((item, index) => (
            <li key={index}>{item.title}</li>
          ))}
        </ul>

        <input
          type="text"
          placeholder="Nhập địa chỉ giao hàng..."
          value={address}
          onChange={(e) => dispatch(setAddress(e.target.value))}
          style={{ width: "100%", padding: "8px", marginBottom: "15px" }}
        />

        <button
          onClick={handleCheckout}
          disabled={isSubmitting}
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: isSubmitting ? "gray" : "green",
            color: "white",
            border: "none",
            cursor: isSubmitting ? "not-allowed" : "pointer",
          }}
        >
          {isSubmitting ? "Đang xử lý giao dịch..." : "Thanh toán ngay"}
        </button>
      </div>
    </div>
  );
}
