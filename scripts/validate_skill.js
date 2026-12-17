#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-invitation",
  "title": "AI Invitation - Design wedding, birthday, and event invitations | Thiết kế thiệp cưới, sinh nhật và sự kiện",
  "description": "Design wedding, birthday, and event invitations. Thiết kế thiệp cưới, sinh nhật và sự kiện. Target: Event Organizers / Người tổ chức sự kiện.",
  "prompts": [
    "Người dùng cần viết lời mời và bố cục thiệp cưới (Lễ Vu Quy, Lễ Thành Hôn, Lễ Tân Hôn, Tiệc Báo Hỷ)",
    "Người dùng chuẩn bị thiệp sinh nhật (thôi nôi, sinh nhật bé, tiệc tuổi mới, mừng thọ) hoặc sự kiện doanh nghiệp (khai trương, gala dinner, hội thảo, year-end party)",
    "Người dùng cần chuyển đổi một mẫu thiệp sang hai phiên bản: bản in giấy (A5/A6, có bù xén bleed) và bản điện tử (thiệp dọc 9:16 gửi Zalo/Messenger hoặc 4:5 đăng Facebook)"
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

function printPrompts() {
  SKILL_SPEC.prompts.forEach((p, i) => console.log(`${i + 1}. ${p}`));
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
