Bài 8: Cơ chế Tự động làm mới Cache (Mutations & InvalidatesTags)

Thiết kế Kiến trúc

Để giải quyết vấn đề tự động làm mới dữ liệu mà không cần nhấn phím F5, ta sử dụng hệ thống Tags của RTK Query để quản lý vòng đời bộ nhớ đệm.

Bước 1: Cấu hình tagTypes trong API Slice để khai báo định danh cho loại dữ liệu cần theo dõi (ví dụ: Product).

Bước 2: Sử dụng providesTags cho Query lấy danh sách. Khi API trả về kết quả, RTK Query sẽ dán nhãn bộ nhớ cache này là Product.

Bước 3: Sử dụng invalidatesTags cho các Mutations như Thêm, Sửa, Xóa. Chỉ khi các thao tác này gọi API thành công (mã 200 hợp lệ), RTK Query mới tự động xé bỏ nhãn Product cũ, kích hoạt hệ thống tự động gọi lại Query lấy danh sách để đồng bộ dữ liệu mới. Nếu thao tác thất bại, cache không bị hủy và không gọi thừa API.
