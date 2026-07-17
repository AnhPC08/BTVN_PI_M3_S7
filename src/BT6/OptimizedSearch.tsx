import { useState } from "react";
import { useDebounce } from "../hooks/useDebounce";
import { useGetProductsQuery } from "../BT5/productApi";

export default function OptimizedSearch() {
  // 1. State lưu chữ người dùng đang gõ (cập nhật tức thời -> UI không bị giật lag)
  const [inputText, setInputText] = useState("");

  // 2. State đã được "hãm phanh": Chỉ cập nhật sau khi ngừng gõ 500ms
  const debouncedSearchTerm = useDebounce(inputText, 500);

  // 3. Truyền State đã "hãm phanh" vào RTK Query để gọi API
  const { data, isFetching } = useGetProductsQuery(debouncedSearchTerm, {
    skip: debouncedSearchTerm.trim() === "", // Vẫn giữ bẫy chặn khoảng trắng từ Bài 5
  });

  return (
    <div
      style={{ padding: "20px", border: "1px solid #ccc", borderRadius: "8px" }}
    >
      <p style={{ color: "gray", fontSize: "14px" }}>
        <em>
          *Hãy bật tab Network (F12). Dù bạn gõ "Macbook" rất nhanh, API cũng
          chỉ được gọi đúng 1 lần sau khi bạn dừng tay.*
        </em>
      </p>

      <input
        type="text"
        placeholder="Gõ liên tục để test Debounce..."
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        style={{ padding: "10px", width: "350px", marginBottom: "15px" }}
      />

      {isFetching && (
        <p style={{ color: "blue" }}>⏳ Đang tải dữ liệu từ Server...</p>
      )}

      <ul>
        {data?.products?.map((product: any) => (
          <li key={product.id}>{product.title}</li>
        ))}
      </ul>
    </div>
  );
}
