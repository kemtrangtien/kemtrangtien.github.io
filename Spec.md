# Phân tích yêu cầu dự án: Chiến dịch quảng cáo Kem Tràng Tiền

## 1. Bối cảnh và Ý tưởng chủ đạo
* **Thương hiệu:** Kem Tràng Tiền
* **Tính chất dự án:** Bài tập / Đồ án chiến dịch quảng cáo.
* **Slogan chính:** *"Ăn không cần ghế, vì ngon khỏi phải bàn"*
* **Thông điệp cốt lõi:** Khai thác nét văn hóa truyền thống đặc trưng, đời thường là đứng ăn kem ngay tại chỗ.
* **Tài nguyên hiện có:** Bộ ấn phẩm thiết kế 2D (dạng poster, phong cách nét vẽ chì) được thực hiện trên Adobe Illustrator.

## 2. Phạm vi và Mục tiêu thiết kế Website
* **Bố cục giao diện:** Giữ nguyên khung sườn và hệ thống nút bấm cơ bản của trang web Kem Tràng Tiền hiện tại (do bố cục gốc đã ổn và nhóm không đặt nặng chuyên môn UI/UX quá sâu). Chỉ tinh chỉnh nhẹ cho đẹp mắt hơn và lồng ghép các hình ảnh 2D của chiến dịch vào.
* **Trọng tâm chính (Key Visual & Motion):** Làm hiệu ứng chuyển động 2D (2D Animation/Motion) mở đầu trang web (Intro).
* **Mô tả hiệu ứng:** Khi người dùng mới truy cập vào website, sẽ xuất hiện hiệu ứng **xé đôi tờ giấy** từ tấm poster 2D để mở ra không gian giao diện website bên trong (có thể kết hợp mạch chuyển cảnh từ hình ảnh truyền thống xưa đến nay sang thông điệp *"Ăn không cần ghế"*).

## 3. Tiến độ và Thời hạn (Deadline)
* **Ngày trao đổi:** Thứ Hai
* **Hạn chót bàn giao (Deadline):** Thứ Sáu cùng tuần (quỹ thời gian thực hiện khoảng 4 ngày).
* **Đánh giá tính khả thi:** Khả thi nếu dồn toàn lực vào phần animation mở màn và hạn chế sửa đổi sâu cấu trúc giao diện web.

## 4. Phân chia công việc và Quy trình kỹ thuật
* **Phía nhóm sinh viên (Bạn của cậu):**
  * Cung cấp file thiết kế gốc định dạng Adobe Illustrator (`.ai`) của bộ poster 2D.
  * Gửi kịch bản ngắn (script) mô tả mạch diễn biến chuyển cảnh mong muốn.
* **Phía người hỗ trợ (Cậu):**
  * Tiếp nhận trực tiếp file `.ai` gốc.
  * Tự tách lớp (layer) và cắt đôi mảng giấy theo đúng ý đồ diễn hoạt.
  * Sử dụng **After Effects** (hoặc công cụ motion phù hợp) để dựng hiệu ứng xé giấy 2D.
  * Lồng ghép phần animation đã hoàn thiện vào khung giao diện website đã được tinh chỉnh nhẹ.

## 5. Lưu ý kỹ thuật và Rủi ro cần kiểm tra
* **Kiểm tra cấu trúc file `.ai`:** File thiết kế của sinh viên thường chưa tối ưu layer cho chuyển động. Cần kiểm tra xem nét vẽ chì là đối tượng vector thuần túy hay ảnh bitmap nhúng vào để chọn phương pháp cắt lớp trên After Effects cho mượt mà.
* **Xác nhận định dạng đầu ra (Deliverable):** Cần hỏi rõ nhóm xem bài nộp cuối cùng yêu cầu xuất dưới dạng **video trình chiếu (mockup)** hay **link prototype tương tác trực tiếp** trên trình duyệt (Figma/Web) để đóng gói file cho phù hợp.