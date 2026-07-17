import { useDispatch, useSelector } from "react-redux";
import { setSearchTerm } from "./searchSlice";
import { useGetProductsQuery } from "./productApi";
import type { RootState } from "../store/store";

export default function ProductSearch() {
  const dispatch = useDispatch();

  // 1. Lấy Client State từ Redux
  const searchTerm = useSelector((state: RootState) => state.search.searchTerm);

  // 2. Truyền vào Server State (RTK Query) kèm bẫy chặn khoảng trắng
  const { data, isFetching } = useGetProductsQuery(searchTerm, {
    skip: searchTerm.trim() === "", // Chặn gọi API nếu chỉ toàn khoảng trắng
  });

  return (
    <div style={{ padding: "20px" }}>
      <h2>Tìm kiếm sản phẩm</h2>

      <input
        type="text"
        placeholder="Nhập từ khóa (vd: Laptop)..."
        value={searchTerm}
        onChange={(e) => dispatch(setSearchTerm(e.target.value))}
        style={{ padding: "8px", width: "300px", marginBottom: "20px" }}
      />

      {isFetching && <p>Đang tải dữ liệu...</p>}

      <ul>
        {/* Render danh sách sản phẩm lấy được từ API */}
        {data?.products?.map((product: any) => (
          <li key={product.id}>{product.title}</li>
        ))}
      </ul>

      {/* Hiển thị thông báo khi bẫy skip hoạt động */}
      {searchTerm.trim() === "" && searchTerm.length > 0 && (
        <p style={{ color: "red" }}>
          Từ khóa không hợp lệ (toàn khoảng trắng), đã chặn gọi API!
        </p>
      )}
    </div>
  );
}
