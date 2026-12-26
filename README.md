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
| index.html | 首页：hero 姓名 + 信条 + 8 个入口（6 作品 + Skill + 文章）+ 坐标 + CTA |
| about.html | 我的经历：首屏英雄页（标题 + 印象标签 + 头像，严格一屏 100svh）+ 跑马灯「终身学习 K 越努力越幸运」+ 教育与工作经历 + 我的优势 |
| works.html | 我的作品：首屏英雄页（SELECTED 实心 + WORKS 描边巨幅字 + 跑马灯同款红色 mark + FROM BUSINESS PROBLEMS TO AI TOOLS + SCROLL / 06 WORKS · 05 SKILLS · 10 ARTICLES，严格一屏 100svh）+ 跑马灯 +「THE INDEX / 目录」区块（作品 6 行中英文列表 + Skill·文章两张入口卡）+ 6 个作品（左 1/3 文字，右 2/3 展示图册）：展示图册 = 最多 4 张截图向左下→右上（前→后）叠放，左下角「N 张」胶囊，点击图片叠放处打开全屏图册（圆形展开 + 逐图说明）（v11.1 起全屏圆形展开、无灰底框）+ 我的 Skill（#skills，5 张卡片）+ 我的文章（#articles，10 行横栏列表）；含开发逻辑 + FAQ |
| skills.html | （旧页保留可访问，不再进导航）5 个 Skill 摘要 |
| articles.html | （旧页保留可访问，不再进导航）10 篇实战文章摘要 |
| article-1..10.html | 文章详情页（9《RAG知识库分块策略》、10《RAG知识库优化策略》含代码块样式与 Word 版下载） |
| contact.html | 联系：电话 / GitHub 大链接 + 表单占位 + 三步流程 |
| components.html | 组件库 / 设计规范页（不在主导航） |

## 目录结构

```
site/
  index.html / works.html / about.html / articles.html / contact.html
  css/style.css       样式（变量/主题/动效关键帧；已做中文适配：.display 行高 .95、
                      Noto Sans SC 900 大标题回退、hero 字号按汉字宽度调整）
  js/main.js          交互（滚动/指针/磁吸/倾斜/揭示/时钟）；scrub 用 Intl.Segmenter
                      中文分词逐词点亮；时钟 Asia/Shanghai
  js/gallery.js       作品页界面图册（数据 + 全屏图册：圆形展开 / FLIP / 逐图说明 / 缩略图 / 键盘 / 锁定滚动）
  assets/gallery/     6 个作品的界面截图（jpg，每个 3–7 张）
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
python ..\.notes\make-subset-font.py   # 收集 HTML 与 JS 用字并 pyftsubset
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
| 图册 | 点作品图册 → 从点击点圆形展开全屏 + 缩略图 FLIP 到大图；左侧大图、右侧逐图说明；←/→、缩略图、触控切换，右上 ✕ 或 Esc 关闭 |
| 指针 | 环形光标 lerp 跟随、悬停多形态、data-magnetic 磁吸按钮、卡片 3D 倾斜 + 光斑 |
| 滚动 | Lenis 平滑滚动、顶部进度条、导航下滑隐藏、右侧 rail 索引、K 实体随滚动旅行 |
| 导航 | 顶部导航栏：logo + 居中导航（首页/我的经历/我的作品，当前页 accent 色 + 下划线，悬停滑入） + 主题切换 + 「简历下载」+「联系我」按钮；移动端折成第二行（联系我隐藏，简历下载保留） |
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

## 2026-12-14 部署上线（GitHub Pages）

- 线上地址：https://hudashuai36493729.github.io/portfolio/ （仓库 hudashuai36493729/portfolio，main 分支，legacy 分支存旧站备份）
- 为适配子路径，全部资源引用改为相对路径（css/style.css、vendor/…、importmap 必须用 ``./vendor/three.module.min.js`` —— 裸值会被 import map 视为非法裸说明符而失效，表现为 WebGL 场景消失）。
- 本机 git push 到 github.com:443 被网络阻断（Connection reset），改用 GitHub API 部署：.notes/deploy_via_api.py（blobs→tree→commit→PATCH ref）；.notes/stage_deploy2.py 负责把 site 全量复制到 .deploy/portfolio 并保证 .nojekyll。
- 一键脚本：项目根目录 部署到GitHub.bat（先暂存再 API 上传，约 30 秒后 GitHub Pages 自动重建）。
- 部署后校验：15 个资源全部 200（含 CJK 文件名简历 PDF）；无头 Edge 渲染 6 页无 console 错误，WebGL 星座+挤出 K 正常。

## 2026-12-14 网页组件库（components.html + css/components.css）

- 新增 site/components.html（品牌规范 / 文字样式组件展示页，不挂全站导航，独立访问 /components.html）与 site/css/components.css（六组文字组件 + 等宽标签 + 标志尺寸辅助类）。
- 内容：01 标志标准字（页头 SeeK·探索 / 页尾 See / 图形标 K，字体 Noto Sans SC 900、viewBox、最小尺寸 24px、安全留白、可以用法/禁用）；02 标准色（7 个基础色 + 三套主题 bone/black/salmon 预览 + 90/7/3 配色比例）；03 文字组件 .c-h1--cn / .c-h1--en / .c-h2--cn / .c-h2--en / .c-body--cn / .c-body--en（+ .c-mono），每张卡片含实时样例、规格表、可复制 HTML；04 使用方式与设计变量清单。
- 组件类使用规则：.c-h1 基础类 + --cn/--en 字体修饰类；正文行宽 ≤ 62ch；强调词用 var(--pop)。
- 页面自带主题圆点切换（复用 seek-theme 记忆）、代码一键复制；外层 svg 用 <use> 必须补 viewBox（否则宽高比失效，移动端顶栏会被撑宽）。
- 验证：桌面 1440 / 移动 390 截图，无 JS 错误，无横向溢出。

## 组件库字体规则（2026-12-14）

- 大标题：英文最大（`.c-h1.c-h1--en`，clamp(44px,7.2vw,140px)），中文缩小（`.c-h1.c-h1--cn`，clamp(28px,3.6vw,72px)，约英文一半，行高 1.05）；组件库 hero 改为双语 `WEB COMPONENTS` + 小号「网页组件库」。
- 小标题：中英双语（`.c-h2` 容器内 `.c-h2__en` 英文 clamp(26px,3vw,48px)、`.c-h2__cn` 中文 clamp(15px,1.5vw,24px)，中文比英文小）；站点节头（01–04）同步改为英文大字 + 中文小字；顶部目录 4 个胶囊改为英文大字 + 中文小字两行。
- 正文：单语，不做中英双语（`.c-body--cn` / `.c-body--en` 保持独立单语；类型卡标注「单语」）。
- 类型组件卡合并为 5 组：01 大标题·中文 / 02 大标题·英文 / 03 小标题·中英双语 / 04 正文·中文（单语）/ 05 正文·英文（单语）/＋等宽标签；规格表与复制代码同步更新；使用方式代码示例更新。
- 涉及文件：site/components.html、site/css/components.css。截图 typo_top.png / typo_h2b.png / typo2_cn.png / typo2_use.png / typo2_m_top.png。

## 作品页双语标题（2026-12-14）

将组件库字体规则套用到 works.html：大标题英文最大、中文缩小；小标题中英双语（中文比英文小）；正文保持单语。

- 新结构：`<h1 class="display bi"><span class="en">…</span><span class="cn">…</span></h1>`（phero 1 处、head h2 3 处、detail h3 7 处、steps h3 4 处、faq summary 5 处、cta h2 1 处）。
- phero: Five Projects / Two Series + 五个项目，两个专题
- services 节头: 5 Projects + 2 Series / One by One + 5 个项目 + 2 个专题 · 逐个看
- 7 个作品标题: Easy CRM/客户关系管理系统、B2B Lead Radar/B2B 获客雷达、Hooker/自动获客工具、Bilibili View Predictor/B站播放量预测、Marketing Workflow/营销工作流优化、My Skills/我的 Skill、My Articles/我的文章
- process: From Idea to Running / Four Steps + 四步走；四步: Find the Problem / Ship It Fast / AI Speedup / Save & Reuse（找到真问题/最快跑通/AI 加速/沉淀复用）
- faqs: Quick Answers + 快问快答；5 条 FAQ: All Solo? / What's Your Stack? / No CS Degree — Reliable? / What Are You Looking For? / Remote OK? + 中文问题
- cta: Want the Details? Or Build the Next One + 想聊聊细节？或者一起做下一个
- CSS：style.css 末尾「作品页：双语标题」块。`.bi{display:grid;gap:.12em;justify-items:start;align-content:start;align-items:start}`；`.en` 全大写；`.cn` Noto Sans SC 700、62% fg、line-height 1.25、letter-spacing .06em、text-transform:none；各语境字号覆盖（phero/head/detail/steps/faq/cta + 760px 移动端）。
- 注意：.bi 必须带 align-content:start / align-items:start（初版缺失时 detail h3 被行高拉伸，EN 与 CN 上下分离巨远）。
- 截图：wbi_top.png、wbi_head.png、wbi2_detail1.png、wbi_process.png、wbi2_faq.png、wbi2_cta.png、wbi2_m_detail.png。验证：无 JS/console 报错、桌面/移动无横向溢出。

## 2026-12-14 全站双语标题（所有页面套用作品页规则）

规则（来自 components.html 字体规范）：大标题 = 英文最大 + 中文缩小；小标题（节标题）中英双语、中文小字；正文单语；目录/卡片/步骤/FAQ 问句同步双语。结构统一为 `.bi` 容器 + `.en` / `.cn` 两个 span。

- index.html：hero h1 改为 `hero__en`（HU YUNQI，8 个 .ch 字母 + 空格 .ch--sp）+ `hero__cn`（胡运奇小字，sr-only 保留）；hero__good = `ai software developer` / `会业务的 AI 软件开发者`；intro h2、creed h2（英文/中文两个 .swap__reel 同步轮换 Pragmatism/Curiosity/Focus/Courage/Works ↔ 务实/好奇/专注/勇气/作品）、5 张卡片 h3、services h2（My Works: From Problems to Tools）、7 条服务行 h3、local h2（What I Know: Marketing × Code × AI）、cta h2（Got a Project? Or a Job Offer）全部 `.bi`。
- about.html：phero（Get to Know Me）、两枚 stamp（Business Admin / 6 Roles 3 Years）、教育经历（Education）、工作经历（Work Experience）、why（Why Me）+ 3 卡（Business Sense / Ship It / Fast Learner）、cta 双语。
- articles.html：phero（Turn Experience into Tools）、services h2（Five Articles, One by One）、5 篇 detail h3 英文标题 + 中文原名、process h2（Four Rules I Write By）+ 4 步（True Stories Only / Test Before Publish / Step by Step / Keep It Alive）、faqs h2（Quick Answers）+ 3 问句、cta 双语。
- skills.html：phero（Two Skills, That Know Me）、services h2（Two Skills, One by One）、2 个 detail h3（skill-maker / teacher-explainer 英文 + 中文副标）、process h2（From Review to Skill）+ 4 步（Review the Task / Extract Steps / Write the File / Reuse It）、faqs h2 + 3 问句、cta（Want My Skills? Take Them）。
- contact.html：phero（Got an Idea? Let's Talk）、process h2（What Happens Next / Three Steps）+ 3 步（You Say It / We Talk / You Get a Plan）、local h2（Based in Suzhou / Working Everywhere）。
- style.css：`.hero{--damn: min(51vw, 66svh)}`（英文 HU YUNQI 行宽 ≈72vw）；`.hero__title` flex 纵向居中；`.hero__en` 行；`.hero__title .hero__cn` 小字；`.ch--sp` 空格；`.hero__good.bi .cn` salmon；`.hero__good` 字号因子 .17；移动端 `.hero__title` min(58vw,25svh)、`.hero__over` margin-top 2vh；文末 `.bi` 块补 .card h3 .cn / .svc__row h3 .cn / .aboutcard>h2 .cn / .abouttop__stamp .cn 尺寸与移动端版本。
- main.js：swap 轮换支持多个 `.swap__reel` 同步（`const reels = $$('.swap__reel')`，按各自 children 取模）。
- 自检：6 个页面 1440 / 390 宽度下 scrollWidth = 视口宽、无 JS 错误；`.bi` 数量 index 18 / about 10 / works 21 / articles 17 / skills 14 / contact 6。截图 预览截图\bi5_*.png、bi6_idx_top.png、bi6_m_idx.png。

## 2026-12-14 首页英文首屏与中文副标字号（第二轮）

- 首页首屏（hero）除底部 blurb「营销出身的 AI 软件开发者，把真实业务问题变成能跑的工具。」外全部英文：h1 HU YUNQI（去掉中文小字行）、hero__good = ai software developer（去掉中文行）、hero__too = Oh... & AI automation workflows too!、hero__scroll = Scroll；marquee 改 Business-minded / AI Software Developer 交替（全英文）。
- intro 链接「所以... 我是谁？」→「So... who am I?」。
- 中文副标统一缩小（约两级）：.head h2 .cn 22→16px、.cta h2 .cn 28→20px、.card h3 .cn 18→14px、.svc__row h3 .cn 17→12px（上限）；均保持在英文下方单独一行（.bi grid）。
- intro 正文缩小：.lede 96→76px、.cols 19→16px。
- 静态资源加版本号（?v=20261214b）防止浏览器缓存旧 CSS。
- 验证：1440/390 六页无溢出、无 JS 错误；截图 en1_top / en1_intro / en1_creed / en1_svc / en1_local / en1_cta / en1_m_top.png。

- 移动端 patch：.hero__too 改 12px / 字距 .08em / nowrap（避免「OH... & AI AUTOMATION WORKFLOWS TOO!」在 390 宽折行）；资源版本号升至 ?v=20261214c。截图 en2_m_top.png。

## 2026-12-15 描边（线性）字改为标志标准字

- 原描边字（跑马灯 `.out`、关于页印章 `.abouttop__stamp .display`）继承 `.display` → Coign 57 Bold；该字体轮廓重叠，`-webkit-text-stroke` 描边后内部出现杂乱重线（非标准字字体）。
- 标志标准字（页头 SeeK·探索 / 页尾 See）只有 Noto Sans SC Black (900)，中英文统一；现已把描边字统一改为 Noto Sans SC 900，并加 `paint-order:stroke fill` + 用 `var(--bg)` 填充遮住内部重叠描边：
  `.out{color:var(--bg);-webkit-text-stroke:1.1px var(--fg);paint-order:stroke fill}`
  `.abouttop__stamp .display{color:var(--bg);-webkit-text-stroke:1.2px var(--pop);paint-order:stroke fill}`
- 关于页印章字号 clamp(48px,5.4vw,96px)/行高 1.08（Noto 比 Coign 宽）。
- 7 个 html 资源版本号升到 ?v=20261215b。
- 验证：f15_about / f15_works_mq / f15_m_mq.png，无 JS 报错。

## 2026-12-16 首页文案与地址更新

- 地址：自我介绍 tag「( 自我介绍 · 河南 新乡 )」→「( 自我介绍 · 江苏 苏州 )」；hero 坐标 35.3030° N / 113.9268° E → 31.2989° N / 120.5853° E（苏州）；6 个页面 footer「河南 · 新乡」→「江苏 · 苏州」。
- intro 中文副标：「从营销到开发者，一个懂业务的 AI 选手」→「从营销到代码，懂业务的开发者」。
- intro lede 文案改为：2023年，我做业务时还困扰于自动化流程。2024年我开始用DeepSeek-V2.5做软件。后来，从微信小程序到CRM系统并根据需求定制功能，我越发得心应手。（main.js 高亮词表新增 DeepSeek|CRM|小程序|微信|SOP）
- intro 两栏文案按用户口述重写（左栏：河南师范大学工商管理毕业…发现业务流程中可优化的环节——重复的数据、低效的SOP、人肉翻找的获客、混乱的流程；右栏：转型做AI开发后…独立完成0-1的全栈开发，积累了丰富的开发经验）。
- .lede 字号缩小：桌面 clamp(28px,4.2vw,76px) → clamp(24px,3.5vw,62px)；移动 clamp(44px,13.5vw,72px) → clamp(34px,10.8vw,54px)。
- 资源版本号 ?v=20261215b → ?v=20261216a。
- 验证：截图 m16_hero / m16_hello / m16_intro / m16_footer.png，无 JS 报错；.lede 实测 50.4px@1440，高亮 业务/困扰/DeepSeek/软件/程序/CRM。

## 2026-12-16（第二轮）轮换词窗口修复 + intro 正文排版收紧

- 中文轮换词（个人信条标题 .cn 里的 .swap）：CJK 字形比拉丁高，原 .swap 窗口 0.95em 会切掉字顶、露出上一个词的尾巴。现对 .cn 内 .swap 单独设置 height/line-height 1.2em；main.js 的轮换步长改为按子元素实际高度测量（getBoundingClientRect().height），不再写死 0.95em，中英文两个 reel 仍同步轮换。实测步长 19px = 1.2em，静止态整词完整、无残留。
- intro .lede 排版：字号 clamp(24px,3.5vw,62px) → clamp(22px,3.02vw,54px)（1440 下 43.5px）；字体栈改为 Noto Sans SC 优先（拉丁与中文同字体，不再出现 Coign 数字与中文混排的松散感）；line-height 1.12→1.14、letter-spacing .02em；max-width min(17em,64%)→min(20em,72%)（行更满更整）。移动端 clamp(34px,10.8vw,54px)→clamp(26px,8.8vw,40px)、line-height 1.14。
- 版本号 ?v=20261216a → ?v=20261216b。
- 验证截图：m16b_lede.png、m16e_settled_0/1.png（中文轮换静止态完整）、m16f_works/art/skl.png、m16g_m_lede.png。

## 2026-12-16（三）首页 intro 链接悬停光标

- index.html 的「So... who am I? →」链接加 data-cursor="关于我"：悬停时走 .cursor.is-label 大圆（108px 珊瑚色圆 + 文字），与作品列表的「看详情」同款效果，文字为「关于我」。截图 m16i_hover.png。

## 2026-12-16（四）去掉 3D K 模型黑色描边

- scene.js：删除 kEdges（EdgesGeometry + LineBasicMaterial，scale 1.012，原先加在 kSpin 里）及其在 setTheme（kEdges.material.color）与帧循环（kEdges.material.opacity）中的引用；kSpin 只加入 kMesh。main.js 的 import 改为 `./scene.js?v=20261216c` 以破缓存；7 个 html 资源版本号升至 ?v=20261216c。
- 验证：无 JS 报错；截图 noedge_hero.png / noedge_mid.png / noedge_foot.png / noedge_zoom.png — K 模型只剩实体表面光影，无黑色轮廓线，页尾停靠 See+K 正常。

## 2026-12-16（五）3D K 浅色半透明细描边

- 恢复 kEdges 但改浅改细：scene.js `LineSegments(EdgesGeometry(kGeo,30), LineBasicMaterial{opacity:.32, depthWrite:false})`，`kEdges.scale.setScalar(1.004)`（原 1.012），与 kMesh 同层 1 加入 kSpin；setTheme 中 `kEdges.material.color.set(c.kEdge)`。
- main.js THEMES kEdge：black `#ffe4e4`、bone `#ffe6e6`、salmon `#ffffff`。
- 版本号 20261216c → 20261216d（7 html + main.js 的 scene.js import）。
- 验证：无 JS 报错；截图 edge_zoom.png（骨白）、edge_black_zoom.png（黑）、edge_mid.png、edge_foot.png（页尾）。棱线为淡粉白细线，三主题均可见且克制。

## 2026-12-16（六）文章上传＋模块可点击＋查看网页版

- 5 篇文章详情页 article-1..5.html（来自桌面最新 docx 文本）补全样式：style.css 新增 .article/.article__body（h2/h3/h4、ul/ol、table）/ .article__meta / .article-nav 双栏上一篇下一篇；移动端单列。
- articles.html：5 条「全文见上方」→「阅读全文」并指向 article-N.html；JSON-LD url 同步 article-N.html。
- works.html：5 个作品详情各加「查看网页版 →」按钮（GitHub Pages：easy-crm / b2b-leadradar / Hooker / bilibili-hot-predictor / marketing-activity-workflow）；My Skills 加 skill-maker / teacher-explainer 详情锚点链接 +「查看 Skill 详情」按钮；My Articles 改「查看全部文章」按钮 → articles.html。
- index.html：精选作品 07 My Articles 行链接从 works.html#my-articles 改为 articles.html。
- make-subset-font.py 改为收集全部 *.html 字符（1308 字），子集 172KB。版本号统一 20261216f。
- 部署：deploy_via_api.py 推送 commit c93db927，GitHub Pages 已更新；线上验证 article-1..5 / articles / works 文案与按钮、CSS 规则全部生效，无 JS 报错。截图 live_article1.png / live_works_btn.png / art1_top.png / art1_nav.png / art2_table.png。

## 2026-12-16（七）标签文案

- index.html L171 服务区 tag 文案「( 精选作品 )」→「( 我的作品 )」。重新同步并部署 commit a95df40，线上已验证生效。

## 2026-12-16（八）标题文案微调

- index.html L172 中文副标「我的作品：把业务问题变成工具」→「我的作品：把业务问题变成软件工具」；部署 commit 7cae18f，线上已验证。

## 2026-12-16（九）去掉副标前缀

- index.html 服务区中文副标去掉「我的作品：」前缀，仅保留「把业务问题变成软件工具」；部署 commit f3009d8，线上已验证。

## 2026-12-16（十）技术栈区与联系区文案

- index.html #local：「( 技能图谱 )」→「( 我的技术栈 )」；h2 英文「Marketing × Code × AI」→「Business & Code & AI」，中文「会的东西：营销 × 代码 × AI」→「业务 & 代码 & AI」；段落改为「在营销和业务场景中发现真实问题，用代码和 AI 制造工具。」
- index.html + about.html #connect：tag「( 找我有事？ )」→「( 联系我 )」；h2 英文「Got a Project? / Or a Job Offer」→「Got a Job Offer?」，中文「有项目想法？或者一份工作机会」→「有一份工作机会」；段落改「招聘 AI 开发，欢迎聊一聊。」
- 部署 commit e7b224a，线上已验证。

## 2026-12-16（十一）联系区文案

- index.html + about.html #connect：英文「Got a Job Offer?」→「Need a Job Offer?」，中文「有一份工作机会」→「需要一份工作机会」；部署 commit 423a7fb。

## 2026-12-16（十二）联系区文案与页脚联系方式

- index/about #connect：英文去掉问号「Need a Job Offer」，中文「需要一份工作机会」→「我需要一份工作机会」。
- 全站页脚「打个招呼」栏改为：电话 155 3740 9718 在上，邮箱 364993729@qq.com 在下（去掉 GitHub）。
- 部署 commit 9daaa00，线上已验证。

## 2026-12-16（十三）hero 简介文案

- index.html L112 hero__blurb 改为「我叫胡运奇，一个业务出身的 AI 开发者，把真实的业务问题变成效能工具。」；部署 commit f2a5341，线上已验证。

## 2026-12-16（十四）技术栈末尾标签

- index.html L211 末尾 chip 改为「AI时代的快速学习能力」；部署 commit c78e7d9，线上已验证。

## 2026-12-16（十五）关于我：我的优势

- 删除 about.html #story 左栏两枚印章（Business Admin / 工商管理、6 Roles 3 Years / 6 段经历）及其 mono 说明（河南师范大学…、从校园到市场…）。
- 替换为「我的优势」区块（内容取自桌面 简历材料.docx 个人优势模块）：h2 双语 My Strengths / 我的优势；lead mono 行（辅导班校长 · 20 万+营收 ｜ 五星社团主席 ｜ 校企合作能手 · 5 万+赞助 ｜ 培训赋能专家 · 业绩增长 500% ｜ 项目攻坚先锋 · 3 天 1.5 万）；6 条优势列表（.adv，左侧竖线，salmon 标签 + 正文）。
- CSS 追加 .abouttop__adv / .adv__lead / .adv 样式；版本号 20261216g。
- 部署 commit 07741e0；截图 adv_top.png / adv_m.png（桌面 1440 + 移动 390 正常，无 JS 报错）。

## 2026-12-16（七）关于我：经历锯齿时间线 + 印象标签

- 经历模块 UI 重做：`.exp--grid` → `.exp.zig`（锯齿时间线）——桌面端两条经历左右错位（奇左偶右），中间一条弯曲 SVG 曲线（main.js drawZigs() 按点绘制三次贝塞尔），每个经历块内侧有珊瑚色圆点（.zig__dot）；移动端（≤900px）自动回退单列、隐藏线与圆点。教育经历卡的「校园经历」4 条与工作经历卡 2 条都套用。曲线在 load/resize/fonts/body ResizeObserver 时重绘。
- 我的优势 → 印象标签：h2 EN「Impression Tags」/ 中文「印象标签」；adv__lead 改为「辅导班校长 ｜ 五星社团主席 ｜ 校企合作能手 ｜ 活动策划达人 ｜ 业务赋能先锋 ｜ AI 开发达人」；列表内「校园活动策划达人」→「活动策划达人」、「AI 软件开发达人」→「AI 开发达人」；头像 caption 改为「胡运奇」。
- 版本号 20261216g → 20261216h；部署 commit 9b1e5d77；线上已更新验证（zig_live_edu.png / zig1_edu1.png / zig2_work.png / zig1_m_edu.png）。

## 2026-12-17 经历板块合并 + 半高交叠时间线

- 教育经历 / 工作经历 合并为单个大卡片 section#experience（title "Education & Experience / 教育与工作经历"），内含：教育信息、获奖与证书、校园经历（4 条）、工作经历（2 条），data-rail="Experience"。
- 锯齿时间线交叠：main.js 新增 layoutZigs()（在 measure() 中先于 drawZigs 调用），桌面端（>900px）给每个 exp-item 设置 margin-top = -(前一项高度/2)，让下一块顶部对齐上一块一半高度；.zig 桌面 gap 改 0；移动端 ≤900px 恢复单列（margin-top 清空、圆点/连线隐藏）。
- 版本 20261216h → 20261216i（13 个 html）；截图 merge2_0..3.png（桌面）、merge2_m0/m1.png（移动）。无 JS 报错，无横向溢出。

## 2026-12-17（二）恢复双标题 + 取消交叠

- about.html 经历卡内恢复两个独立标题：「Education / 教育经历」与「Work Experience / 工作经历」（第二个 h2 加 .exp2，margin-top clamp(48px,7vh,90px) 与上方内容拉开距离）。
- 取消半高交叠：main.js 删除 layoutZigs() 及 measure() 中调用；.zig gap 恢复为 clamp(24px,3vw,44px)；实测相邻卡片间距 43px、无重叠（块 top = 前块 bottom + gap）。
- 版本 20261216i → 20261216j（12 个 html）。
- 验证：无 JS 报错；截图 fixj_0..3.png。

## 2026-12-17（三）关于我副标微调

- about.html .phero__sub 改为「胡运奇，懂业务的 AI 开发者，已有 3 年工作经验。」（原「胡运奇，懂业务的 AI 软件开发者。已交付 5 个真实运行的工具。」）。

## 2026-12-17（四）经历时间线：双栏交错 + 跨组连线 + 压缩留白

- about.html：`.aboutcard` 顶部放一条 `<svg class="zig__line">`（跨教育/工作两组共用）；每个 `.exp.zig` 内拆为 `.zig__col--l` / `.zig__col--r` 两列（原顺序 1,3 / 2,4，`--o` 记录组内序号）；移除原有每组独立 svg。
- style.css 末尾新块：`.zig{flex-direction:row;gap:var(--zg);align-items:flex-start}`；`.zig__col` 纵向 flex，`gap:clamp(14px,1.6vw,24px)`（原 43px→23px）；圆点按列定位（左列 right / 右列 left）；`.aboutcard>.zig__line` 绝对覆盖整卡；≤900px 单列 + `display:contents` + `order:var(--o)`。
- main.js：`layoutZigs()` 桌面（>900）给右列设 `paddingTop = 左列首块高度 / 2`；`drawZigs()` 遍历 `.aboutcard > .zig__line`，按 `--o` 排序全部 6 个 `.zig__dot` 中心画一条连续贝塞尔曲线（viewBox 用 `lr.width/lr.height`）。
- 版本号 j→k（12 html）。验证：1440 实测左列首块 top 1446 h 427 → 右列首块 top 1660（半高 214px）；相邻块间距 23px；6 个点连线单调递增无折返；移动端顺序 1,2,3,4,1,2 正确、无线条；截图 st2_a/st2_b/st2_m/st3_cross/st3_mid.png。

## 2026-12-17（五）曲线拆回两组各自独立

- 按用户要求去掉教育→工作之间的跨组连线：about.html 删除 .aboutcard 顶部共用 svg，改为每个 `.exp.zig` 内自带 `<svg class="zig__line">`；style.css `.aboutcard > .zig__line` → `.zig{position:relative}` + `.zig > .zig__line`；main.js drawZigs() 改为每个 .zig 各自按 --o 排序画线（两段曲线）。
- 版本 20261216k → 20261216l；验证：两个 zig 各 1 条 path（viewBox 1230.7×1070.2 / 1230.7×542.4），无 JS 报错；截图 sp1_b/sp1_c.png。双栏交错与 23px 间距保持不变。

## 2026-12-17（六）好想来经历更新 + 简历同步

- about.html：好想来经历标题改为「好想来 · 南京万辰集团 营销储备组长+流程优化专员」，新增一条 b 流程优化：为新部门标准 SOP 流程进行诊断，在直接的业务作业中发现存在的卡点以及低效环节，改进自动化工作流，定制业务部门作业软件工具。
- build_resume.py：role 改「营销储备组长 + 流程优化专员」，新增同名 bullet；第二页间距参数 p2_bullet_pad 1.6→0.4、p2_entry_pad 5→2、p2_sec_pad 8→3 以保持 2 页。
- 重新生成 output/胡运奇_AI开发工程师_FDE_简历.docx + 用 office_convert 转 PDF（2 页），复制到 site/assets/胡运奇-简历.pdf 与 .docx。截图 hx1_item.png。

## 2026-12-17（七）「我的优势」区改版

- about.html #why：data-rail「My Strengths」；tag（ 我的优势 ）；h2 改 My Strengths / 我的优势（accent：Strengths / 优势）；删除 .cols 两段自述。
- 三卡文案：A 懂业务→「从校园市场到渠道管理，在多个业务场景中泡过，具有实战的商务感，理解业务的真实需求。」；B 能交付→「从小程序开发到CRM系统设计，从获客功能定制到工作流优化，独立完成0-1开发，积累丰富的AI开发经验。」；C 学得快→「3 年的工作经历，从营销到开发，我坚信终身学习的信念，坚持锻炼和阅读习惯，AI 时代里学习能力就是生产力。」
- 截图：预览截图/wh1_why.png。

## 2026-12-17（八）六项调整（m08192）

- about.html：#phero 删中文副标题「多了解一点」，只留 Get to Know Me。
- works.html：删 phero（FIVE PROJECTS / TWO SERIES）与 pitch（先说结论）；main 加 works-main + id="top"（锚点移到 main）；新增 .works-main{padding-top:clamp(120px,15vh,156px)}；services 标题改 Five Works / 五个作品；删除 my-skills、my-articles 两篇 detail；meta/og/twitter 与 JSON-LD 同步改为 5 项；process 段 tag 改 ( 开发逻辑 )、en 改 From Idea to Running、cn 改 从想法到落地、data-rail 改 开发逻辑。
- marquee（works.html、contact.html）：ai → 「AI 软件开发者」纯文本；删 .ai 内联块后两段行盒同为 123.11px，canvas 墨迹 ascent/descent 一致（112/13），对齐修复。
- main.js：closeMenu 提到 if (burger && menu) 之外（修锚点点击 ReferenceError，回到顶部/rail 可用）。
- 所有 html 资源版本号 20261216l → 20261217a；截图 预览截图/chk_*.png；部署待执行。

## 2026-12-17（九）五个作品描述更新（m08452）

- works.html：5 个 detail 的 detail__line 与正文段落全部替换为新文案；JSON-LD 5 项 description 同步更新。
- index.html：作品行简短描述同步为新版一句话（Easy CRM / B2B / Hooker / B站预测 / 营销工作流）。
- 校验：JSON-LD 合法；旧文案（双击即用 / 一条龙 / 按分区差异化 / 表格自动流转）在 works/index 中均已清零；截图 预览截图/desc_1217b.png；无 JS 报错。

## 2026-12-17（十）开发逻辑四步改版 + FAQ 默认展开（m08489）

- works.html process 四步：01 Find the Real Problem / 找到真实问题（需求调研+业务观察+需求收集+功能结构+项目计划书）；02 Minimum Loop / 最小闭环（基本框架+最小版本+真实场景检测+收集反馈）；03 Optimize & Test / 功能优化与测试（丰富功能+版本管理+AI 模拟测试+反馈优化）；04 Save & Reuse / 沉淀复用（版本管理+开发更新日志+检查代码库+GitHub 归档）。
- FAQ：works.html 5 / articles.html 3 / skills.html 3 个 <details> 全部加 open 默认展开。
- 截图 steps_1217c.png / steps_1217c_m.png / faq_open_works.png；无 JS 报错。

## 2026-12-17（十一）作品页 CTA 文案（m08520）

- works.html #connect：en 改 Need a <span class="accent">Job Offer</span>、cn 改「我需要一份工作机会」；说明文字改「交付只是开始，优化和负责没有终点。」；截图 预览截图/cta_works_1217d.png。

## 2026-12-18（九）skills 页九项修改（m08570）

- phero：cn 标题改「把复盘变为资产沉淀」；sub 改「把复盘沉淀成资产，所有开发代码归档可回溯、可优化。」（英文大标题保持 Two Skills, That Know Me）。
- marquee：中文 span 6 处「好方法，沉淀成」→「技能变资产」；style.css 追加 `.marquee__track{align-items:baseline}` + `.marquee__track svg{align-self:center}`，修复中英墨迹垂直错位（全站各页跑马灯生效；实测 skills/works/contact/articles 墨迹中心对齐到 1–2px）。
- pitch：删 lede；cols 两段 → 只保留一段「每一次的开发过程中，坚持复盘 skill 和归档代码库，保证skill转化为下一次的开发资产，确保后期代码库干净整洁且易优化.」
- services：删 header.head（原 Two Skills, One by One / 两个 Skill · 逐个看）。
- skill-maker：detail__line →「每次复盘沉淀成可复用的skill」。
- teacher-explainer：cn →「开发后理清结构可检查」；line →「开发结束，顺手总结开发结构」；正文 →「每次开发后自动附一段结构讲解:把开发过程总结一遍，拆步骤，生成讲解文档.做项目，理清开发结构」。
- meta/og/twitter/JSON-LD 描述同步；全部 html 版本号 20261217a → 20261218a。
- 截图 预览截图/sk1_phero.png、sk1_marquee.png、sk1_pitch.png、sk1_details1.png、sk1_teacher.png。

## 2026-12-18（五）skills 页第二轮 6 项修改

- 删除 process 整段（From Review to Skill / 四步走）与 FAQ 第 1 条（What Is a Skill?）；FAQ 第 2 条中文标题改「为什么坚持沉淀 Skill？」、描述改为「在开发过程中把复盘写成 skill，同样的话只讲一遍,方便看到开发逻辑和结构，给控制AI开发逻辑和后期代码库的优化打好基础。」；FAQ 第 3 条描述改为「Skill是在开发任务里运行、优化并总结下来的，是需要跟着开发一起不断更新的。」
- CTA：tag 改「( 看完 Skill )」，英文大标题改 Need a Job Offer，中文改「我需要一份工作机会」，描述改「经验和Skill在AI时代都变成可沉淀的资产」。
- teacher-explainer 正文末尾加句号。全站资源版本号 20261218a → 20261218b。

## 2026-12-18（五）文章页与 skills 页第二轮删改

- articles.html：phero 中文改「在学习和开发中总结经验和文章」；pitch lede 改为「在开发和学习的过程中，我深刻认识到好记性不如烂笔头。通过把作业过程中的经验和学习中的知识总结成文章，我希望保持大脑思考，也能给其他开发者帮助。」；删除 pitch 的 .cols 两段；删除 services 的 header.head（全部文章 / Five Articles, One by One）。
- skills.html：删除整个 pitch 段（每段开头「每一次的开发过程中，坚持复盘 skill…」那段）；右侧章节圆点自动少一项。
- 全站资源版本号 20261218b → 20261218c。

## 2026-12-18（五）文章页第三轮 10 项修改

- articles.html：phero 副标题改「开发和学习的过程中，好记性不如烂笔头，把经验和知识总结成文章。」；删除 pitch 整段；删除 process 整段（写作原则四步）；FAQ1 回答改「不定时写文章，有新项目、新经验和新感悟就写，我会先在项目里验证，再整理成文。」；CTA 改为 Need a Job Offer / 我需要一份工作机会，描述改「书写来是逼自己思考讲清的过程」。
- 文章标题（列表 + 详情页 title/h1/JSON-LD/上下篇导航 全站同步）：① 工作流设计：成本从2h砍到20min；③ 如何指挥AI开发程序经验分享；④ 用了三年 AI，我总结的 7 个方法；⑤ 高手如何用 AI：对于土豆姐访谈的思考。
- 文章 01：detail__line 改「工作流优化，自动化流转，接口飞书文档」，两段正文重写（原 SOP 8 张流转表 + 自动化 + 飞书文档）；文章 03：两段描述重写、chips 零代码→AI开发；文章 04：detail__line 改「用对七个方法，让 AI 开发事半功倍」。
- 全站版本号 20261218c → 20261218d。

## 2026-12-18（五）文章 03 简介删「零基础」

- articles.html：#article-3 的 detail__line 由「「智汇集」复盘：零基础从需求到上线的全过程。」改为「「智汇集」复盘：从需求到上线的全过程。」；版本 20261218e。

## 2026-12-18（五）清除 article-3 全部「零基础」+ CTA 文案

- article-3.html：meta/og/twitter/JSON-LD 描述去掉「零基础」；phero__sub 改为「「智汇集」社区水机小程序复盘：如何靠「指挥 AI」从需求走到上线，附 DSH Harness 实操方法。」；正文两处「零基础」改为自然表述（「对当时的我来说…」「而且这几件事，确实很难靠自己糊弄过去」）。
- articles.html CTA 描述改为「书写是思考讲清的过程」；版本 20261218f。

## 2026-12-18（五）新增文章《如何克服 AI 幻觉》与 Skill「AI 幻觉克制」

- 新增 article-6.html：文章《如何克服 AI 幻觉》（英文标题 Taming AI Hallucination），第一人称实战风格，五节：接话机制 / 高发场景 / 五条做法 / 写成 Skill / 幻觉拦不住但能被接住。上一篇指向 article-5。
- articles.html：新增 id="article-6" 卡片（06），meta/og/twitter 改为 6 篇，JSON-LD blogPost 增加第 6 条；index.html My Articles 文案改 6 篇。
- skills.html：新增 id="ai-hallucination-guard" 卡片（03，AI 幻觉克制），标题 Two Skills → Three Skills，meta/JSON-LD 增加第 3 项，仓库链接 https://github.com/hudashuai36493729/ai-hallucination-guard。
- 文章页标签 0N / 05 全部改 0N / 06，article-5 补 NEXT → article-6。
- 全站资源版本号 20261218f → 20261218g；字体子集按新页面字符重跑（1328 unique chars，175512 bytes）。
- GitHub 新仓库 hudashuai36493729/ai-hallucination-guard（公开）：README.md + ai-hallucination-guard/SKILL.md（name: ai-hallucination-guard，六条硬约束 H1–H6 + 五步流程 + 输出模板 + 中英文提示词 + 高发场景表 + 正反例）。

## 2026-12-18 手机端适配（390 为主，360–430 兼容）

- 全站 13 页在 360/390/430 宽下审计：无页面级横向滚动（scrollWidth == innerWidth），无 JS 报错；截图存 .notes/mobile_full / mobile_crops。
- 修复：contact 表单「发送」按钮窄屏被挤成竖排（.btn 加 white-space:nowrap；≤760px .form__foot 换行排版）；导航链接点按高度 22→30px（.nav__links a padding:10px 6px）；详情链接 / 查看网页版 点按区加大；.phero 移动端 padding-top 130px 防两行导航遮挡；components.html 顶部栏 / 页脚链接点按区加大 + 移动端小标题字号收敛。
- 保留模板设计：首页个人信条 5 卡在 ≤1100px 为横向滑动（scroll-snap）。
- 版本号 20261218g → 20261218h。

## 2026-12-18（十四）新增文章《多Agent协同与工具接入》

- article-7.html《AI长期开发中如何避免混乱累积》与 article-8.html《多Agent协同与工具接入》并存（第 7、8 篇）；article-7 NEXT 指向 article-8，article-8 为末篇。
- articles.html 新增第 8 张卡片（08），meta/og/twitter 改为 8 篇，JSON-LD 增加第 8 条；index.html My Articles 文案改 8 篇；全站文章标签 /08；版本 20261218j；字体子集重跑。

## 2026-12-18（二）文章 08 文案修订

- articles.html 卡片：detail__line 改为「多Agent协同中的工具、规则和角色作用」；首段改为「又长又杂的活丢给一个对话时，聊到后半程AI把前面定好的细节忘了。我学着把活拆给几个子 Agent：一个翻文档，一个改代码，一个写总结，各自跑完回来汇报。」；第二段去掉开头「用下来才明白，」。
- article-8.html 页头 phero__sub 同步为「多Agent协同中的工具、规则和角色作用」。

## 2026-12-18（十五）新增 Skill：项目约束skill

- 新增公开仓库 project-constraint-skill（展示名「项目约束skill」）：在项目开工前为 AI 建立约束规则、创建可验证的成功条件；含完整流程、模板与中英文提示词。
- skills.html 新增第 4 张卡片（04 / `#project-constraint-skill`），链接到新仓库；标题 Three Skills → Four Skills；meta/og/twitter/JSON-LD 同步 4 个 Skill；全站资源版本号 20261218j → 20261218k。
- 字体子集按新页面字符重跑（1355 unique chars，179256 bytes）。

## 2026-12-18（十六）新增 Skill：需求追问 skill

- 新增公开仓库 requirements-grill-skill（展示名「需求追问 skill」）：开工前逐个追问真正影响方案的决策，收敛成《需求确认卡》，只有用户明确确认才开始动手；含硬约束 G1–G8、8 步流程、跳过/中止分支。
- skills.html 新增第 5 张卡片（05 / `#requirements-grill-skill`，链接到新仓库）；标题 Four Skills → Five Skills；meta/og/twitter/JSON-LD 同步 5 个 Skill；全站资源版本号 20261218k → 20261218l。
- 字体子集按新页面字符重跑（1359 unique chars，179872 bytes）。
- 本地验证：1440/1024/390/360/430 五视口均 5 卡、无横向溢出、第 5 张无文字裁切、0 页面/控制台/HTTP 错误；字体覆盖无缺字（12 个源字体本身没有的符号依赖 fallback，属历史既有）。

## 2026-12-18（十七）skills 英文标题改为 Review & Asset & Skill

- skills.html 的 phero 英文大标题由「Five Skills, That Know Me」改为「Review & Asset & Skill」（复盘→Review、资产→Asset，skill 保留；显示时 CSS 自动大写）。中文副标「把复盘变为资产沉淀」不变。
- 全站资源版本号 20261218l → 20261218m（15 个 HTML、30 处）；字体子集重跑（1359 unique chars，179872 bytes）。
- 本地验证：1440/1920/2560/1024/768/430/390/360 八视口标题均为单行、英文标题不折行不溢出、5 张卡片正常、0 页面/控制台/HTTP 错误；截图 预览截图/title_desk_top.png、title_mob_top.png 等。

## 2026-12-18（十八）skills 英文标题改为 Review & Skill

- skills.html 的 phero 英文大标题由「Review & Asset & Skill」改为「Review & Skill」（复盘→Review、skill 保留，去掉 Asset；显示时 CSS 自动大写）。中文副标「把复盘变为资产沉淀」不变。
- 全站资源版本号 20261218m → 20261218n（15 个 HTML、30 处）；字体子集重跑（1359 unique chars，179872 bytes）。
- 本地验证：1440/1920/2560/1024/768/430/390/360 八视口标题均为单行、英文标题不折行不溢出、5 张卡片正常、0 页面/控制台/HTTP 错误；截图 预览截图/title_n_desk_top.png、title_n_mob_top.png 等。

## 2026-12-20 作品页三合一 + 条目左 1/3 布局 + 导航调整

- works.html 在原 6 个作品之后依次新增两个区块：`section#skills`（data-rail="Skill"，head「我的 Skill / Five Skills / 五个 Skill」，5 条 skill detail，原 id 不变）与 `section#articles`（data-rail="文章"，head「我的文章 / Eight Articles / 八篇文章」，8 条 article detail，原 id 不变），共 19 条 `article.detail`；meta/og/twitter 描述同步补充 Skill/文章。
- 详情条目布局：style.css 末尾追加覆盖块，`.detail` 改为 `minmax(0,1fr) minmax(0,2fr)`，编号 + 标题 + `.detail__copy` 全部放左列（1/3 宽，描述在标题下方），右侧 2/3 留空给后续演示视频/图集；标题字号在左栏下改为 `clamp(36px,4.1vw,78px)`（skill 标题 `clamp(30px,3.2vw,56px)`）；≤1100px 单列全宽堆叠；`#skills,#articles` 补 `scroll-margin-top`。
- 全站 14 个主导航页面（index/about/works/contact/skills/articles/article-1..8）：`.nav__links` 只剩「首页 / 关于我 / 我的作品」（保留各页 aria-current）；删除 nav__links 内的 `a.nav__resume`，在 `.nav__right` 的 theme 与「联系我」之间新增 `a.nav__resume`（简历下载）；`.nav__right .nav__resume` 补独立样式（≤760px 字号 10px）。
- 入口同步：index.html 两个 svc 入口 07 My Skills → `works.html#skills`、08 My Articles → `works.html#articles`；全站 footer「四处看看」的 Skill/文章 → `works.html#skills` / `works.html#articles`；article-1..8 的「← 返回全部文章」→ `works.html#articles`。旧 skills.html / articles.html 保留可访问（不进导航）。
- 全站资源版本号 20261218n → 20261220a。
- 本地验证（预览截图/wm_*.png）：1440 下左列宽 414px、右 2/3 空；390/360 无横向溢出、0 报错；锚点点击/rail 圆点/旧文章页返回/旧 skills·articles 页均可正常切换（rail 标签：作品 / Skill / 文章 / 开发逻辑 / FAQ / Connect）。备份：backups/works-merge-20261220。已部署至 GitHub Pages（2026-12-20）。

## 2026-12-20（二）英雄页：「我的经历」首屏 + 「我的作品」首屏

- 全站更名：14 个主导航页正文/导航/页脚/tag/title 的「关于我」→「我的经历」（.notes/rename_about_to_exp.py）；文件名仍为 about.html，链接不变。
- about.html 首屏重构为英雄页（`section.phero.phero--about#top`，原 phero--sm + abouttop 合并）：标题（Get to Know Me + 副标）+ 印象标签 6 条 + 头像全部收进首屏（100svh）；3D K 的 data-pose 调为 `0.72,0.24,1.1,0.2,0.6,-0.12`，避免压住头像与图注。教育/工作经历、我的优势、CTA 不变。
- works.html 新增首屏英雄页（`section.phero.phero--works#top`，main 不再带 id）：左侧标题（tag `( 02 — 我的作品 )`、h1 All My Works、副标）+ 目录 `nav.toc`（三列：我的作品 06 / 我的 Skill 05 / 我的文章 08，共 19 个锚点链接到 #services / #skills / #articles 及各条目 id）；原跑马灯 `.marquee` 移入英雄页底部，`min-height:100svh` + flex 布局使跑马灯底边正好贴首屏底边（1440×900 / 1866×841 实测 mqBottom = innerHeight）。≤900px 目录两列（文章列跨两列），≤760px 单列并缩字号/标题。
- CSS 末尾追加「2026-12-20 英雄页」块：`.phero--about` / `.abouthero*`、`.works-main{padding-top:0}`、`.phero--works*`、`.whero*`、`.toc*` 及 900 / 760 断点；`.phero--about+section{padding-top:0}`、`.phero--works+section{padding-top:clamp(70px,12vh,160px)}`。
- js/main.js `goTo()` 修复：读取目标元素 `scrollMarginTop` 并作为 Lenis `offset` 传入（无 Lenis 时手动扣减），锚点跳转不再被固定导航遮挡（works 目录、组件页目录、页脚回顶部都生效）。版本号 20261220a → 20261220b（15 页 32 处）。
- 本地验证（预览截图/ae3_*.png、we2_d*.png、we2_anchor_*.png）：1866/1440/1024/390/360 五视口 0 报错、无横向溢出；about 首屏各块底边 < innerHeight（1866: adv 697 / portrait 710 / innerH 841）；works 目录与锚点跳转落点正确（top≈56–90px）。README 增量更新。已部署至 GitHub Pages（2026-12-20）。

## 2026-12-20（三）GitHub 迭代式部署

- 把 12-20 的本地改动整理为 4 个语义化提交并推送 origin/main：
  1. `feat(works)` 作品页三合一 + 条目左 1/3 布局 + 导航精简（6f4d2a1）
  2. `feat(about)` 我的经历首屏英雄页 + 全站更名（2f20eb8）
  3. `feat(works)` 我的作品首屏英雄页 + 锚点跳转修复（99f1c50）
  4. `docs` README 英雄页记录 + 资源版本号 20261220b（7715b48）
- GitHub Pages 构建成功（commits 已上线）；线上抽检：works.html 含 19 条详情 / #skills / #articles / 英雄页目录；about.html 标题「我的经历 · 胡运奇」含 abouthero；index.html 入口指向 works.html#skills / #articles；全站资源版本号 20261220b。

## 2026-12-21 英雄页二次调整：我的经历 / 我的作品

- 我的经历（about.html）：英雄页改为严格 100svh 一屏（`.phero--about{height:100svh;min-height:560px;overflow:hidden}`），内容垂直居中；修复头像被拉伸的 bug（`.abouthero .abouttop__portrait img{height:auto}`——此前 HTML 的 height="380" 让头像在宽度缩小时高度恒为 380）；各块加 vh 感知上限（h1 15vh、头像 `min(clamp(170px,18vw,300px),30vh)`、h2 5.6vh、间距 vh clamp），头像下的名字「胡运奇」完整显示在首屏内；≤900 单列、隐藏 `.adv__lead`；新增矮屏手机（≤760 且 ≤720 高）压缩模式（头像 130、h1 32px、列表 11px），375×667 / 360×640 也能一屏。
- 我的经历新增跑马灯：hero 与 `section.aboutsec#experience` 之间插入 `.marquee`（跑马灯顶部 = 英雄页底部 = innerHeight，首屏看不到，下滚才露出）；周期「终身学习 + svg#mark + 越努力越幸运(out) + svg#mark」×6（12 span + 12 svg，与首页同样的两半循环）；间距 `.phero--about + .marquee + .aboutsec{margin-top:clamp(28px,5vh,60px)}`。
- 我的作品（works.html）：跑马灯从英雄页内移出，放到 hero 之后、`#services` 之前（`.phero--works{height:100svh}` 严格一屏，跑马灯顶部 = innerHeight）；英雄页内容（标题 + 目录）垂直居中。目录重做：作品列保留 6 条并加中文名（Easy CRM 客户关系管理系统 / B2B Lead Radar B2B 获客雷达 / Hooker 自动获客工具 / Bilibili View Predictor B站播放量预测 / Marketing Workflow 营销工作流优化 / Live Danmu AI 直播弹幕智能采集回复系统）；Skill / 文章两列不再列明细，各做一个大入口卡片（Five Skills / 把复盘沉淀成可复用的方法 / 点击查看 → → #skills；Eight Articles / 八篇实战文章，来自亲手做过的项目 / 点击查看 → → #articles）；所有目录链接（列头、作品行、大卡片）加 `data-cursor="点击查看"`（悬停显示「点击查看」光标标签），hover 时作品行位移 + ↗ 出现、卡片标题变强调色 + 箭头右移。≤900 / ≤760 目录两列（作品列跨两列）。
- 全站资源版本号 20261220b → 20261220c（15 页 32 处）。
- 本地验证（`.notes/measure_heros.py`、`.notes/measure_heros_short.py`、`.notes/shot_heroes2.py`、`.notes/shot_h2_checks.py`、`.notes/verify_all_20261220.py`）：1920×1080 / 1866×841 / 1792×1024 / 2560×1440 / 1536×864 / 1440×900 / 1366×768 / 1366×690 / 1280×720 / 1280×600 / 1024×768 / 430×932 / 390×844 / 375×667 / 360×640 / 360×800 全部：hero 高 = innerHeight、marquee 顶 = innerHeight、内容底边 < hero 底边、无横向溢出、0 报错；目录锚点点击落点 top≈90px；15 页桌面/手机导航均为 首页/我的经历/我的作品 + 简历下载在联系我左侧。截图 预览截图/h2_*.png、h3_*.png、h4_*.png。已部署至 GitHub Pages（2026-12-21）。

## 2026-12-21（二）作品页重做：新英雄页 + 目录区 + 图册 + 去掉模块小标题

- 删除模块前的小标题（`0N — 我的XX` 及同族）：about `( 01 — 我的经历 )`、works 旧英雄页 `( 02 — 我的作品 )`、skills `( 03 — 我的 Skill )`、articles `( 04 — 我的文章 )`、contact `( 05 — 联系我 )`、8 个 article 详情页 `( 文章 · 0N / 08 )`、works 区块头 `( 全部作品 ) / ( 我的 Skill ) / ( 我的文章 )`、index `( 我的作品 )`；说明性标签（`( 我的优势 )`、`( 开发逻辑 )`、`( 常被问到 )`、`( 看完作品 )`、`( 联系我 )` 等）保留。
- 我的作品英雄页重做（`.phero--works` + `.wh*`）：两行巨幅 display「SELECTED」+ 描边字「WORKS」（`-webkit-text-stroke`）+ 红色 `#mark` + 等宽红条「FROM BUSINESS PROBLEMS TO AI TOOLS」+ 说明文字 + SCROLL + 统计「06 WORKS / 05 SKILLS / 08 ARTICLES」；`height:100svh` 严格一屏、内容垂直居中；旧目录移出首屏，放到跑马灯之下成为独立 `.windex` 区块（「THE INDEX / 目录」：作品 6 行列表——序号 + 英文名 + 中文名 + hover 出现 ↗；Skill / 文章两张入口大卡 Five Skills / Eight Articles，均 `data-cursor="点击查看"`，锚点跳转 #services / #skills / #articles / 各作品 id）。
- 每个作品条目右 2/3 增加「界面图册」：`.dgal` 按钮（16:10 封面 + 右上角标「N 张」+ 6 张缩略图 + 「界面图册 / 点击查看 →」，`data-gallery` 绑定）；`js/gallery.js` 生成唯一 `.glb` 灯箱（标题 +「界面图册 · N 张」、大图、←/→ 圆形箭头、图注、计数 0N / 0N、缩略图条、Esc / ← / → 键、Tab 焦点陷阱、背景点击关闭、滚动锁定、预加载下一张）；`js/gallery.js?v=20261221d` 在 works.html 引入。
- 图册素材全部取自各作品线上站点截图（`.notes/work_gallery_raw` 抓取 → `.notes/build_gallery_assets.py` 转成 1440×900 q82 jpg 存 `site/assets/gallery/<id>/`）：easy-crm 6 张、b2b-leadradar 7 张、hooker 4 张、bilibili-predictor 3 张、marketing-workflow 5 张、live-danmu-ai 6 张，共 26 张、约 2.6MB；≤1100px 图册落到条目内容下方全宽。
- 版本号 20261220c → 20261221d（15 页 32 处，另有 gallery.js 自身的 `?v=20261221d`）。
- 本地验证（`.notes/shot_works_redo.py` + `.notes/debug_anchor4.py`）：1440×900 / 1866×841 / 1024×768 / 390×844 / 375×667 下 hero 高 = innerHeight、marquee 顶 = innerHeight、无横向溢出、0 pageerror；图册灯箱打开（01 / 06）→ 下一张（02 / 06）→ Esc 关闭、标题 / 图注 / 计数正确；锚点点击（用户在目录可见时点击）#hooker / #skills 落点 top≈90px。截图 预览截图/wr_*.png。
- 已部署至 GitHub Pages（2026-12-21）：`b56f68a feat(works): 作品页重做——新英雄页 + 目录区 + 界面图册 + 去模块小标题`、`7b57333 docs: README 作品页重做记录`；线上抽检 works.html / css/style.css / js/gallery.js / about.html / index.html 与图册图片均 200 且包含新改内容，版本号 20261221d。

## 2026-12-21（三）作品页 v2：英雄页再设计 / Skill 卡片 / 文章横栏 / 相册包

- 我的作品英雄页重做（`section.wh#top`，替换上一版 `.phero--works`）：两行巨幅字「SELECTED」实心 + 「WORKS」描边（复用跑马灯 `.out` 的描边规则：Noto Sans SC 900、背景色填充 + 背景色描边 1.1px，用户提供参考为「像滚动字条一样」）+ 跑马灯同款红色 `#mark` 箭头 + strip「FROM BUSINESS PROBLEMS TO AI TOOLS」（letter-spacing .2em → .1em，≤760 .07em，字母不再散）+ 新 lede「6个作品、5个skill、8篇文章均来源于真实业务问题或学习经验分享。」+ SCROLL + 统计 06 WORKS / 05 SKILLS / 08 ARTICLES；`height:100svh` 严格一屏。
- 目录移出英雄页：原 3 列目录改为跑马灯下方独立 `.windex#index`（data-rail="目录"）；head 改为「THE INDEX / 目录」；三列（1.6fr / .8fr / .9fr）：作品 6 行列表（序号 + 英文名 + 中文名）+ Skill / 文章两张入口卡；卡片大标题改为 My Skills / My Articles（中文「我的 Skill」「我的文章」）；各区块 head 改为 My Works / 我的作品、My Skills / 我的 Skill、My Articles / 我的文章。
- 我的 Skill 改为卡片网格 `.skills-grid`（5 张 `.scard`，第 3 张 `.scard--accent` 珊瑚色底；结构：顶部「01 / META SKILL + SKILL」、中文大标题、仓库名、引导句、1–2 段正文、底部 chips + 「GitHub 仓库 →」链接；≤1180 三列、≤760 两列、≤520 一列）。
- 我的文章改为横栏列表 `.alist`（8 行 `a.arow` 整行可点进 article-N.html）：左侧英文名 + 中文副题，右侧简短描述（取原 detail__line），下边线分隔，hover 行内强调；≤760 单列堆叠（英文 22px / 中文 12px / 描述 12.5px）。
- 作品条目右栏图册改为「相册包」`.dgal__pack`：`js/gallery.js` 用 3 张截图叠放注入（front / mid / back 错位旋转，hover 微微展开）+ 右上角「N 张」角标，整块仍是 button 点击打开 `.glb` 灯箱；`.detail > .dgal` 改为居中、gap 16、`dgal__row` 宽 580px；≤1100px 图册落到条目内容下方全宽。
- 版本号 20261221d → 20261221e（15 页 33 处，components 代码块示例同步）。
- 本地验证（`.notes/shot_works_v2.py`）：1440×900 / 1866×841 / 1024×768 / 390×844 / 375×667 无横向溢出、0 pageerror、hero 高 = innerHeight；灯箱开/关正常；截图 预览截图/wv2_*.png。
- 已部署至 GitHub Pages（2026-12-21）：`147dc96 feat(works): 作品页 v2——英雄页再设计 + Skill 卡片 + 文章横栏 + 相册包`、`24ca68c docs: README 作品页 v2 记录`；线上抽检 works.html / css/style.css / js/gallery.js 均包含新内容和版本号 20261221e。

## 2026-12-21（四）作品页 v3：目录链接块 / 展示图册叠放 / 按钮统一 / Skill 卡片齐平

- 全部「界面图册」改为「展示图册」：works.html 12 处（aria-label、`dgal__t` 文案）+ `js/gallery.js` 3 处（注释、aria-label、灯箱副标「XX系统 · 展示图册 · N 张」）。
- 相册包改成「展示图从左下到右上层层叠在一起」：`.dgal__pk` 三张等大 16:10（宽 70%、高自适应）——back（左下，top 30%、left 0、opacity .86）、mid（居中，left 15%、top 15%、opacity .94）、front（右上，right 0、top 0）；取消旋转，hover 时三张轻微位移展开；角标移到 right/top 10px。图册顶部改与条目「内容」对齐：`.detail > .dgal{grid-row:3}`（仅 ≥1101px）+ `.detail > .detail__copy{align-self:start}` + `.dgal__pack{margin-top:0}`。
- 目录区 Skill / 文章两张不透明卡片重做为无底链接块：`.wi-link`（top/bottom 线框、数字 + 小标签 / 大标题 / 描述 / 底部带下划线「点击查看 →」），与左侧作品列表同一语言；`.windex__grid` 在 ≤1100px 即切 2 列（作品列跨两列）。
- 作品条目按钮统一为下划线箭头链接：`.detail__actions`（flex 两端对齐）左侧「GitHub 仓库 →」、右侧「网页展示版 →」（原 btn--ghost 样式按钮「查看网页版」删除）。
- Skill 5 张卡片统一颜色：去掉 `.scard--accent`（AI 幻觉克制卡不再珊瑚色，全部同款半透明卡）；5 张卡片正文各精简为 1 段，5 卡等高（1440 下 469px，v2 时 602px）。
- CTA 文案「交付只是开始，优化和责任没有终点。」→「交付只是开始，责任没有终点。」。
- 版本号 20261221e → 20261221f（15 页 33 处）。
- 本地验证（`.notes/shot_works_v3.py`）：1440×900 / 1866×841 / 1024×768 / 390×844 / 375×667 无横向溢出、0 pageerror；图册顶（y=2289）与内容 top 对齐；三张展示图位置 front(x832,y2289) / mid(745,2343) / back(658,2397) 呈左下→右上；5 张 Skill 卡片同为 469px 且背景色一致；灯箱副标「客户关系管理系统 · 展示图册 · 6 张」，Esc 关闭正常；`verify_all` 15 页全 OK。截图 预览截图/wv3_*.png、wv4_d1024_index.png。
- 已部署至 GitHub Pages（2026-12-21）：`69a634a feat(works): 作品页 v3——展示图册叠放 + 目录链接块 + 按钮统一 + Skill 卡片齐平`、`f288962 docs: README 作品页 v3 记录`；线上抽检 works.html / css/style.css / js/gallery.js 均包含新内容与版本号 20261221f。
- 展示图册叠放方向修正（用户反馈）：第一张改为左下角、最前（front left:0; bottom:0; z-index:3），第二、三张依次向右上、往后排（mid left:15%/top:15%/z2，back left:30%/top:0/z1）；hover 时 front 向左下轻移、back 向右上轻移；版本号 20261221f → 20261221g（15 页 33 处）。实测 1440：front(658,441) / mid(745,387) / back(832,333)，390：front(28,625) / mid(78,594) / back(128,563)，无横向溢出、图片顺序与 z-index 正确；截图 预览截图/pk_*.png。
- 已部署至 GitHub Pages（2026-12-21）：`3489d3f fix(works): 展示图册叠放方向——第一张左下最前，二、三张向右上后排`、`4cf06af docs: README 图册叠放方向修正记录`；线上 css/style.css 含新叠放规则、works.html 版本号 20261221g。

## 2026-12-21（五）展示图册 v4：相册拍立得叠放

- 用户对「三张截图叠放」仍不满意，重做作品条目右侧「展示图册」为相册拍立得风格（突破原约束自由设计）：
  - `js/gallery.js` 生成三张 `.dgal__print`（白色相纸边框 `#fbfaf7` + 底部留白放图注 + 圆角 5px + 纸感阴影），第一张额外带 `.dgal__cap` 图注（如「仪表盘 · 经营数据总览」，mono 10px 灰）；右上角 `.dgal__badge` 改成圆形珊瑚色贴纸（数字用 display 字体 + 「张」，rotate 9°）；第一张打印纸顶沿加一条珊瑚色半透明胶带（`::before` + clip-path 锯齿边）。
  - 布局：`.dgal__pack{width:min(100%,620px);aspect-ratio:3/2}`；front 左下最前（left:0; bottom:5%; width:62%; rotate -4°；z3）；mid（left:25%; top:12%; width:56%; rotate 2.5°；z2）；back（right:0; top:5%; width:54%; rotate 7°；z1）；hover 时 front 向左下、back 向右上散开（translate + 角度变化、front 阴影加深）；仍为整块 button 点击打开 `.glb` 灯箱。
  - CSS 末尾追加「2026-12-21 展示图册 v4：相册拍立得叠放」块（覆盖旧 `.dgal__pk` 与相册包样式；`.dgal__row` 宽 620）；旧类 `.dgal__pk--front/mid/back` 不再使用。
- 版本号 20261221g → 20261221h（15 页 33 处）。
- 本地验证（`.notes/shot_pack_v4.py`、`.notes/test_album_v4.py`）：1440×900 / 1866×841 / 1024×768 / 390×844 / 375×667 无横向溢出、0 pageerror；6 个作品图册包各 3 张相纸 + 1 个圆贴 + 1 条图注；灯箱打开（01 / 06，src=assets/gallery/easy-crm/01-dashboard.jpg）→ Esc 关闭；black 与 salmon 主题抽查配色正常；`verify_all_20261220.py` 15 页全 OK。截图 预览截图/pk4_*.png（含 hover、black/salmon）。
- 已部署至 GitHub Pages（2026-12-21）：`1d1c99e feat(works): 展示图册 v4——相册拍立得叠放 + 胶带 + 数量圆贴 + 图注`、`cadd661 docs: README 展示图册 v4 记录`；线上 css/style.css 含 v4 相册规则、js/gallery.js 含 dgal__print/dgal__cap/dgal__badge、works.html 版本号 20261221h。

## 2026-12-21（六）展示图册 v5：紧凑缩略图合集

- 用户反馈「相册拍立得样式占位置太多，要更紧凑、一眼看上去就是图册集合」，据此重做展示图册：
  - `js/gallery.js`：图册包不再生成拍立得相纸，改为紧凑缩略图合集——每包最多 6 张 `.dgal__shot`（内含 16:10 截图缩略图 `img.dgal__pk`），超过 6 张时第 6 格叠加 `.dgal__more`（+N）遮罩；行内「展示图册」右侧加 `.dgal__cnt` 珊瑚胶囊（N 张）；点击仍打开 `.glb` 灯箱。
  - CSS 末尾追加「2026-12-21 展示图册 v5：紧凑缩略图合集」块：`.dgal__pack{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(8px,.9vw,13px);width:min(100%,520px)}`，`.dgal__shot` 白相纸小框（padding clamp(3px,.3vw,4px)、圆角 6px、阴影），`.dgal__pk` 16:10 cover，hover 上移 3px + 图片 scale 1.03；`.dgal__row{width:min(100%,520px)}`；旧 v4 相纸样式保留未用。
  - 图册顶部与条目内容 top 对齐（copy top = pack top），整个图册区高度由 ~450px 降到 ~260px（1440：pack 520×225，dgal 828×262）。
- 版本号 20261221h → 20261221i（15 页 33 处，`.notes/bump_version_20261221i.py`）。
- 本地验证（`.notes/shot_pack_v5.py`、`.notes/shot_pack_v5b.py`）：1440×900 / 1866×841 / 1024×768 / 390×844 无横向溢出、0 pageerror；6 个作品图册包缩略图数 [6,6,4,3,5,6]，b2b-leadradar 7 张时第 6 格显示「+1」；灯箱打开/关闭正常；截图 预览截图/pk5_*.png。
- 已部署至 GitHub Pages（2026-12-21）：`5de5abe feat(works): 展示图册 v5——紧凑缩略图合集`、`d49a7b1 docs: README 展示图册 v5 记录`；线上 works.html / css/style.css / js/gallery.js 已包含 v5 内容（缩略图合集、展示图册胶囊、works-v5 块）与版本号 20261221i。

## 2026-12-21（七）展示图册 v6：紧凑叠放

- 用户反馈「图册应该是把几张图叠在一起，而不是散开」，在 v5 紧凑尺寸的基础上改为叠放效果：
  - `css/style.css` 末尾追加「2026-12-21 展示图册 v6：紧凑叠放」块：`.dgal__pack` 改为 320×240 的 `position:relative` 容器（`width:min(100%,320px);aspect-ratio:4/3`）；`.dgal__shot` 全部绝对定位居中（`left:50%;top:50%;width:72%`），第一张在最上层（z6，rotate -1.4°），其余 2–6 层依次在后方左右错位（±13/20/26px、±7/11/15px）并轻微旋转（+2.8°/−4°/+5.2°/−6.2°/+7°），形成一叠照片；hover 时各层小幅散开（错位 +7px、旋转 ≈2°）并给第一张轻放大与加深阴影，作为可点击提示；`.dgal__row{width:min(100%,320px)}`。
  - `js/gallery.js`：图册注入不再生成 `+N` 遮罩（最多 6 层全部显示；总数由「展示图册 N 张」胶囊说明），DOM 仍为每包 N 个 `.dgal__shot`（内 img.dgal__pk）；点击整块仍打开 `.glb` 灯箱。
- 版本号 20261221i → 20261221j（15 页 33 处，`.notes/bump_version_20261221j.py`）。
- 本地验证（`.notes/shot_pack_v6.py`）：1440×900 / 1866×841 / 1024×768 / 390×844 / 375×667 无横向溢出、0 pageerror；6 包层数 [6,6,4,3,5,6] 且 z-index 6→1；图册区 320×240（比 v4 的 620×413 高度降约 42%、比 v5 网格宽 520 更窄）；灯箱打开（b2b 01 / 07）→ Esc 关闭正常；`verify_all_20261220.py` 15 页全 OK；截图 预览截图/pk6_*.png。
- 已部署至 GitHub Pages（2026-12-21）：`564b25f feat(works): 展示图册 v6——几张图紧凑叠放`、`1c391e9 docs: README 展示图册 v6 记录`；线上 works.html / css/style.css / js/gallery.js 已包含 v6 内容（works-v6 叠放块、`dgal__shot:nth-child(1)`、320px 容器）与版本号 20261221j。

## 2026-12-21（八）展示图册 v7：相册包外框

- 用户反馈「可以加一个明显的相册包外框」，在 v6 叠放基础上加外框（不改叠放与灯箱逻辑）：
  - `css/style.css` 末尾追加「2026-12-21 展示图册 v7：相册包外框」块：`.dgal__pack` 改为 360×290 圆角卡片（`width:min(100%,360px);aspect-ratio:9/7.25;border:1px solid color-mix(in srgb,var(--fg) 34%,transparent);border-radius:18px;` 半透明渐变底 `linear-gradient(165deg, color-mix(in srgb,var(--bg) 90%,transparent), color-mix(in srgb,var(--bg2) 60%,transparent))` + 柔和外阴影 + 顶部内高光 + `backdrop-filter:blur(10px)`）；`::before` 内侧 9px 一圈虚线缝线；`::after` 上边沿压线小胶囊标签「相册包 · ALBUM」（等宽字体、强调色）；hover 时外框描边变强调色。`.dgal__row{width:min(100%,360px)}` 与框等宽。
  - 叠放位置保持 v6：6 张截图绝对居中、z 6→1 错位旋转，全部落在框内。
- 版本号 20261221j → 20261221k（15 页 33 处，`.notes/bump_version_20261221k.py`）。
- 本地验证（`.notes/shot_pack_v7.py`、`.notes/shot_pack_v8.py`）：1440×900 / 1866×841 / 1024×768 / 390×844 / 375×667 无横向溢出、0 pageerror；1440 pack 360×290（top 与内容对齐）、1866/1024 同尺寸、390 为 334×269、375 为 319×257；所有 .dgal__shot 均在外框内；black / salmon 主题外框可见；`verify_all_20261220.py` 15 页全 OK。截图 预览截图/pk7_*.png、pk8_*.png。
- 已部署至 GitHub Pages（2026-12-21）：`e381a89 feat(works): 展示图册 v7——相册包外框 + 版本号 20261221k`、`64aacb7 docs: README 展示图册 v7 记录`；Pages built（64aacb7）；线上抽检 works.html 版本 20261221k、css/style.css 含 works-v7 块（`.dgal__pack::before` 虚线、`var(--fg) 34%` 描边）、js/gallery.js 未变。

## 2026-12-21（九）展示图册 v8：有序叠放 + 相册封面一体化

- 用户反馈：① 图片堆叠更有秩序（从左到右、从前到后）；② 相册包与展示图册有机结合。经确认后实现「封面即入口」：
  - `works.html` 6 个 `.dgal` 按钮内部改为 `.dgal__pack > [ .dgal__head（`.dgal__t` 展示图册 + `.dgal__cnt` 数量胶囊）+ .dgal__deck（照片堆）+ .dgal__go「点击查看 →」]`，删除旧 `.dgal__row`（框外下方不再有独立文字行）；上沿压线标签「相册包 · ALBUM」与虚线缝线保留。
  - 堆叠改为有序：`js/gallery.js` 把 `.dgal__shot` 注入 `.dgal__deck`（最多 6 张），按张数等距铺满：`step = 27 / (n - 1)`（n=6 时 5.4%、n=4 时 9%、n=3 时 13.5%）；第 1 张 left 0 最上层（z6），依次向右、z 逐层递减（…→ z1），无旋转；数量胶囊写全部张数（b2b 7 张 / 最多显示 6 层）。
  - `css/style.css` 末尾追加「2026-12-21 展示图册 v8：有序叠放 + 相册封面一体化」块：`.dgal__pack` 改 flex 纵向（padding 15px 15px 12px、gap 10px、宽 360px、高度自适应 ≈250px，较 v7 的 290 更紧凑）；`.dgal__head/.dgal__t`（等宽强调色 + 圆点）/`.dgal__cnt`；`.dgal__deck` 宽 100%、aspect 2.05:1；`.dgal__shot` 绝对定位 left/top 0、宽 73%、无旋转；hover 第 1 张上浮 3px、其余向右依次错开 3–15px；`.dgal__go` 右对齐、下划线、hover 强调色。
- 版本号 20261221k → 20261221l（15 页 33 处，`.notes/bump_version_20261221l.py`）。
- 本地验证（`.notes/shot_pack_v9.py`、`.notes/shot_pack_v9b.py`）：1440×900 / 1866×841 / 1024×768 / 390×844 / 375×667 无横向溢出、0 pageerror；1440 pack 360×250（top 与条目内容对齐）；6 张叠图 hover 前 left 784…872、z 6→1，全部在框内；其他包（3/4/5/6/7 张）叠图均铺满 328 宽照片区；外框下方无 `.dgal__row`；三主题可见；灯箱打开 01/06 → ArrowRight 02/06 → Esc 关闭正常；`verify_all_20261220.py` 30/30 OK。截图 预览截图/pk9_*.png。
- 已部署至 GitHub Pages（2026-12-21）：`7d58464 feat(works): 展示图册 v8——有序叠放 + 相册封面一体化 + 版本号 20261221l`、`0009cc0 docs: README 展示图册 v8 记录`；Pages built（0009cc0）；线上抽检 works.html 版本 20261221l 且无 `.dgal__row`、css/style.css 含 works-v8 块（`.dgal__deck`、`.dgal__head`）、js/gallery.js 含 `.dgal__deck` 与等距步进逻辑。

## 2026-12-21（十）展示图册 v9：向右上叠放 + 去掉相册包外框

- 用户反馈：① 图片堆叠方向改为「向右上」叠放（前一张在左下最前，后面的图片依次向右上错开，按手绘示意）；② 去掉「相册包」外框与标签，只保留图集本身。
- `js/gallery.js`：
  - 叠图横向：`stepX = 34 / (n - 1)`，第 i 张 `left = i * stepX%`（最前一张 0%，最后一张 34%–100% 铺满）；
  - 叠图纵向：新增 `place()`，按 `rise = deck.clientHeight - 第一张高` 等分 `bottom = rise * i / (n - 1)`，使最后一张贴顶、最前一张贴底；`requestAnimationFrame(place)` + `ResizeObserver(deck)` 保证旋转/缩放后仍对齐；
  - 数量胶囊不变（写全部张数，显示最多 6 层）。
- `css/style.css` 末尾追加「2026-12-21 展示图册 v9：向右上叠放 + 去掉相册包外框」块：
  - `.dgal__pack` 去掉边框、圆角、背景、阴影与毛玻璃，改纯 flex 纵向（gap 10px、宽 360px），`::before/::after` 关闭（删除虚线缝线与「相册包 · ALBUM」标签）；
  - `.dgal__deck` 宽 100%、`aspect-ratio: 1.5 / 1`；`.dgal__shot` 绝对定位 `left:0; bottom:0; width:66%`；nth-child(1…6) z-index 6→1（最前 z6）；
  - hover：第 1 张上浮 3px 并加阴影，第 2–6 张依次 `translate(2px,-2px)` … `translate(10px,-10px)` 向右上微张；
  - 保留 `.dgal__head`（`● 展示图册` + 数量胶囊）与 `.dgal__go`（「点击查看 →」右对齐下划线）。
- 版本号 20261221l → 20261221m（15 页 33 处，`.notes/bump_version_20261221m.py`）。
- 本地验证（`.notes/shot_pack_v10.py`）：1440×900 / 1866×841 / 1024×768 / 390×844 / 375×667 无横向溢出、0 pageerror；1440 下 `.dgal__pack` 360×301、top 350 与详情内容对齐；6 张叠图 left 0/24/49/73/98/122、top 89/71/53/35/17/0（逐张向右上）、z 6→1，全部在 `.dgal__deck` 内；3/4/5/6/7 张的叠图均铺满 328 宽照片区（末张右沿=360、贴顶）；外框样式 border 0 / background none / ::before、::after 为 none；灯箱 01/06 → Esc 正常；三主题（骨白/黑/珊瑚）可见；`verify_all_20261220.py` 30/30 OK。截图 预览截图/pk10_*.png。
- 已部署至 GitHub Pages（2026-12-21）：`9a12600 feat(works): 展示图册 v9——向右上叠放 + 去掉相册包外框 + 版本号 20261221m`、`a6a516a docs: README 展示图册 v9 记录`；Pages built（a6a516a，29812ms）；线上抽检 works.html 版本 20261221m、含 `.dgal__deck` 且无 `.dgal__row`，css/style.css 含 works-v9 块、`::before/::after` 已关闭，js/gallery.js 含 `rise` 纵向计算、`ResizeObserver(place)`、`34 / (n - 1)` 横向步进。

## 2026-12-21（十一）展示图册 v10：标准 4 张叠放 + 张数胶囊移到左下 + 灯箱放大

- 用户反馈：① 目录区 My Skills 描述改为「把经验和知识沉淀成可复用的资产」，My Articles 描述改为「分享文章经验，也逼自己理清讲清。」；② 灯箱左右切换按钮放大并靠近图片；③ 打开图册后图片偏小，放大图片、扩大展示面；④ 展示图册以 4 张为标准叠放，只显示 4 张（点击查看全部）；⑤ 图册右上角「几张」胶囊挪到图册左下角。
- 文案：`works.html` 两处 `.wi-link__desc` 按上述替换。
- 叠放数量：`js/gallery.js` 缩略图注入 `shots.slice(0, 4)`（最多 4 层，3 张的作品显示 3 层）；数量胶囊仍写实际总张数（如 6 张 / 7 张）；`.dgal__cnt` 改为 `.dgal__pack` 绝对定位左下角（`left:0; bottom:0`，`.dgal__head` 改 `position:static`、`justify-content:flex-start`）。
- 灯箱放大（`css/style.css` 末尾追加「2026-12-21 展示图册 v10」块）：
  - 压缩占位：`.glb__bar` padding 8–12px、关闭按钮 38px、标题 16–22px；`.glb__stage` 左右 padding 14–40px；`.glb__foot` padding 6/10/2–6px、说明 13–15px；缩略图按钮宽 48–80px、gap 6px、底 padding 10–16px；图片 `max-width: min(100%, 1680px)`。
  - 1440×900 实测：图片由 1095×685 → 1197×749（面积 +19.5%）；1866×841：1109×694；1024×768：971×607；手机 370×232。
  - 左右切换按钮：48px → 60px（手机 46px），图标字号 19px；`gallery.js` 新增 `syncImg()` 把图片实际显示宽度写入 `--imgw`，按钮用 `left/right: max(10px, calc(50% - var(--imgw)/2 - 76px))` 贴近图片两侧（1440 下间隙 16px；窄屏自动贴边）；`elImg` load 与 `resize` 时同步。
- 版本号 20261221m → 20261221n（15 页 33 处，`.notes/bump_version_20261221n.py`）。
- 本地验证（`.notes/shot_v10.py`、`.notes/test_v10_all.py`、`.notes/shot_index_v10.py`）：6 个图册叠图层数 [4,4,4,3,4,4]、胶囊 [6 张,7 张,4 张,3 张,5 张,6 张]、胶囊均位于 pack 左下角（0,0）；灯箱 6 作品打开/切换/关闭正常（easy-crm 6 张、b2b 7 张、hooker 4 张、bilibili 3 张、live-danmu 6 张，含 390×844 竖图显示 347×748 且 `--imgw` 同步）；1440/1866/1024/390/375 无横向溢出、0 pageerror；`verify_all_20261220.py` 30/30 OK。截图 预览截图/gv10_*.png。
- 已部署至 GitHub Pages（2026-12-21）：`5de3990 feat(works): 展示图册 v10——标准 4 张叠放、张数胶囊左下、灯箱放大 + 版本号 20261221n`、`2bc3e71 docs: README 展示图册 v10 记录`；Pages built（2bc3e71，41611ms）；线上抽检 works.html 版本 20261221n 且两处描述已更新，css/style.css 含 works-v10 块（1680 max-width、`.dgal__cnt` 绝对定位左下、`.glb__nav` 60px），js/gallery.js 含 `slice(0, 4)`、`syncImg()` 与 `--imgw`。

## 2026-12-21（十二）展示图册 v11：全屏图册（圆形展开 + FLIP + 逐图说明）

- 用户反馈（参考 daiuuuuu.github.io/portfolio/）：点击图册要有铺满整页的交互特效；重设计图册 UI 并带右上角 ✕ 退出；图册可切换图片，每张图配原说明文档内容（拆开与图搭配、去 AI 味）；删除原「项目说明」入口。
- `js/gallery.js` 整体重写：GALLERIES 每组加 `kicker/repo/demo`，每张图加 `text` 两段（六组共 31 张，按截图事实重写为口语化说明）；新建全局 `.gal` 全屏图册——`.gal__top`（SeeK / 展示图册 + 快捷键提示 + 右上 `.gal__close` ✕）、左侧 `.gal__frame` 四角十字 + 大图 + 缩略图条 / 计数 / ←→、右侧 `.gal__panel`（eyebrow、英文大标题、中文副标、图序 kicker、图注、说明段落、GitHub 仓库 + 网页展示版链接）。
- 动效：打开时按点击点圆形展开（`clip-path: circle(0% → 145%)`，0.85s `--ease-io`），同时从被点缩略图 FLIP 到大图（900ms）并逐项上移淡入右侧说明；切图时图片与文案依次淡入（WAAPI）；`window.__seekLenis.stop()/start()` 暂停/恢复 Lenis，`html.gal-lock` 锁滚动；Esc / ← / → / Tab 焦点陷阱、缩略图点击、触屏左右滑动；`prefers-reduced-motion` 跳过动画；打开/关闭时清残留的自定义游标气泡。
- `js/main.js` 暴露 `window.__seekLenis = lenis`；`css/style.css` 末尾追加 `works-v11-gallery-20261221` 块（`.gal` fixed z-index:95、三主题变量、圆展开过渡、图像 `object-fit:contain` 兼容竖图，≤900px 单列可滚）。
- `works.html` 删除 6 处「项目说明 →」链接；删除 `site/work-1..6.html`（说明内容已拆进图册）；`.notes/make-subset-font.py` 扫描范围加上 `js/*.js` 并重跑（glyphs 1400，subset 186140）；`site/README.md` 页面表 / 目录 / 字体说明同步。
- 版本号 20261221n → 20261221o（15 页 33 处，`.notes/bump_version_20261221o.py`）。
- 本地验证（`.notes/shot_gal_v11.py`、`.notes/shot_gal_v11_theme.py`、`.notes/verify_all_20261220.py`）：六组张数 6/7/4/3/5/6，切图 / 缩略图 / Esc / 竖图 06-mobile 221×477 contain / 三主题 / 1440+390 均正常，无 pageerror、无横向溢出；`verify_all` 30/30 OK。截图 预览截图/gal11_*.png。
- 已部署至 GitHub Pages（2026-12-21）：`068603e feat(works): 展示图册 v11——全屏图册（圆形展开 + FLIP + 逐图说明）`；Pages built；线上 works.html 版本 20261221o 且无 work 链接，js/gallery.js 含 `.gal`，css/style.css 含 works-v11 块，work-1.html 返回 404。

## 2026-12-21（十三）展示图册 v11.1：去掉灰白底框与四角十字，图片放大

- 用户反馈：点开图册后第一张图片太小，背后有一块灰白色背景框。
- 改动：`.gal__frame` 去掉背景（`background:none`）、边框、内边距与圆角，并删掉四角十字 `.gal__mk` 与网格纹理 `::before`（gallery.js 中同步移除四个 `<i class="gal__mk">`）；`.gal__body` 列宽改为 `minmax(0,2.25fr) minmax(280px,.85fr)`、栏间距 `clamp(18px,2.2vw,44px)`、左右边距 `clamp(16px,2.6vw,40px)`（顶栏同步）；`.gal__img` 不再受固定框高度限制，改为 `width/height:auto; max-width:100%; max-height:calc(100svh - 200px)`（手机端 `max-height:52svh`、`.gal__frame{height:auto}`）。
- 本地测量（`.notes/shot_gal_v12.py`）：1440×900 图片 968×606（占屏宽 67.2%，原 762×477），左列 37px 起、y=148；`frameBg` transparent、`borderTopWidth` 0、`padding` 0、`marks` 0；右栏 366px 无溢出；竖图 06-mobile 325×700；390 手机 358×225、无横向溢出、无 pageerror；三主题截图与 `verify_all_20261220.py` 30/30 OK（`gal11_black/salmon_d1440_open.png` 已用新布局重拍）。截图 `预览截图/gal12_*.png`。
- 版本号 20261221o → 20261221p（15 页 33 处，`.notes/bump_version_20261221p.py`）。
- 已部署至 GitHub Pages（2026-12-21）：`137499d feat(works): 图册 v11.1——去掉灰白底框与四角十字，图片放大`。

## 2026-12-26 新增两篇 RAG 文章（article-9 / article-10）

- 来源：`D:\工作助手\_github_publish\rag-knowledge-articles` 仓库（github.com/hudashuai36493729/rag-knowledge-articles）里的《RAG知识库分块策略》《RAG知识库优化策略》（用户 12-26 指定，Word 原稿同目录）。
- 新增 `article-9.html`《RAG知识库分块策略》（英文标题 RAG Chunking Strategies；副标「从基础规则到语义、主题与代理式分块」）与 `article-10.html`《RAG知识库优化策略》（RAG Optimization Strategies；副标「从优化检索到优化提问，两条线分别怎么修」）。正文用 markdown-it-py 从 md 原样渲染（`.notes/build_rag_articles_20261226.py`）：保留开头目录（嵌套有序/无序列表）、各级标题、代码块（article-9 共 10 个 python 代码块）、加粗与行内代码；标题、meta、og、JSON-LD 用新文章信息。
- 排序：接在原有 8 篇之后（09、10）；article-8 的 NEXT 改为 article-9；9 的 PREV/NEXT = 8/10；10 的 PREV = 9（NEXT 空）。
- works.html：#articles 的 .alist 末尾加 2 行（RAG Chunking Strategies / RAG知识库分块策略 / 固定长度到代理式分块，十种切法怎么选。；RAG Optimization Strategies / RAG知识库优化策略 / 优化检索、优化提问，两条线分别怎么修。）；hero 统计 08→10、windex 08→10、lede「8 篇文章」→「10 篇文章」、meta 描述 8→10。index.html：My Articles 入口 08→10、描述改「10 篇实战文章：用 AI 做业务的真实经验。」。articles.html（旧页）：10 篇、JSON-LD 加 2 条、details 加 2 条（09/10）。
- 文章详情页新增「下载 Word 版 ↓」链接（`.article__meta-links` 内，在「← 返回全部文章」左边；指向 GitHub 仓库 raw 的 .docx，新窗口打开）。
- css/style.css 末尾追加「2026-12-26 文章详情：代码块 / 行内代码 / Word 下载」块：pre 代码块（圆角 14、浅灰底、等宽字体、横向滚动；390 手机 11.5px）、行内 code、嵌套列表缩进、`.article__meta-links`；并补 `.article__body ol/ul/li::marker` 的列表符号样式（原全局 reset list-style:none，补后目录数字/圆点正常显示）。
- 版本号 20261221q → 20261226a（17 页 37 处）；字体子集重跑（unique chars 1478，woff2 197520B）。
- 本地验证：`shot_rag_articles_20261226.py` — 1440/390 无 JS 错、无横向溢出；article-9 的 10 个 pre 在 390 可横向滚动、1440 不需要；Word 链接、返回链接、上一篇/下一篇正确；`verify_all_20261226.py`（17 页 1440+390）34 OK / 0 失败。截图 `预览截图\rag_*.png`。
- 已部署至 GitHub Pages（2026-12-26）：`54badfa feat(articles): 新增两篇 RAG 文章（article-9/10）——全站 10 篇文章 + 代码块/Word 下载 + 版本 20261226a`；Pages built（54badfa，29727ms）；线上抽检 article-9.html（10 个 language-python 代码块、Word 下载、RAG Chunking Strategies、版本 20261226a）、article-10.html（21 处 strong、Word 下载、RAG Optimization Strategies）、article-8.html NEXT→article-9、works.html（Articles 10、10篇文章、两行新条目）、index.html（10 篇实战文章、入口 10）、articles.html、css/style.css 全部生效。
