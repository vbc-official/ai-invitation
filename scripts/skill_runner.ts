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
