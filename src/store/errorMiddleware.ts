import { isRejectedWithValue } from "@reduxjs/toolkit";
import type { Middleware } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

export const rtkQueryErrorLogger: Middleware = () => (next) => (action) => {
  // Lắng nghe mọi action đi qua. Nếu là lỗi từ RTK Query (bị reject)
  if (isRejectedWithValue(action)) {
    // Tự động đẩy Toast màu đỏ lên góc màn hình
    toast.error("Có lỗi xảy ra khi gọi API! Vui lòng thử lại.");
  }

  return next(action);
};
