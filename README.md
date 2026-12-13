# 胡运奇 · 作品集站点（视觉对齐 Design With Black）

仿照 https://designwithblack.com/ 效果系统做的个人作品集，全中文内容。无构建步骤的原生 HTML/CSS/JS，直接静态部署即可。

## 运行

用任意静态服务器把本目录作为根目录打开（直接双击 index.html 会因 ES Module 跨域限制无法启动 WebGL）：

```sh
# 任选其一
python -m http.server 8000
npx serve .
```

本机预览：运行 `D:\作品集攻坚\启动作品集预览.bat`（端口 8813）。

## 页面

| 页面 | 内容 |
| --- | --- |
| index.html | 首页：hero 姓名 + 信条 + 5 个项目入口 + 坐标 + CTA |
| about.html | 关于我：经历 + 个人信条 + 为什么是我 |
| works.html | 作品：5 个项目 + 我的 Skill + 我的文章（详情卡 + FAQ） |
| articles.html | 文章：5 篇实战文章摘要 |
| contact.html | 联系：电话 / GitHub 大链接 + 表单占位 + 三步流程 |

## 目录结构

```
site/
  index.html / works.html / about.html / articles.html / contact.html
  css/style.css       样式（变量/主题/动效关键帧；已做中文适配：.display 行高 .95、
                      Noto Sans SC 900 大标题回退、hero 字号按汉字宽度调整）
  js/main.js          交互（滚动/指针/磁吸/倾斜/揭示/时钟）；scrub 用 Intl.Segmenter
                      中文分词逐词点亮；时钟 Asia/Shanghai
  js/scene.js         WebGL 舞台（星座 K + 实体 K，滚动跟随 + 页脚停靠）
  vendor/             lenis.min.js / three.module.min.js / RoomEnvironment.js
  fonts/              coign-57-bold-pro.woff2 + noto-sans-sc-900-subset.woff2（页面用字子集）
  assets/             avatar.jpg / mark-k.svg（favicon）/ 胡运奇-简历.docx
```

参考站解构文档见 `../DECONSTRUCTION.md`。

## 中文字体子集

`fonts/noto-sans-sc-900-full.woff2` 是 Noto Sans SC 900 全量字体（约 1.1MB），
`noto-sans-sc-900-subset.woff2` 是只含站点用字的子集（约 110KB）。文案改动后重新生成：

```sh
python ..\.notes\make-subset-font.py   # 收集 5 个页面字符并 pyftsubset
```

## 换文案要点

- 全站文案分散在 5 个 HTML 文件中；头尾（nav/menu/footer）各页一致，改一处需五处同步。
- `js/main.js` 需同步：
  - 数据高亮词正则 `const hl = /工具|业务|时间|…/i`（约 160 行）——按 lede 文案修改要滚动点亮的词；
  - 旧全屏菜单代码整体包在 `if (burger && menu) { … }` 保护块内（DOM 已删除，保留作回退）；若恢复全屏菜单，重新加回 5 页的 `<nav class="menu">` 块并把页头 `nav__links` 删掉即可。
- 表单：contact.html 无邮件后端，提交被内联脚本拦截并提示电话/GitHub；接后端时改 `js/main.js` 的 form 块。

## 动效清单（验收对照）

| 层 | 效果 |
| --- | --- |
| 加载 | 000→100 计数 + K 标记，clip-path 揭幕，一次会话只放完整版 |
| 背景 | WebGL 星座 K 线框（滚动散开、页脚聚合停靠）+ 尘埃点，双画布 scissor 分屏不遮挡页脚 logo |
| 文字 | hero 大字揭示、遮罩挖洞、信条轮换词、intro 逐词点亮、marquee 无限滚动、分区揭示级联 |
| 指针 | 环形光标 lerp 跟随、悬停多形态、data-magnetic 磁吸按钮、卡片 3D 倾斜 + 光斑 |
| 滚动 | Lenis 平滑滚动、顶部进度条、导航下滑隐藏、右侧 rail 索引、K 实体随滚动旅行 |
| 导航 | 顶部导航栏：logo + 居中导航（首页/关于我/我的作品/我的文章，当前页 accent 色 + 下划线，悬停滑入） + 主题切换 + 「联系我」按钮；移动端折成第二行 |
| 主题 | black / bone / salmon 三主题（含 WebGL 颜色联动 + 鼠标光晕），localStorage 记忆 |
| 降级 | prefers-reduced-motion 全停、触屏兜底、无 WebGL 时移除画布 |

## 已知边界

- `menu__geo` 的 line/circle 几何为模板品牌图形（全屏菜单使用）。

## 2026-12-13 回滚记录（五条整改撤销）

- 应要求，把 5 页与 JS/CSS 全部恢复到「五条整改」之前的状态：顶部导航栏撤回为全屏菜单（menu__list/menu__art/menu__says/menu__foot 原样恢复，含几何 K 线稿与 aria-current），`button.burger` 恢复；`js/main.js` 菜单代码去掉 `if (burger && menu)` 保护块、调试探针移除；`.nav__links` 相关 CSS 删除。
- 「营销做起」定位改回「销售出身 · 代码入行 · AI 加持」；about 头像恢复灰度悬停彩色；about#experience 恢复 6 条短段（去掉展开版与获奖行）。
- scene.js 的 K 兜底逻辑（contextlost try/catch + k-dock 兜底）撤回，恢复双画布 scissor 分屏；`html.k-dock #stage` 规则删除。
- 验证（playwright + 8813）：5 页无 JS 报错、菜单可开合、aria-current 正确、头像 filter=grayscale(1) contrast(1.06)、经历 6 条、底部正常。截图：预览截图/revert_*.png。

## 字体与离线

- Google Fonts（Instrument Sans / JetBrains Mono）走 CDN；离线时回退系统字体（雅黑/苹方）。
- 正文中文走系统字体（--sans 回退链），大标题中文走 Noto Sans SC 900 子集。

## 2026-12-13 品牌标识改为 SeeK

- 页头 logo（5 页 sprite 内的 `#logo` symbol，viewBox 0 0 284 77）= 纯文字「SeeK」+ 圆点 +「探索」；「探索」两个汉字已转成矢量 `<path>`（从 Noto Sans SC 900 子集提取轮廓，scale 0.054），避免 SVG `<text>` 走中文字体回退。页头不再使用三角 K 标。
- 页尾巨型词标改用独立 symbol `#logo-footer`（viewBox 0 0 203 77）= 文字「See」；词标的 K 交给 WebGL 的粉色 3D 模型：滚到底时模型停靠在 See 后面（模板原站的 K 三角区域 x 167.93–202.73），scene.js 里 K 的透明/可见性已改为常显（`kMat.opacity = 1; kPivot.visible = true`），不再淡出换扁平 K。
- `.nav__logo` 宽度 clamp(132px,12.8vw,178px)，`.nav__logo svg` aspect-ratio 284/77；footer `.footer__logo` 仍 203/77 满宽拉伸。
- 页头/页脚 aria-label 同步为 SeeK·探索 / SeeK。其余正文（hero 大字姓名、页面 title、关于我/联系等）仍是「胡运奇」，未改。

## 2026-12-11 视觉打磨（deepseek-flash 看图轮）
- 模板首屏实测（1440×900，模板渲染于 8815，注入 seen 跳过加载器）：DAMN 4 窄字占 62vw×78svh 居中；GOOD WEBSITES 单行 12vw 字体 + .34em 字距占 76vw，压在 DAMN 中部；OH... 单行小字 + 挖字黑底块；右侧竖排 W. Nominee 徽章（我方已删）。
- 首页 hero 方案 B（--damn min(24vw,38svh)，.hero__good 字体 calc(--damn*.26) 落到 ~76vw）：名字约 79vw、三文鱼行跨过中部、mono 行落在字形孔洞上——与模板关系一致。
- 修：.head h2 clamp(50px,8.8vw,158px)；.lede lh 1.12（中文不叠行）+ 首页 lede 文案缩短；.svc__row 名称栏 1.25fr、h3 clamp(46px,5.8vw,112px)；.detail h3 6vw（名称一行放下）；.cta h2 clamp(56px,9.5vw,175px)（修「工作机会」折行）——修 cta 时漏了右花括号导致后续 200 行 CSS 全失效，已补（braces 466/466）。
- 移动端（@media 760 内）：.phero h1 clamp(46px,12.2vw,95px)；.head h2 clamp(40px,10.3vw,66px)；.cta h2 clamp(36px,9.6vw,72px)；.hero__title min(28vw,22svh)；.hero__blurb max-width:100%。
- 截图方法：Edge headless 在 Windows 最小窗宽 ~496，直接 --window-size=390 会按 496 布局裁切 → 改用 .notes/site-shot/__m.html iframe 宿主（600×900 窗口 + 390×844 iframe + ?off 滚动），再裁 390×844。make-shot-offset.py 重建会清空手动补的 __m/index-bone 文件，注意顺序。
- 成品截图：预览截图/final_*.png（桌面 5 页 + bone 主题 + 移动端）。

## 2026-12-13 顶部导航栏 + 文案/头像/经历（先备份后实施）

备份：`backups\site-backup-20261213-1531\`（改动前完整副本，18 文件 / 2,704,045 B，已校验）；恢复入口 `恢复作品集备份.bat`（先把当前版存到 backups\site-pre-restore 再覆盖）。

1. **顶部导航栏**：删除 5 页 `button.burger` 与整块 `<nav class="menu">`（.notes/apply_5items.py 按行删）；页头插入 `nav.nav__links`（首页/关于我/我的作品/我的文章，当前页 `aria-current`）。CSS：mono 12.5px/字距 .14em、居中绝对定位、当前页 accent 色 + 下划线、悬停下划线从左滑入（scaleX 动画）；≤900px 换行：导航折到第二行、space-between、顶部 1px 描边。`js/main.js` 菜单代码重新包 `if (burger && menu) { … }`。
2. **文案**：15 组「销售出身 → 营销做起/营销出身」（32 处）：meta/OG/JSON-LD、hero blurb、intro h2、menu 预览语、footer、about 故事与卡片、works FAQ。产品事实保留「销售」（Easy CRM「给销售团队用」、works「真实销售数据」等 5 处）。
3. **头像恒彩色**：`.portrait img` 去掉 `grayscale(1)`（保留 `contrast(1.06)` 与 hover 描边）。
4. **经历全面展开**：about#experience 改为 `.exp` 结构——6 段经历（mono 日期 + 职务 + 单位）+ 19 条要点（每段按简历分「团队管理/校企合作/活动策划/市场调研/招生营销/开发副管/营销组长/人员培训/程序开发/账号运营/AI 产品制作」等标签）+ 末尾「获奖与证书」行；样式：accent 标签、左侧 1px 引导线、14.5–17.5px 正文。
5. **验证**（.notes/verify_5items.py，playwright msedge）：5 页 × 3 视口（1440/1024/390）无 JS 报错、无横向溢出；导航 4 链接 href/aria-current 正确；桌面导航几何（logo 58–236、导航 580–860 居中、右侧 1208–1382 不重叠）；移动端两行（导航行 y62–97、总高 113）；头像 filter=contrast(1.06)；经历 6 段 19 条 + 获奖行；截图：预览截图/nav2_*.png（桌面首页/关于我/经历区/故事区 + 移动端）。

## 2026-12-13 导航 hover 细化（光标不挡字 + 背景变色）

- 光标：`.cursor.is-link .cursor__ring` 背景由 `#fff` 改为 `transparent`——悬停链接时是 70px 空心圆环（保留 1px 白描边 + difference 混合），不再出现实心白圆遮挡文字；is-label（强调色圆 + 文案标签）与 is-text（输入框竖条）不变。
- 导航项 hover：`.nav__links a` 增加 `padding:9px 14px;border-radius:99px` 与背景过渡；`:hover/:focus-visible` 时背景为 `color-mix(in srgb, var(--fg) 9%, transparent)`（黑主题=提亮、骨白主题=压暗，自适应），文字转全亮；当前页仍是 accent 色 + 细下划线（下划线缩进到 pill 内 14px）。移动端 pill 内边距降为 8px 10px、字号 12px。
- 验证（.notes/verify_hover.py）：hover 时 cursor 类为 is-link、ring 背景 rgba(0,0,0,0)、链接背景 0.09 透明度；移开后恢复；无 JS 报错。截图：预览截图/hover_nav.png、hover_nav_zoom.png、hover_nav_mob.png。

## 2026-12-13 主题：默认骨白 + 圆点顺序（白→黑→粉）

- 圆点顺序改为 **骨白(bone) → 黑(black) → 粉(salmon)**（5 页 .theme i 的 DOM 顺序）；循环顺序 main.js `const order = ['bone','black','salmon']`，点击按视觉顺序切换。
- 默认主题改为 **bone（白/骨白）**：5 页 `<html data-theme="bone">`；预加载内联脚本与 main.js 主题存储键由 `dwb-theme` 改为 `seek-theme`（旧 key 值忽略，保证换版后所有浏览器都先以白色进入；首次点击圆点后按新 key 记住选择）。
- 验证（.notes/verify_theme.py，写 .notes/verify_theme.json）：全新 context 打开 5 页均为 bone（bg rgb(239,239,239)）；圆点顺序 bone/black/salmon、激活点=bone；点击循环 black→salmon→bone、localStorage.seek-theme 正确落值；伪造旧 key dwb-theme=salmon 仍以 bone 进入；无 JS 报错。截图：预览截图/theme_bone_default.png、theme_cycle_1.png（黑）、theme_cycle_2.png（粉）。

## 2026-12-13 口号改为「会业务的 AI 开发」

- 英雄区大字蒙层：`会做业务的 / 软件开发者` → `会业务的 / AI 开发`（index.html .hero__good 两个 span；新短语 8 字正好单行，与模板 GOOD WEBSITES 单行蒙层一致）。
- 跑马灯（index/works/contact 共 18 组）、5 页页脚简介、index 标题/og/twitter、contact JSON-LD jobTitle 同步替换（.notes/apply_slogan.py）。正文里「营销出身的 AI 软件开发者」等定位句保持不变。

## 2026-12-13 口号定稿「会业务的ai软件开发者」

- 英雄蒙层文案改为 `会业务的ai软件开发者`（会业务的 + 小写 ai + 软件开发者），桌面单行、移动端两行（span 堆叠）。
- 小写 ai 的实现：`i.ai` 关掉 .display 的 text-transform，font-size 1.45em、letter-spacing 0、line-height 1（Coign 小写 x-height≈0.59em，中文≈0.9em，×1.45 后视觉等高；i 的圆点自然略高于汉字顶线）。英雄区 ai 后补 `margin-right:calc(.34em/1.45)` 保持字距节奏。
- 同文案同步：跑马灯（works/contact/index 共 18 组，描边 span 内也用小写 ai）、5 页页脚简介、index 标题/og/twitter、contact JSON-LD jobTitle（.notes/apply_slogan2.py）。截图：预览截图/slogan2_hero.png、_overlay2_zoom.png、slogan2_band.png、slogan2_mob.png、_mob_overlay_zoom.png。
- 跑马灯修复（用户反馈「字体重叠」）：① 去掉滚动速度带来的 `skewX(±8deg)`（main.js marquee 段，改为纯 `translateX`）——倾斜时中文描边笔画的斜画会互相穿插，视觉像叠字；② `.marquee .ai{margin-right:.35em}` 抵消 scaleX 横向外扩，避免 ai 压住「软」；③ `.marquee__track` 加 `letter-spacing:.02em` 给描边中文一点呼吸。截图：预览截图/band_final3.png。
- 后调：ai 视觉高度略低于汉字（1.45em→1.33em，a 的 x-height≈0.78em vs 汉字≈0.9em），letter-spacing .06em 缓解小写偏窄；截图 _overlay3_zoom.png / _mob_overlay3_zoom.png。
- 再调（矮胖 + 左右等距，最终版）：`.ai{font-size:1.12em;letter-spacing:.04em;transform:scaleX(1.6);transform-origin:left center;display:inline-block}`，`.hero__good .ai{margin-left:.08em;margin-right:calc(.34em/1.12 + .30em)}`；同时去掉 hero 两个 span 之间的字面空格（原先使右侧间距多出≈.54em）。1440 实测：的→a 与 i→软 的视觉间隙均≈40px，与汉字字距节奏（41/42）一致；a 高≈0.67em（汉字≈0.9em）。DESKTOP 验证 1440/1280，移动端两行不受影响。截图：预览截图/slogan12_hero.png、_gaps12_zoom.png、slogan12_band.png、_mob12_zoom.png。

## 2026-12-13 首页自述段落改写（2023→2024 时间线）

- index.html #hello 的 data-scrub 段落替换为用户提供的新自述：2023 年独立做业务给客户打电话 → 被自动化流程困扰却不懂代码 → 2024 年接触用 AI 做软件（DeepSeek V2.5 时代）→ 从 CRM 到自动获客 → 业务第一语言、代码第二语言、AI 共同语言。
- 标红词（滚动点亮时变 --pop 色，字体不变）：客户 / 困扰 / 软件 / 业务 / 代码 / AI 共 9 处；main.js 高亮正则去掉「自动」（避免「自动化」被误标红），加入「困扰」「软件」。
- 截图：预览截图/lede_full.png。

## 2026-12-13 首页自述段落（精简版）

- 文案定稿（比第一版更短）：「2023 年，我还在给客户打电话，被自动化流程困扰却不懂代码。2024 年开始用 AI 做软件，那还是 DSH V2.5。后来从 CRM 到自动获客，业务是我的第一语言，代码是第二语言，而 AI 是共同语言。」
- 高亮 8 处：客户 / 困扰 / 代码 / AI / 软件 / 业务 / 代码 / AI（点亮时只换色，字体不变）。
- main.js 的 scrub 分词改为保留空格段（`if (!t) return s.segment;`），否则 Intl.Segmenter 分词后空格被吞，DSH V2.5、2023 年这类词距会粘连。
- 截图：预览截图/lede_v3.png。

## 2026-12-13 首页两段自述（cols 双栏）改写

- 左栏：「河南师范大学工商管理出身，从一线业务做起，做过校园市场、销售、渠道管理和区域运营。*我做的每个工具都来自真实业务里被浪费掉的时间*——重复的表格、低效的工作流、靠人肉翻找的获客、混乱的流程。」（<em> 段仍为三文鱼色）
- 右栏：「转型做 AI 软件开发后，我保持同一个习惯：基于业务的真实场景跑工具，再谈技术含量。独立完成从 0 到 1 的全栈开发，积累了丰富的 AI 开发经验。」
- 截图：预览截图/cols_new.png。

- 2026-12-13 补充：右栏「*基于业务的真实场景跑工具，再谈技术含量。*」也加 `<em>` 标红；两栏各有一处三文鱼色强调。截图 cols_em.png。

- 2026-12-13：「所以... 我是谁？」链接放大——`.cols .link{font-size:clamp(18px,1.55vw,22px);padding-bottom:10px;margin-top:clamp(28px,5vh,52px)}`、`:after{height:2px}`、`b{font-size:1.05em}`（只作用于首页 intro 链接，其他 .link 不变）。截图 link_big.png。

## 2026-12-13 信条卡片：标题上移 + 文案改写

- `.card` min-height clamp(300px,46vh,470px)→clamp(300px,42vh,440px)、padding 22px→`22px 22px clamp(44px,10vh,96px)`（底部内边距增大，整块 h3+p 上提约 80-100px，1440×900 下标题距卡顶 133px）。
- 五卡描述改写：务实=基于业务场景解决真实问题…不为了酷造火箭；好奇=不懂就学、保持学习…终身学习的信念；专注=做好一件事比做十个花架子有用…研磨给交付；勇气=跳出舒适圈…成长；作品=少解释，把结果做出来摆在那里。
- 影响：.cards--3（关于页）因自带 min-height 不受高度影响，但底部内边距同样生效；移动端横滑卡片正常。截图 creed_new.png / cards3_new.png / m_creed_new.png。

- 2026-12-13：五卡标题高低不齐（勇气/作品描述只有两行，标题块底对齐后整体下沉 22px）→ `.creed .card p{min-height:calc(1.55em * 3); min-height:3lh}`，描述统一按三行占位。验证：五卡 h3/p 顶部像素完全一致（3114/3203）。截图 creed_aligned.png。

- 2026-12-13：营销工作流优化描述改为「表格自动流转，把成本从两小时砍到 20 分钟。」——首页 svc 行 05（index.html L187）、作品页详情首行（works.html #marketing-workflow 的 detail__line）、作品页 JSON-LD ItemList position 5 三处同步。截图 svc5_new.png。

- 2026-12-13：作品页 FAQ「没有科班背景，靠得住吗？」答案前面补充：「AI 落地开发并无专门开设的专业，没有所谓的 AI 科班背景——现在的 AI 人才，都是自学前沿 AI 工程文章、在干中学出来的。」（用户口述，轻校对），后接原有成品验收说明。截图 faq_new.png。

## 2026-12-13 关于我页面五项改造

- phero：h1「所以...想多了解一点？」→「多了解一点」（新增 .phero--sm，字号 clamp(56px,8.5vw,170px)，1440 下 122px）；副标改为「胡运奇，懂业务的 AI 软件开发者。已交付 5 个真实运行的工具。」
- #story：删除「不怪你好奇…」整段 lede，只保留圆形头像 + 说明（.story 单列居中）。
- #creed（个人信条）：原 5 行 stack 文本改为与首页一致的轮换标题「做产品，带点 [务实/好奇/专注/勇气/作品]」（.swap reel，1700ms 轮换）。
- #origin（我的来路）→「教育经历」：stamp 改「工商管理」+ mono「河南师范大学 · 本科 · 专业前 10%」；正文=教育经历一句 + 获奖与证书 6 项（.awards 两列网格，.exp__h 分组标签）。origin stamp 字号 clamp(110px,17vw,300px)→clamp(72px,8.6vw,150px)（CJK 2×2 字过大溢出）。
- #experience（工作经历）→ 按简历分组：校园经历（协会/众优/邦尼/生物时代实习）+ 工作经历（行有恒/好想来），各条保留原 bullets；获奖条目从该区移除（并入教育经历）。
- 验证：about 页 playwright 无报错；h1 122.4px；reel 轮换生效；awards 6 项；exp 6 条 + 2 组标签（.exp__h 颜色 salmon）。截图 ab2_phero/ab2_story/ab2_creed/ab3_origin/ab4_exp/ab4_m_phero.png。

## 2026-12-13 关于我布局重构（印章区 + 居中宽卡经历）

- 结构：phero--sm（较矮，h1 上挪）→ #story 概览行（左列 工商管理 / 6 段经历 两枚描边印章 + mono 注；右列圆形头像）→ #origin 教育经历宽卡（lede + 获奖与证书 6 项 + .exp__h 校园经历 + 4 条校园经历两列 grid）→ #experience 工作经历宽卡（2 条两列 grid）→ why 三卡 → cta。原 #creed 个人信条段删除。
- 布局 CSS：.abouttop__grid{1.45fr .85fr; align-items:stretch}、印章 .display clamp(64px,7.2vw,124px) 描边 -webkit-text-stroke 1.5px var(--pop)、line-height 1.04；.aboutcard 玻璃面板 padding clamp(28px,3.2vw,52px)、圆角 22；.exp--grid{repeat(auto-fit,minmax(min(100%,430px),1fr))}；≤900px 改单列且头像在前。
- 细节：why 链接放大 clamp(17px,1.5vw,22px)+2px 下划线；卡 C 文案「3 年从营销到开发，AI 时代里，学习能力就是生产力。」；.phero--sm{min-height:min(56svh,600px)}。
- 验证：about.html 272 行结构 OK、playwright 无 JS 错误、桌面/移动截图 r2_*/r3_*.png。

- 2026-12-13：#why 两段描述更新为「因为我懂业务，从一线营销出发，知道什么工具真有人用，什么功能纯属自嗨。我的需求调研不是问卷，是在业务里泡出来的。」/「我能交付 5 个项目，全部从 0 到 1 独立完成，不是 Demo，是每天真实跑着的成品。」（用户口述原文）。截图 why_cols.png。

## 2026-12-14 新简历 PDF + 导航栏简历下载

- 新简历：桌面 胡运奇_AI开发工程师_FDE_简历.pdf（331,881B）→ site/assets/胡运奇-简历.pdf。原 docx 保留但不再被引用。
- 五页底部「简历下载」链接改为 assets/胡运奇-简历.pdf（加 download 属性）。
- 导航栏 .nav__links 新增第 5 项「简历下载」（class=nav__resume，href=assets/胡运奇-简历.pdf，download），桌面显示 salmon ↓ 小箭头（::after），≤760px 隐藏箭头且字号 10.5px。
- 验证：5 页导航 5 链接、下载属性 True；/assets/胡运奇-简历.pdf 200 application/pdf 331881；桌面/移动截图 nav_resume.png、m_nav_resume2.png。

## 2026-12-14 我的 Skill 页面 + 导航第 5 项

- 新页面 site/skills.html（由 works.html 改造）：phero「两个 Skill，越用越懂我」→ marquee「好方法，沉淀成 Skill」→ pitch → details 两个 Skill（skill-maker / teacher-explainer，各含一句话、介绍、chips、GitHub 仓库链接）→ process 四步（复盘任务/提炼步骤/写成文件/直接调用）→ FAQ 3 条 → CTA（拿走不谢）→ footer。
- 导航栏（全部 6 页）：首页/关于我/我的作品/我的 Skill/我的文章/简历下载；skills.html 上 aria-current 在「我的 Skill」；works.html 的 aria-current 保持在「我的作品」。
- 联动：works.html #my-skills 详情首链接改为「了解我的 Skill →」(skills.html)；index.html services 第 6 行 href 改为 skills.html；footer 四处看看加 Skill 链接。
- CSS：.detail h3.display.skill-h{font-size:clamp(38px,4.2vw,68px)}（长英文名防换行）；.steps h3 由 clamp(50px,5.4vw,100px) 改为 clamp(34px,4vw,58px)（4-5 字中文标题不再折行，works 页同步受益）；≤760px 导航 6 项一行（10px、nowrap、padding 6px）。
- 验证：skills.html 241 行、playwright 无 JS 错误、6 页导航 200、桌面/移动截图 skills_top/skills_details/skills_process3/skills_faq/nav_6items/m_nav_6items2.png。
