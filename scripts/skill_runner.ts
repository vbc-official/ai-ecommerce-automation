import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-ecommerce-automation",
  "title": "AI E-commerce Automation - Automate multi-channel product and order workflows | Tự động hóa việc cập nhật sản phẩm và đơn hàng",
  "description": "Automate multi-channel product and order workflows. Tự động hóa việc cập nhật sản phẩm và đơn hàng. Target: Online Sellers / Chủ shop trực tuyến.",
  "prompts": [
    "Chủ shop bán đồng thời trên nhiều kênh (Shopee, TikTok Shop, Lazada, Haravan/Sapo/WooCommerce/Shopify) và thường xuyên bị lệch tồn kho hoặc hủy đơn do hết hàng",
    "Cần tự động hóa quy trình cập nhật giá, mô tả, biến thể sản phẩm hàng loạt từ Google Sheets / ERP lên các sàn TMĐT",
    "Muốn thiết lập luồng xử lý đơn hàng tự động: nhận webhook đơn mới, phân bổ kho/đơn vị vận chuyển, phát cảnh báo low-stock qua Zalo OA / Telegram / Slack"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
