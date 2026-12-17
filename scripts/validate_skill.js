#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
