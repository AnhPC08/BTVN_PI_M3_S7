Bài 7: Cập nhật dữ liệu ngay lập tức (Optimistic Updates)

Phân tích Đa giải pháp

Khi chức năng Like phản hồi chậm, ta có 2 hướng giải quyết:

Hướng 1: Bật cờ isLoading chặn người dùng bấm tiếp (Pessimistic Update). Hệ thống sẽ hiển thị vòng quay tải dữ liệu và vô hiệu hóa nút bấm. Chờ đến khi Server phản hồi thành công mới đổi màu nút Like sang xanh.

Hướng 2: Optimistic Update với RTK Query. Thay đổi State màu xanh ngay lập tức trên UI trước khi gọi API để đánh lừa cảm giác người dùng. Nếu API trả về lỗi thì hệ thống sẽ Rollback (đảo ngược) lại trạng thái ban đầu.

So sánh và Lựa chọn

1. Độ khó triển khai: Hướng 1 rất dễ, chỉ cần dùng cờ isLoading cơ bản. Hướng 2 khó hơn, yêu cầu thao tác can thiệp trực tiếp vào Cache của Redux bằng hàm onQueryStarted và viết logic Rollback.
2. Trải nghiệm UX: Hướng 1 gây cảm giác ứng dụng chậm chạp và giật lag. Hướng 2 cực kỳ xuất sắc, phản hồi tức thời, tạo cảm giác mượt mà tuyệt đối cho khách hàng.

Chốt giải pháp

Lựa chọn Hướng 2 (Optimistic Update) vì trải nghiệm UX xuất sắc vượt trội so với khó khăn về mặt kỹ thuật triển khai.
