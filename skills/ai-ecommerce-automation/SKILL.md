---
name: ai-ecommerce-automation
description: Tự động hóa việc cập nhật sản phẩm và đơn hàng đa kênh (Shopee, TikTok Shop, Lazada, Website), đồng bộ tồn kho SKU, định tuyến đơn hàng, cảnh báo hết hàng và gửi thông báo trạng thái tự động cho khách hàng.
metadata:
  code: AI-53
  title: "AI E-commerce Automation"
  group: "Có thể thu phí"
  priority: null
  score: null
  target_users: "Chủ shop trực tuyến"
  menu_categories:
    - "New Skills"
    - "E-commerce"
    - "Automation"
  version: "1.0.0"
---

# AI E-commerce Automation

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Skill giúp chủ shop trực tuyến thiết kế, chuẩn hóa và triển khai hệ thống tự động hóa vận hành bán hàng đa kênh: đồng bộ SKU/tồn kho thời gian thực, định tuyến đơn hàng thông minh, cảnh báo tồn kho thấp và chăm sóc khách hàng tự động theo từng trạng thái đơn.

## Khi nào kích hoạt (When to Use)

- Chủ shop bán đồng thời trên nhiều kênh (Shopee, TikTok Shop, Lazada, Haravan/Sapo/WooCommerce/Shopify) và thường xuyên bị lệch tồn kho hoặc hủy đơn do hết hàng.
- Cần tự động hóa quy trình cập nhật giá, mô tả, biến thể sản phẩm hàng loạt từ Google Sheets / ERP lên các sàn TMĐT.
- Muốn thiết lập luồng xử lý đơn hàng tự động: nhận webhook đơn mới, phân bổ kho/đơn vị vận chuyển, phát cảnh báo low-stock qua Zalo OA / Telegram / Slack.
- Cần xây dựng chuỗi tin nhắn tự động theo hành trình đơn hàng (`Đang đóng gói` -> `Đang giao` -> `Giao thành công` -> `Xin đánh giá 5*`).
- Muốn tự động tổng hợp báo cáo doanh thu, tỷ lệ hoàn hàng và tồn kho chậm luân chuyển (Dead Stock) hàng tuần để tối ưu dòng tiền nhập hàng.
- Không dùng khi shop chỉ bán 1 kênh quy mô rất nhỏ (< 5 đơn/ngày) chưa cần tích hợp API/webhook, hoặc khi người dùng chỉ hỏi cách chạy quảng cáo/livestream bán hàng.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Hỏi ngắn gọn tối đa 3-4 ý nếu người dùng chưa cung cấp đủ; áp dụng mặc định thông minh cho phần còn lại:

| Tham số đầu vào | Giá trị mặc định (Smart Default) | Ghi chú khai thác |
|---|---|---|
| Kênh bán hàng đang dùng | Shopee + TikTok Shop + Google Sheets làm Master SKU | Bổ sung Lazada, Website (Shopify/WooCommerce/Sapo) nếu có |
| Công cụ tự động hóa | n8n (ưu tiên tự chủ chi phí) hoặc Make / Apps Script | Chuyển sang Zapier nếu người dùng không có kỹ thuật |
| Kênh nhận cảnh báo nội bộ | Telegram Bot hoặc Zalo OA / Slack | Cảnh báo low-stock, đơn lỗi, đơn hủy |
| Ngưỡng cảnh báo tồn kho (Safety Stock) | `<= 5` sản phẩm hoặc `< 3 ngày` bán trung bình | Tránh oversell khi chạy Flash Sale |
| Kênh nhắn tin khách hàng | Zalo ZNS / SMS Brandname / Chat sàn | Tuân thủ quy định chống spam của sàn và Zalo |

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

### Bước 1: Chuẩn hóa Master SKU & Ma trận đồng bộ
- Thống nhất một mã `Master_SKU` duy nhất cho mỗi biến thể (màu sắc, kích cỡ) làm khóa chính ánh xạ sang `Platform_SKU` trên Shopee, TikTok Shop, Lazada và Website.
- Xác định **Single Source of Truth (SSOT)** cho tồn kho (Google Sheets, KiotViet, Sapo hoặc DB nội bộ) và quy tắc trừ kho dự phòng (`Buffer_Stock`) cho các khung giờ Flash Sale.
- Quy định rõ quy tắc xử lý **Combo / Bundle SKU** (1 mã combo trừ đồng thời nhiều `Master_SKU` thành phần) và đồng bộ giá niêm yết vs giá khuyến mãi theo từng sàn để không bán lỗ.

### Bước 2: Thiết kế kiến trúc Webhook & Đồng bộ tồn kho
- Vẽ luồng **Event-Driven**: Khi có đơn mới hoặc hủy đơn từ Webhook sàn -> cập nhật SSOT -> đẩy API cập nhật tồn kho sang các kênh còn lại trong vòng < 60 giây.
- Thiết kế cơ chế **Idempotency** (khóa `order_id + event_type`) và **Polling Fallback** (chạy cron mỗi 15 phút) để không bỏ sót đơn khi webhook sàn bị trễ hoặc mất gói tin.
- Bổ sung bước kiểm tra chữ ký bảo mật (**HMAC-SHA256 Signature Verification**) và cơ chế **Token Refresh** tự động (OAuth2 Shopee/TikTok/Lazada) trước khi gọi API cập nhật.

### Bước 3: Tự động hóa định tuyến đơn & Cảnh báo Low-Stock
- Thiết lập quy tắc định tuyến đơn hàng: chọn kho gần khách nhất, tách đơn hàng pre-order, gắn tag đơn giá trị cao (COD lớn hoặc khách VIP) để nhân viên xác nhận thủ công.
- Cài đặt trigger cảnh báo khi `Available_Stock <= Safety_Stock` hoặc phát hiện **Oversell Risk**, gửi tin nhắn kèm link nhập hàng nhanh về Telegram/Zalo nội bộ.
- Tự động phân loại đơn hàng cần đóng gói ưu tiên (Hỏa tốc / Giao nhanh) và xuất danh sách nhặt hàng (**Pick-list**) tổng hợp theo SKU vào đầu mỗi ca sáng/chiều.

### Bước 4: Thiết lập chuỗi thông báo khách hàng & Xin đánh giá 5*
- Xây dựng state machine trạng thái đơn hàng:
  1. `Đang đóng gói`: Xác nhận đơn, dự kiến thời gian bàn giao ĐVVC.
  2. `Đang giao`: Gửi mã vận đơn + link tra cứu hành trình.
  3. `Giao thành công`: Hướng dẫn sử dụng/bảo quản + chính sách đổi trả nhanh.
  4. `Xin đánh giá 5*` (sau 24-48h giao thành công): Mời đánh giá kèm ưu đãi voucher cho lần mua sau (tuân thủ chính sách không ép buộc của sàn).
- Áp dụng **Quiet Hours Gate** (chỉ gửi tin trong khung 08:30-20:30) và **Frequency Cap** để tránh làm phiền khách mua nhiều đơn cùng lúc.

### Bước 5: Kiểm thử Sandbox, Xử lý lỗi & Bàn giao vận hành
- Thiết lập nhánh **Error Handling / Dead-Letter Queue (DLQ)**: lưu các đơn/SKU đồng bộ thất bại vào sheet `Sync_Errors` kèm mã lỗi API và retry tự động 3 lần theo exponential backoff.
- Chạy test tối thiểu 3 kịch bản: (1) Đơn mới trừ kho đa kênh, (2) Hủy đơn hoàn kho, (3) API sàn trả lỗi 429/500.
- Lập lịch đối soát tồn kho cuối ngày (**End-of-Day Reconciliation**) so sánh số lượng bán thực tế trên các sàn với biến động SSOT.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Mỗi lần thực thi cần xuất đủ 4 phần rõ ràng, sẵn sàng triển khai:

1. **Sơ đồ kiến trúc & Ma trận SKU (Architecture & SKU Mapping)**:
   - Bảng ánh xạ `Master_SKU` <-> `Shopee_SKU` / `TikTok_SKU` / `Lazada_SKU` / `Website_SKU`.
   - Sơ đồ luồng dữ liệu hai chiều giữa các sàn, SSOT và công cụ automation (n8n/Make/Apps Script).
   - Công thức tính `Available_To_Sell` kèm `Buffer_Stock` cho Flash Sale và quy tắc tách Combo SKU.
2. **Đặc tả Workflow chi tiết (n8n / Make / Apps Script Spec)**:
   - Danh sách Trigger (Webhook + Cron Polling dự phòng), Node xử lý, điều kiện rẽ nhánh.
   - Quy tắc **Idempotency Key** (`order_id + event_status`), xác thực chữ ký HMAC và refresh OAuth2 token.
   - Nhánh **Error Handling & Dead-Letter Queue (DLQ)**: retry exponential backoff 3 lần, ghi log lỗi vào `Sync_Errors`.
3. **Bộ quy tắc Cảnh báo & Định tuyến đơn (Routing & Alert Rules)**:
   - Quy tắc phân bổ kho theo vị trí địa lý, tách đơn Pre-order, gắn cờ đơn COD giá trị cao.
   - Ngưỡng `Safety_Stock` theo tốc độ bán trung bình 7 ngày và mẫu tin nhắn cảnh báo Telegram/Zalo.
4. **Kịch bản Chăm sóc khách hàng tự động (4-Stage Notification Copy)**:
   - Nội dung tin nhắn chuẩn cho 4 trạng thái: `Đang đóng gói` -> `Đang giao` -> `Giao thành công` -> `Xin đánh giá 5*`.
   - Biến cá nhân hóa (`{{ten_khach}}`, `{{ma_don}}`, `{{ma_van_don}}`, `{{ten_dvvc}}`) và quy tắc Quiet Hours (08:30-20:30).

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Trước khi bàn giao giải pháp cho chủ shop, kiểm tra toàn bộ các tiêu chí sau và đối chiếu mẫu tại [references/templates.md](./references/templates.md):

- [ ] Có `Master_SKU` thống nhất và `Buffer_Stock` chống oversell giữa Shopee, TikTok Shop, Lazada, Website.
- [ ] Có cả cơ chế **Webhook thời gian thực** lẫn **Cron Polling dự phòng** và kiểm tra trùng lặp (`Idempotency Key`).
- [ ] Nhánh xử lý lỗi (API rate limit 429, token hết hạn, mất kết nối) được ghi log và cảnh báo về kênh nội bộ.
- [ ] Chuỗi 4 trạng thái thông báo khách hàng có biến cá nhân hóa đầy đủ và đúng thời điểm gửi (tránh gửi ban đêm 22h-7h).
- [ ] Đã đính kèm ít nhất 1 kịch bản kiểm thử thực tế (tạo đơn -> trừ kho -> hủy đơn -> hoàn kho) để chủ shop nghiệm thu.
- [ ] Có lịch đối soát tồn kho cuối ngày (End-of-Day Reconciliation) đảm bảo không lệch số liệu giữa sàn và kho thực.
