import CheckoutFlow from "./BT10/CheckoutFlow";
import ProductSearch from "./BT5/ProductSearch";
import OptimizedSearch from "./BT6/OptimizedSearch";
import LikeButton from "./BT7/LikeButton";
import AdminProductList from "./BT8/AdminProductList";

export default function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Session 7: Redux Toolkit & RTK Query</h1>
      <hr />

      <div style={{ marginBottom: "40px" }}>
        <h3>Bài 5: Đồng bộ Client & Server State</h3>
        <ProductSearch />
      </div>
      <hr />

      <div style={{ marginBottom: "40px" }}>
        <h3>Bài 6: Tối ưu Autocomplete Search (Chống Spam API)</h3>
        <OptimizedSearch />
      </div>
      <hr />

      <div style={{ marginBottom: "40px" }}>
        <h3>Bài 7: </h3>
        <LikeButton />
      </div>
      <hr />

      <div style={{ marginBottom: "40px" }}>
        <h3>Bài 8: </h3>
        <AdminProductList />
      </div>
      <hr />

      <div style={{ marginBottom: "40px", marginTop: "40px" }}>
        <h3>Bài 9: Hệ thống Mini Notification (Bắt lỗi Global)</h3>
      </div>
      <hr />

      <div style={{ marginBottom: "40px", marginTop: "40px" }}>
        <h3>Bài 10: Quản lý luồng Checkout (Mini E-commerce)</h3>
        <CheckoutFlow />
      </div>
    </div>
  );
}
