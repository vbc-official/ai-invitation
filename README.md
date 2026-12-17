# AI Invitation

> **EN:** Design wedding, birthday, and event invitations | **VI:** Thiết kế thiệp cưới, sinh nhật và sự kiện
> **Target Users / Đối tượng:** Event Organizers / Người tổ chức sự kiện | **Group:** Dễ lan truyền | **Categories:** `Design, Lifestyle`

Design wedding, birthday, and event invitations. Thiết kế thiệp cưới, sinh nhật và sự kiện.

---

## When to Use / Khi nào sử dụng

- Người dùng cần viết lời mời và bố cục thiệp cưới (Lễ Vu Quy, Lễ Thành Hôn, Lễ Tân Hôn, Tiệc Báo Hỷ).
- Người dùng chuẩn bị thiệp sinh nhật (thôi nôi, sinh nhật bé, tiệc tuổi mới, mừng thọ) hoặc sự kiện doanh nghiệp (khai trương, gala dinner, hội thảo, year-end party).
- Người dùng cần chuyển đổi một mẫu thiệp sang hai phiên bản: **bản in giấy** (A5/A6, có bù xén bleed) và **bản điện tử** (thiệp dọc 9:16 gửi Zalo/Messenger hoặc 4:5 đăng Facebook).
- Người dùng muốn tạo prompt AI (Midjourney, Flux, Nano Banana, Canva) để vẽ khung viền hoa văn, màu sắc chủ đạo phù hợp phong cách sự kiện.

## Workflow / Quy trình thực hiện

1. Lỗi thường gặp cần tránh (Common Pitfalls)

## Inside This Skill / Tài liệu bên trong

- [skills/ai-invitation/SKILL.md](./skills/ai-invitation/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-invitation/references/templates.md](./skills/ai-invitation/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-invitation.git
```

### Antigravity (Plugin)
Copy `ai-invitation/` into your plugins directory / Chép thư mục `ai-invitation/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-invitation\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-invitation/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-invitation/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-invitation/SKILL.md` and bilingual templates in `skills/ai-invitation/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Người dùng cần viết lời mời và bố cục thiệp cưới (Lễ Vu Quy, Lễ Thành Hôn, Lễ Tân Hôn, Tiệc Báo Hỷ)"*
- *"Người dùng chuẩn bị thiệp sinh nhật (thôi nôi, sinh nhật bé, tiệc tuổi mới, mừng thọ) hoặc sự kiện doanh nghiệp (khai trương, gala dinner, hội thảo, year-end party)"*
- *"Người dùng cần chuyển đổi một mẫu thiệp sang hai phiên bản: bản in giấy (A5/A6, có bù xén bleed) và bản điện tử (thiệp dọc 9:16 gửi Zalo/Messenger hoặc 4:5 đăng Facebook)"*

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
