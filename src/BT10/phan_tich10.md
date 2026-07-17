Bài 10: Cỗ máy Quản lý luồng Checkout (Mini E-commerce)

Thiết kế Kiến trúc (Luồng chảy dữ liệu)

Quy trình được chia thành các bước liên hoàn giữa Client State và Server State:

1. Lấy dữ liệu: Component gọi RTK Query (Server State) để lấy danh sách sản phẩm hiển thị ra màn hình.
2. Tương tác nội bộ: Người dùng thêm sản phẩm vào giỏ và nhập địa chỉ. Dữ liệu này được lưu tạm thời tại Redux Slice (Client State) để đảm bảo tốc độ phản hồi tức thời.
3. Gom dữ liệu: Khi bấm Thanh toán, Component sẽ dùng useSelector để gom danh sách sản phẩm trong giỏ và địa chỉ giao hàng từ Redux Slice.
4. Gửi yêu cầu: Dữ liệu được truyền vào Mutation của RTK Query để đẩy lên Server. Trong lúc chờ, trạng thái isLoading được bật để vô hiệu hóa nút bấm, tránh crash nếu mạng chậm.
5. Xử lý hậu kỳ: Nếu API trả về thành công, Component gọi action clearCart của Redux Slice để xóa sạch giỏ hàng nội bộ, kết thúc chu trình.
