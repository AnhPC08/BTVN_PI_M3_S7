Bài 6: Phân tích và Tối ưu Autocomplete Search (Chống Spam API)

Phân tích và Đề xuất đa giải pháp

Khi người dùng gõ liên tục, việc gọi API trên mỗi ký tự sẽ gây hiện tượng "Spam Request", làm cạn kiệt tài nguyên Server và gây lỗi Race Condition. Để giải quyết, có 2 giải pháp kỹ thuật:

Giải pháp 1: Sử dụng Custom Hook `useDebounce` (Thuần React - setTimeout). Cơ chế là tách biệt State nhập liệu (UI) và State gọi API. Trì hoãn việc cập nhật State gọi API khoảng 500ms sau khi người dùng ngừng gõ phím bằng `setTimeout`.

Giải pháp 2: Sử dụng thư viện `lodash.debounce` kết hợp cơ chế Abort của RTK Query. Cơ chế là bọc trực tiếp hàm gọi API bằng hàm `debounce` của thư viện. Kết hợp với việc cấu hình RTK Query tự động hủy các request cũ.

So sánh và Lựa chọn (Trade-off)

Về độ mượt UI và bảo vệ Server, cả hai giải pháp đều đáp ứng rất tốt. Tuy nhiên:

1. Dễ bảo trì và Custom: Giải pháp 1 tự kiểm soát luồng chạy bằng code thuần nên tính tùy biến cao. Giải pháp 2 phụ thuộc thư viện bên ngoài.
2. Kích thước Bundle: Giải pháp 1 nhẹ vì không tốn dung lượng. Giải pháp 2 nặng hơn vì phải cài thêm lodash.
3. Tính an toàn: Giải pháp 1 tránh hoàn toàn Race Condition nhờ RTK Query cache. Giải pháp 2 có thể xung đột nếu cấu hình Abort Controller sai.

Chốt giải pháp

Lựa chọn Giải pháp 1 (Custom Hook `useDebounce`).

Lý do (Trade-off): Việc tự viết một hook Debounce thuần chỉ tốn vài dòng code, giúp dự án không bị phình to bởi các thư viện bên ngoài. Hơn nữa, cách này kết hợp hoàn hảo với cơ chế Caching tự động của RTK Query, tạo ra luồng xử lý an toàn, mượt mà mà không cần can thiệp phức tạp vào cấu hình Abort của Redux.
