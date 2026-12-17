# AI E-commerce Automation

> **EN:** Automate multi-channel product and order workflows | **VI:** Tự động hóa việc cập nhật sản phẩm và đơn hàng
> **Target Users / Đối tượng:** Online Sellers / Chủ shop trực tuyến | **Group:** Có thể thu phí | **Categories:** `New Skills, E-commerce, Automation`

Automate multi-channel product and order workflows. Tự động hóa việc cập nhật sản phẩm và đơn hàng.

---

## When to Use / Khi nào sử dụng

- Chủ shop bán đồng thời trên nhiều kênh (Shopee, TikTok Shop, Lazada, Haravan/Sapo/WooCommerce/Shopify) và thường xuyên bị lệch tồn kho hoặc hủy đơn do hết hàng.
- Cần tự động hóa quy trình cập nhật giá, mô tả, biến thể sản phẩm hàng loạt từ Google Sheets / ERP lên các sàn TMĐT.
- Muốn thiết lập luồng xử lý đơn hàng tự động: nhận webhook đơn mới, phân bổ kho/đơn vị vận chuyển, phát cảnh báo low-stock qua Zalo OA / Telegram / Slack.
- Cần xây dựng chuỗi tin nhắn tự động theo hành trình đơn hàng (`Đang đóng gói` -> `Đang giao` -> `Giao thành công` -> `Xin đánh giá 5*`).
- Muốn tự động tổng hợp báo cáo doanh thu, tỷ lệ hoàn hàng và tồn kho chậm luân chuyển (Dead Stock) hàng tuần để tối ưu dòng tiền nhập hàng.

## Workflow / Quy trình thực hiện

1. Chuẩn hóa Master SKU & Ma trận đồng bộ
2. Thiết kế kiến trúc Webhook & Đồng bộ tồn kho
3. Tự động hóa định tuyến đơn & Cảnh báo Low-Stock
4. Thiết lập chuỗi thông báo khách hàng & Xin đánh giá 5*
5. Kiểm thử Sandbox, Xử lý lỗi & Bàn giao vận hành

## Inside This Skill / Tài liệu bên trong

- [skills/ai-ecommerce-automation/SKILL.md](./skills/ai-ecommerce-automation/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-ecommerce-automation/references/templates.md](./skills/ai-ecommerce-automation/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-ecommerce-automation.git
```

### Antigravity (Plugin)
Copy `ai-ecommerce-automation/` into your plugins directory / Chép thư mục `ai-ecommerce-automation/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-ecommerce-automation\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-ecommerce-automation/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-ecommerce-automation/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-ecommerce-automation/SKILL.md` and bilingual templates in `skills/ai-ecommerce-automation/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Chủ shop bán đồng thời trên nhiều kênh (Shopee, TikTok Shop, Lazada, Haravan/Sapo/WooCommerce/Shopify) và thường xuyên bị lệch tồn kho hoặc hủy đơn do hết hàng"*
- *"Cần tự động hóa quy trình cập nhật giá, mô tả, biến thể sản phẩm hàng loạt từ Google Sheets / ERP lên các sàn TMĐT"*
- *"Muốn thiết lập luồng xử lý đơn hàng tự động: nhận webhook đơn mới, phân bổ kho/đơn vị vận chuyển, phát cảnh báo low-stock qua Zalo OA / Telegram / Slack"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
