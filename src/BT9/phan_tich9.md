Bài 9: Hệ thống Mini Notification (Bắt lỗi Global)

Thiết kế Kiến trúc

Để giải quyết vấn đề lặp code khi hiển thị thông báo lỗi, ta thiết kế một Custom Middleware đứng ở tầng Store để lắng nghe toàn bộ các action của ứng dụng.

Cơ chế hoạt động của Middleware: Khi một API từ RTK Query trả về lỗi, nó sẽ tự động phát sinh ra một action có trạng thái rejected (từ chối). Middleware sẽ đóng vai trò như một màng lọc, kiểm tra mọi action đi qua. Nếu phát hiện action có thuộc tính isRejectedWithValue (do RTK Query tạo ra khi API lỗi), nó sẽ ngay lập tức kích hoạt lệnh hiển thị Toast thông báo.

Cách tiếp cận này giúp tách biệt hoàn toàn logic xử lý lỗi ra khỏi các Component giao diện. Các Component chỉ tập trung vào việc hiển thị dữ liệu thành công, còn mọi lỗi API phát sinh sẽ được hệ thống ngầm tự động bắt và báo cáo tập trung tại một nơi duy nhất.
