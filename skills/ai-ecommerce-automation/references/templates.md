# Templates & Worked Example: AI E-commerce Automation

## Template 1: Bảng ánh xạ Master SKU & Quy tắc Tồn kho (SSOT)

| Master_SKU | Tên sản phẩm & Biến thể | Shopee_SKU | TikTok_SKU | Website_SKU | Tồn kho thực | Buffer_FlashSale | Ngưỡng Low-Stock |
|---|---|---|---|---|---|---|---|
| `AO-THUN-DEN-M` | Áo thun Cotton Đen - Size M | `SHP-ATD-M` | `TT-ATD-M` | `WEB-ATD-M` | 45 | 5 | `<= 8` |
| `AO-THUN-DEN-L` | Áo thun Cotton Đen - Size L | `SHP-ATD-L` | `TT-ATD-L` | `WEB-ATD-L` | 12 | 3 | `<= 8` |

**Công thức tồn kho khả dụng đẩy lên sàn:**
`Available_To_Sell = MAX(0, Ton_Kho_Thuc - Buffer_FlashSale)`

---

## Template 2: Kịch bản Thông báo Trạng thái Đơn hàng (4 Giai đoạn)

1. **Đang đóng gói (Trigger: Đơn đã xác nhận / Chờ lấy hàng)**
   > "Dạ chào {{ten_khach}}, đơn hàng `#{{ma_don}}` ({{ten_san_pham}}) tại **{{ten_shop}}** đang được kiểm tra và đóng gói cẩn thận. Dự kiến kiện hàng sẽ bàn giao cho ĐVVC trong hôm nay ạ!"
2. **Đang giao (Trigger: ĐVVC đã lấy hàng - trạng thái `SHIPPING`)**
   > "Tin vui cho {{ten_khach}}! Đơn `#{{ma_don}}` đã lên xe giao đến bạn. Mã vận đơn: `{{ma_van_don}}` ({{ten_dvvc}}). Bạn để ý điện thoại giúp shop nhé!"
3. **Giao thành công (Trigger: Trạng thái `DELIVERED`)**
   > "Đơn `#{{ma_don}}` đã giao thành công! {{ten_shop}} gửi bạn hướng dẫn bảo quản nhanh: [Link]. Nếu sản phẩm có bất kỳ lỗi nhỏ nào, nhắn ngay cho shop trong 7 ngày để được đổi mới miễn phí ạ."
4. **Xin đánh giá 5* (Trigger: Sau 24h kể từ lúc `DELIVERED`, khung giờ 09:00–20:00)**
   > "Chào {{ten_khach}}, bạn đã dùng {{ten_san_pham}} chưa ạ? Nếu hài lòng, bạn tặng {{ten_shop}} 1 đánh giá 5 sao kèm ảnh thực tế nhé. Shop xin gửi tặng mã `CAMON15K` giảm 15.000đ cho đơn tiếp theo ạ!"

---

## Template 3: Đặc tả Workflow Đồng bộ Đơn & Cảnh báo Low-Stock (n8n / Apps Script)

```text
[Trigger] Webhook nhận đơn mới (Shopee / TikTok Shop / Website)
   │
   ▼
[Node 1: Idempotency Check] Kiểm tra `order_id + event_status` trong Sheet `Order_Logs`
   ├─ Đã tồn tại -> Dừng (tránh trừ kho 2 lần)
   └─ Chưa có -> Ghi log & đi tiếp
   │
   ▼
[Node 2: SKU Mapping & Update SSOT] Tra cứu `Platform_SKU` -> `Master_SKU` -> Trừ tồn kho
   │
   ▼
[Node 3: Fan-out Stock Sync] Gọi API cập nhật `Available_To_Sell` sang các sàn còn lại
   ├─ Thành công -> Cập nhật timestamp đồng bộ
   └─ Lỗi API (429/500) -> Retry 3 lần -> Vẫn lỗi: ghi `Sync_Errors` + báo Telegram
   │
   ▼
[Node 4: Low-Stock Alert] Nếu `Ton_Kho_Thuc <= Nguong_Low_Stock`
   └─ Gửi Telegram: "⚠️ LOW STOCK: {{Master_SKU}} chỉ còn {{Ton_Kho_Thuc}} cái. Nhập thêm ngay!"
```

---

## Worked Example (Ví dụ thực tế tại Việt Nam)

**Bối cảnh:** Shop thời trang nữ *Mây Boutique* bán 80–120 đơn/ngày trên Shopee (60%), TikTok Shop (30%) và Website Haravan (10%). Trước đây nhân viên sửa tồn kho tay mỗi tối nên hay bị khách đặt trùng size hết hàng khi livestream TikTok, mất điểm sao quả tạ trên Shopee.

**Giải pháp triển khai bằng Google Sheets + n8n:**
1. **Chuẩn hóa 150 biến thể** sang mã `Master_SKU` dạng `DAM-LUA-KEM-S`, đặt `Buffer_FlashSale = 3` cho các mẫu hot.
2. **Luồng đồng bộ real-time:** Khi có đơn trên TikTok Shop, Webhook bắn về n8n -> kiểm tra trùng `order_id` -> trừ tồn kho trên Google Sheets -> đẩy API cập nhật tồn kho mới lên Shopee và Haravan trong 12 giây. Chạy thêm Cron mỗi 15 phút để đối soát đơn phòng khi mất webhook.
3. **Cảnh báo & CSKH:** Khi size S mẫu đầm lụa còn 5 chiếc, Telegram báo ngay cho bộ phận kho nhập thêm. Khách hàng nhận tin Zalo ZNS tự động ở 4 mốc (`Đang đóng gói` -> `Đang giao` -> `Giao thành công` -> `Xin đánh giá 5*` sau 24h).
4. **Kết quả sau 30 ngày:** Tỷ lệ hủy đơn do hết hàng giảm từ 4,2% xuống **0,3%**, tiết kiệm **2,5 giờ/ngày** nhập liệu thủ công và tăng tỷ lệ đánh giá 5* có ảnh thêm 35%.
