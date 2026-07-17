Bài 5: Đồng bộ Client State & Server State (Filter/Search)

Báo cáo phân tích giải pháp đồng bộ dữ liệu

Để nối dữ liệu từ Redux Slice (Client State) sang hook của RTK Query (Server State), ta thực hiện theo luồng sau:

1. Trích xuất Client State: Sử dụng hook `useSelector` để lấy giá trị `searchTerm` hiện tại đang được lưu trong `searchSlice`.
2. Kích hoạt Server State: Truyền trực tiếp giá trị `searchTerm` này vào tham số của hook RTK Query (ví dụ: `useGetProductsQuery(searchTerm)`).
3. Cơ chế đồng bộ:RTK Query có khả năng tự động theo dõi tham số truyền vào. Mỗi khi người dùng gõ phím làm `searchTerm` trong Redux thay đổi, hook của RTK Query sẽ tự động nhận diện và gọi lại API với query param mới nhất.

Xử lý bẫy dữ liệu (Chuỗi khoảng trắng)

Để ngăn chặn việc gọi API gây tốn tài nguyên khi người dùng nhập toàn khoảng trắng (ví dụ: " "), giải pháp tối ưu nhất là sử dụng thuộc tính `skip` tích hợp sẵn của RTK Query kết hợp với hàm `trim()`.

Cấu hình `skip: searchTerm.trim() === ''` sẽ báo cho RTK Query biết: Nếu từ khóa sau khi loại bỏ khoảng trắng thừa chỉ là một chuỗi rỗng, hãy hủy bỏ (skip) request này ngay lập tức.
