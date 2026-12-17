# AI E-commerce Automation

> **Tự động hóa việc cập nhật sản phẩm và đơn hàng.** - Dành cho **Chủ shop trực tuyến** | Phân nhóm: **Có thể thu phí** | Danh mục: `New Skills, E-commerce, Automation`

Tự động hóa việc cập nhật sản phẩm và đơn hàng.

---

## Khi nào sử dụng (When to Use)

- Chủ shop bán đồng thời trên nhiều kênh (Shopee, TikTok Shop, Lazada, Haravan/Sapo/WooCommerce/Shopify) và thường xuyên bị lệch tồn kho hoặc hủy đơn do hết hàng.
- Cần tự động hóa quy trình cập nhật giá, mô tả, biến thể sản phẩm hàng loạt từ Google Sheets / ERP lên các sàn TMĐT.
- Muốn thiết lập luồng xử lý đơn hàng tự động: nhận webhook đơn mới, phân bổ kho/đơn vị vận chuyển, phát cảnh báo low-stock qua Zalo OA / Telegram / Slack.
- Cần xây dựng chuỗi tin nhắn tự động theo hành trình đơn hàng (`Đang đóng gói` -> `Đang giao` -> `Giao thành công` -> `Xin đánh giá 5*`).
- Muốn tự động tổng hợp báo cáo doanh thu, tỷ lệ hoàn hàng và tồn kho chậm luân chuyển (Dead Stock) hàng tuần để tối ưu dòng tiền nhập hàng.

## Quy trình thực hiện (Workflow)

1. Chuẩn hóa Master SKU & Ma trận đồng bộ
2. Thiết kế kiến trúc Webhook & Đồng bộ tồn kho
3. Tự động hóa định tuyến đơn & Cảnh báo Low-Stock
4. Thiết lập chuỗi thông báo khách hàng & Xin đánh giá 5*
5. Kiểm thử Sandbox, Xử lý lỗi & Bàn giao vận hành

## Tài liệu bên trong

- [skills/ai-ecommerce-automation/SKILL.md](./skills/ai-ecommerce-automation/SKILL.md) - Hướng dẫn vận hành, Smart Defaults, cấu trúc đầu ra và Checklist kiểm chứng.
- [skills/ai-ecommerce-automation/references/templates.md](./skills/ai-ecommerce-automation/references/templates.md) - Biểu mẫu copy-ready & ví dụ thực tế tiếng Việt.

---

## Cài đặt (Installation)

```bash
git clone https://github.com/vbc-official/ai-ecommerce-automation.git
```

### Antigravity (dạng Plugin)
Chép thư mục `ai-ecommerce-automation/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-ecommerce-automation\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-ecommerce-automation/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (dạng Skill độc lập)
Chép thư mục `skills/ai-ecommerce-automation/` vào thư mục skills tương ứng (`~/.gemini/config/skills/`, `~/.claude/skills/`, hoặc `.agents/skills/` trong dự án).

---

## Giấy phép

Phát hành theo giấy phép **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (Cộng đồng Doanh nghiệp Việt Nam).
Thuộc bộ sưu tập [vbc-official/ai-skills](https://github.com/vbc-official/ai-skills).
