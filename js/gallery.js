/* SeeK · 作品展示图册：叠放缩略图 + 全屏图册（逐图说明） */
(() => {
  const GALLERIES = {
    'easy-crm': {
      kicker: 'CRM / WEB APP',
      repo: 'https://github.com/hudashuai36493729/easy-crm',
      demo: 'https://hudashuai36493729.github.io/easy-crm/',
      shots: [
        {
          f: '01-dashboard.jpg',
          cap: '仪表盘 · 经营数据总览',
          text: [
            '登录后先落到仪表盘。客户、销售机会、订单、服务工单和流失预警各有一张统计卡，下面跟订单趋势和客户等级分布两张图。',
            '数字直接从 SQLite 查，Chart.js 负责画图。换个角色登录，统计卡和图表能看到的范围跟着权限一起变。',
          ],
        },
        {
          f: '02-customers.jpg',
          cap: '客户管理 · 多维筛选与权限',
          text: [
            '客户列表能按名称、行业、等级、负责人这些条件组合筛选，分页和导出 Excel 也放在这一页。联系人、跟进记录、关怀记录挂在同一条客户下面。',
            '销售只看得见自己的客户，经理能看组内，超出范围的数据请求会在数据访问层被拦下来，返回 403。光靠前端藏菜单是挡不住的。',
          ],
        },
        {
          f: '03-opportunities.jpg',
          cap: '销售机会 · 阶段与赢率跟进',
          text: [
            '一条销售机会从新建到赢单或输单，每一步记阶段、预计金额和赢率。订单可以带多条产品明细，金额自动核算，订单号由系统生成。',
            '历史跟进都在同一条记录下面，翻一遍就能看出这个客户卡在哪一步。权限不同，能推进的阶段和能改的字段也不一样。',
          ],
        },
        {
          f: '04-reports.jpg',
          cap: '统计报表 · 趋势与分布',
          text: [
            '报表页有三组图：销售机会按阶段分布、订单金额按日期走趋势、客户按行业分布。数据范围跟着当前登录角色走，销售看不到别人的盘。',
            '报表没有另算一套数据，查的还是同一套库。统计口径写在查询里，改一处，仪表盘和报表一起变。',
          ],
        },
        {
          f: '05-services.jpg',
          cap: '服务工单 · 客诉与回访',
          text: [
            '客户的投诉和售后请求从创建、分配、处理到关闭都走一张工单。回访记录挂在客户名下，下次跟进时间可以自己定。',
            '超过 30 天没跟进的客户会被标成预警，满 90 天自动转流失。这是定时扫描出来的结果，不靠销售记性。',
          ],
        },
        {
          f: '06-login.jpg',
          cap: '登录页 · 角色权限入口',
          text: [
            '登录带图片验证码，密码用 PBKDF2-SHA256 加盐哈希存，登录态走 session。五个级别的角色各有自己的权限集合，登录后菜单按权限动态渲染。',
            '第一次启动会自动建库，写入四个演示账号和一批种子数据，不同账号登进去看到的内容不一样。双击 start.bat 或 python run.py 就能跑起来。',
          ],
        },
      ],
    },
    'b2b-leadradar': {
      kicker: 'LEAD GENERATION / CLI + WEB',
      repo: 'https://github.com/hudashuai36493729/b2b-leadradar',
      demo: 'https://hudashuai36493729.github.io/b2b-leadradar/',
      shots: [
        {
          f: '01-list.jpg',
          cap: '线索库 · 演示数据',
          text: [
            '线索库是主入口。每条记录带公司、联系人、电话、邮箱、来源渠道、状态和下次跟进日期，可以按状态、标签或行业筛，也能直接导出 Excel 和 CSV。',
            '状态按 new → contacted → qualified → won / lost 走，改过什么时间改的都有记录。AI 筛出来的线索会带 0 到 3 的可信度，先处理把握大的。',
          ],
        },
        {
          f: '02-find.jpg',
          cap: '智能获客 · 目标行业与地域',
          text: [
            '填好目标行业、产品或服务、地域和公司类型，系统去多个搜索源找企业，抓官网补电话邮箱，再用 AI 逐条筛出看起来有意向的，按组放进线索库。',
            '搜索源包括 Serper、Bing、企查查、天眼查、LinkedIn、CNBizAPI、高德等 8 个，整条链路只用 Python 标准库，没有第三方依赖。某个源不可用时会走兜底逻辑，不会让整批任务停在半路。',
          ],
        },
        {
          f: '03-add.jpg',
          cap: '新增线索',
          text: [
            '手动录入或从搜索结果直接进库。表单里有公司信息、联系人、电话、邮箱，可以打标签、写备注、定下次跟进时间。',
            '自己录入的线索也能改可信度。重复的公司会给出提示，免得同一家客户被两个销售各记一遍。',
          ],
        },
        {
          f: '04-followups.jpg',
          cap: '待跟进线索',
          text: [
            '提醒页按已逾期、今天到期、即将到期分成三组，打开就知道今天先打哪几个电话。每条线索旁边能直接改状态，不用折回列表去找。',
            '这个分组用跟进日期算出来，不依赖手工标记。导出时也会带上分组和逾期天数。',
          ],
        },
        {
          f: '05-pitch.jpg',
          cap: '触达文案 · 开发信生成',
          text: [
            '选中一条线索，可以生成开发信、微信话术或电话开场白，语气可选。AI 会把公司名、产品和上下文填进去，省掉从空白开始写的那一步。',
            '生成的内容是给人看的，不会自动群发，点发送之前自己确认。想改提示词的话，SKILL.md 里有说明。',
          ],
        },
        {
          f: '06-settings.jpg',
          cap: '设置 · 搜索源与密钥',
          text: [
            '首次启动的向导里，天眼查 Token 必填，高德、Serper 和 AI 服务的 Key 可选。密钥存在本机 settings 里，不进代码仓库。',
            '同一套能力有 CLI 和 REST API 两个入口，CLI 一共 20 条命令，适合在脚本里定时跑。也可以直接下载单文件 exe，约 9MB。',
          ],
        },
        {
          f: '07-about.jpg',
          cap: '使用说明',
          text: [
            '说明页把本地启动、CLI 命令和 API 都写在一起。安装依赖、初始化数据库、起服务，三步能跑起来。',
            '本地启动是 python leadradar.py serve，打开 127.0.0.1:8000。静态的网页展示版不需要配置密钥，直接看界面。',
          ],
        },
      ],
    },
    'hooker': {
      kicker: 'AUTOMATION / WEB + ANDROID',
      repo: 'https://github.com/hudashuai36493729/Hooker',
      demo: 'https://hudashuai36493729.github.io/Hooker/',
      shots: [
        {
          f: '01-home.jpg',
          cap: '首页 · 功能矩阵',
          text: [
            '首页按平台列出任务入口：抖音 25 个、小红书 8 个、快手 5 个、视频号 3 个，一共 41 个任务、274 个表单参数。点进任务就是对应的参数配置页。',
            '页面用原生 HTML、CSS 和 JavaScript 写，渲染靠 config.js 里的配置驱动。新增一个任务，改配置就行，不用动渲染代码。',
          ],
        },
        {
          f: '02-scripts.jpg',
          cap: '话术库 · 评论 / 私信话术',
          text: [
            '评论、私信、回复、弹幕四类话术分开管理，可以新增、编辑、启用或停用，也能导入导出。话术里能插入变量，执行时会替换成当前用户和视频的信息。',
            '接上 DeepSeek、豆包或智谱的 API 后，AI 会从启用的话术里挑一条改写，不会让模型自己编。没配 Key 的时候就用原话术。',
          ],
        },
        {
          f: '03-collect.jpg',
          cap: '采集 · 获客记录',
          text: [
            '手机端采集到的用户和触达结果会回传到网页端，按任务、平台和时间可以过滤，统计页按天看量。',
            '采集内容包括昵称、ID、主页链接和触发来源。真机验证过四条流程：评论区截流、视频截流、UID 私信、直播间弹幕。',
          ],
        },
        {
          f: '04-settings.jpg',
          cap: '设置 · 功能入口',
          text: [
            '设置页管激活码、后端地址、功能开关和账号。支付部分做了支付宝 mock 和 real 两条路径，激活码这块是模拟的。',
            '小红书、快手、视频号的框架也在，控件定位要按 App 版本再校准。后端 server.js 只依赖 Node，node server.js 起在 8080 端口。',
          ],
        },
      ],
    },
    'bilibili-predictor': {
      kicker: 'AI TOOL / STATIC SITE',
      repo: 'https://github.com/hudashuai36493729/bilibili-hot-predictor',
      demo: 'https://hudashuai36493729.github.io/bilibili-hot-predictor/',
      shots: [
        {
          f: '01-gate.jpg',
          cap: '入口 · 配置 API Key',
          text: [
            '打开页面先填 API Key，支持 DeepSeek、OpenAI、Kimi、通义千问、智谱这些 OpenAI 兼容接口，认到服务商就停下。',
            'Key 只存在浏览器 localStorage，不会发到别的服务器。想换服务商，清掉重填就可以。',
          ],
        },
        {
          f: '02-workspace.jpg',
          cap: '预测工作台 · 稿件填写',
          text: [
            '左边填标题和口播文稿，选好视频分区，右边出结果：0 到 100 的热力值、开场中段结尾三段的留存趋势、逐句标出来的掉点位置，还有 1 到 3 条优先修改动作。',
            '批注直接标在原文上，掉点的句子高亮。导出 Word 时带着黄色重点和红色问题批注。判断会按分区区别对待，不同类型看的是不同指标。',
          ],
        },
        {
          f: '03-result.jpg',
          cap: '预测结果 · 评分与留存',
          text: [
            '稿件填完点「开始预测」，右边给出 0 到 100 的爆款概率和一句总评，再按通用观看价值、内容形态完成度、分区专属价值三项分开打分，每项都有分数和评语。',
            '往下是开场、中段、结尾三段的留存趋势，每段旁边写了预估留存率和原因；原稿里拖后腿的句子会单独标成掉点，并给出改法。',
          ],
        },
        {
          f: '04-word.jpg',
          cap: '导出 Word · 锐评成稿',
          text: [
            '右上角点「导出 Word」，把标题、综合得分、各维度评语、三段留存预估和关键风险整理成一份 .doc，在 Word 里直接打开就能看。',
            '文档后半段是口播原文，建议修改的句子用黄底标出，旁边跟着红字的修改建议，末尾附上按优先级排好的修改动作，改稿时对着文档逐条过。',
          ],
        },
        {
          f: '05-settings.jpg',
          cap: 'AI 服务商设置',
          text: [
            '历史记录留在本机，可以回看、删除或一键清空。设置页能改接口地址和模型名，旁边有测试连接按钮。',
            '整个应用是纯前端，没有后端。部署到 Cloudflare Pages 时用 _worker.js 做同源代理；本地直接双击 index.html 也能跑。',
          ],
        },
      ],
    },
    'marketing-workflow': {
      kicker: 'WORKFLOW / EXCEL + WEB',
      repo: 'https://github.com/hudashuai36493729/marketing-activity-workflow',
      demo: 'https://hudashuai36493729.github.io/marketing-activity-workflow/',
      shots: [
        {
          f: '01-form01.jpg',
          cap: '今日数据复盘 · 一键提取',
          text: [
            '选好活动，时间、门店、人员和方案信息自动从活动库带出来，只补当天销售数字就行。提升比自动算，今天和上周同一天对比，直接标涨跌。',
            '原来这一页要填 15 项，现在只填当天有变化的那几项。缺的项会标红，提交前扫一眼就知道哪里没填。',
          ],
        },
        {
          f: '02-form02.jpg',
          cap: '每周组内复盘 · 一键提取',
          text: [
            '每周复盘的字段从日数据里汇总，不用另开一张表再抄一遍。页面上方有“待补填”计数。',
            '日复盘和周复盘原来各填一次同一组数据，现在只在日数据里填一次，周复盘从库里取。',
          ],
        },
        {
          f: '03-form05.jpg',
          cap: '物料确认 · 一键提取',
          text: [
            '活动方案、展位照片、物料清单一起从活动库带出来，改完直接生成。物料确认里不用重复上传图片。',
            '布展执行和物料确认原来各传一次同一张照片，现在只在活动库传一次。资料齐全的话，这页几分钟就能过。',
          ],
        },
        {
          f: '04-db.jpg',
          cap: '活动数据库 · 一张表管理',
          text: [
            '整个系统只有两张主表：活动主表一个活动一行，管方案、物资和照片；日数据表一天一行，管销售业绩、拉新额和客单价。',
            '8 张提交表都从这两张表取数，数据只存一次。Excel 版也是这个结构，XLOOKUP 连表，条件格式数缺失项。',
          ],
        },
        {
          f: '05-home.jpg',
          cap: '使用说明',
          text: [
            '网页版是演示，数据存在 localStorage，刷新还在，本地双击 index.html 就能开。',
            'Excel 版用 营销活动数据库.xlsx，XLOOKUP 加条件格式和计数公式，Excel 365 或 WPS 2021 以上能打开。后面接飞书多维表格和群机器人，提交完能自动推送。',
          ],
        },
      ],
    },
    'live-danmu-ai': {
      kicker: 'LIVE / PYTHON + AI',
      repo: 'https://github.com/hudashuai36493729/live-danmu-ai',
      demo: 'https://hudashuai36493729.github.io/live-danmu-ai/',
      shots: [
        {
          f: '01-console.jpg',
          cap: '控制台 · 直播弹幕接入',
          text: [
            '填直播间地址或房间号，点开始，弹幕一条条进控制台。断线会自动重连，直播结束就自己停。',
            '每条弹幕先过滤：长度小于 2、纯数字、忽略名单里的昵称和关键词直接跳过，过滤原因也写进记录里。控制台默认白底，右上角能切黑。',
          ],
        },
        {
          f: '02-library.jpg',
          cap: '话术库 · 意图与话术',
          text: [
            '话术按 6 个意图分组：价格咨询、发货物流、产品咨询、优惠活动、售后问题、主播互动，内置 13 条示例。每条可以单独启用停用，支持搜索、导入导出 JSON 和恢复默认。',
            '未命中的弹幕统一回复“后台部门询问之后再做回复”。AI 只能从启用的话术里挑，不存在的话术编号按未匹配兜底。',
          ],
        },
        {
          f: '03-ai.jpg',
          cap: 'AI 与主播 · 回复改写',
          text: [
            '接 DeepSeek 等 OpenAI 兼容模型后，一次调用返回意图、置信度、话术编号和改写后的回复。提示词里写死了不能编价格和承诺。',
            '没配 Key 或者模型调用失败，自动回退到本地关键词规则，直播不会因为网络断了就没输出。',
          ],
        },
        {
          f: '04-hook.jpg',
          cap: '无人直播接口 · HTTP API',
          text: [
            '给无人直播软件留了 HTTP 接口：POST /api/hook/message，请求头带 X-Danmu-Token。返回里有 intent、confidence、matched、fallback 和 latency_ms。',
            '接口开了跨域，令牌可以改。系统只接收弹幕、生成回复，不往直播间发消息。',
          ],
        },
        {
          f: '05-records.jpg',
          cap: '回复记录 · 回放与导出',
          text: [
            '每条回复都会入库：时间、观众、弹幕内容、意图、回复、来源和耗时。可以按关键词筛，也能导出 CSV 或 JSONL。',
            '数据写在本地 records.jsonl，不上传。网页展示版里的在线演示走本地关键词规则，不连真实直播间。',
          ],
        },
        {
          f: '06-mobile.jpg',
          cap: '移动端适配',
          text: [
            '网页版按手机宽度重排，控制台、话术库和记录在手机上也能用。Windows 安装版带同一套界面，打开 127.0.0.1:8765。',
            '安装包没有商业签名，Windows 会提示未知发布者。AI Key 要自己配，存在本机 settings.json 里。',
          ],
        },
      ],
    },
  };
  const SRC = 'assets/gallery/';
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pad = (n) => String(n).padStart(2, '0');
  const cards = [...document.querySelectorAll('.dgal[data-gallery]')].filter((b) => GALLERIES[b.dataset.gallery]);
  if (!cards.length) return;

  // 给每个展示图册注入叠放的缩略图（前 4 张：第 1 张在左下最上层，依次向右上错开）+ 数量胶囊
  cards.forEach((btn) => {
    const gid = btn.dataset.gallery;
    const shots = GALLERIES[gid].shots;
    const pack = btn.querySelector('.dgal__pack');
    if (!pack || pack.querySelector('img')) return;
    const deck = pack.querySelector('.dgal__deck') || pack;
    const list = shots.slice(0, 4);
    const n = list.length;
    const stepX = n > 1 ? 34 / (n - 1) : 0;
    const tiles = [];
    list.forEach((s, i) => {
      const tile = document.createElement('span');
      tile.className = 'dgal__shot';
      tile.style.left = (i * stepX).toFixed(2) + '%';
      const img = document.createElement('img');
      img.src = SRC + gid + '/' + s.f;
      img.alt = '';
      img.loading = 'lazy';
      img.className = 'dgal__pk';
      tile.appendChild(img);
      deck.appendChild(tile);
      tiles.push(tile);
    });
    // 竖直方向：第 1 张贴底（左下），后面的依次向上错开，铺满 deck 的剩余高度
    const place = () => {
      const h = deck.clientHeight;
      const t = tiles[0] ? tiles[0].offsetHeight : 0;
      const rise = Math.max(0, h - t);
      tiles.forEach((tile, i) => {
        tile.style.bottom = (n > 1 ? (rise * i) / (n - 1) : 0).toFixed(2) + 'px';
      });
    };
    place();
    requestAnimationFrame(place);
    if (window.ResizeObserver) {
      const ro = new ResizeObserver(place);
      ro.observe(deck);
    }
    let cnt = pack.querySelector('.dgal__cnt');
    if (!cnt) {
      const t = btn.querySelector('.dgal__t');
      if (t) {
        cnt = document.createElement('span');
        cnt.className = 'dgal__cnt mono';
        t.appendChild(cnt);
      }
    }
    if (cnt) cnt.textContent = shots.length + ' 张';
  });

  // 全屏图册 DOM（全局唯一）
  const gal = document.createElement('div');
  gal.className = 'gal';
  gal.id = 'gal';
  gal.setAttribute('role', 'dialog');
  gal.setAttribute('aria-modal', 'true');
  gal.setAttribute('aria-labelledby', 'gal-title');
  gal.setAttribute('aria-hidden', 'true');
  gal.innerHTML = `
    <header class="gal__top">
      <span class="gal__brand mono"><i></i>SeeK / 展示图册</span>
      <div class="gal__topright">
        <span class="gal__hint mono">← → 切换 · ESC 关闭</span>
        <button class="gal__close" type="button" aria-label="关闭图册" data-cursor="关闭">✕</button>
      </div>
    </header>
    <div class="gal__body">
      <section class="gal__stage" aria-label="图片">
        <figure class="gal__frame">
          <img class="gal__img" alt="">
        </figure>
        <div class="gal__bar">
          <div class="gal__thumbs" role="group" aria-label="选择图片"></div>
          <div class="gal__navs">
            <span class="gal__count mono"></span>
            <button class="gal__nav gal__nav--prev" type="button" aria-label="上一张" data-cursor="上一张">←</button>
            <button class="gal__nav gal__nav--next" type="button" aria-label="下一张" data-cursor="下一张">→</button>
          </div>
        </div>
      </section>
      <section class="gal__panel">
        <p class="gal__eyebrow mono"></p>
        <h2 class="gal__title display" id="gal-title"></h2>
        <p class="gal__sub"></p>
        <div class="gal__rule" aria-hidden="true"></div>
        <div class="gal__copy">
          <p class="gal__kicker mono"></p>
          <h3 class="gal__cap"></h3>
          <div class="gal__text"></div>
        </div>
        <div class="gal__actions">
          <a class="gal__act mono" href="#" target="_blank" rel="noopener" data-cursor="打开"><span>GitHub 仓库</span><b>↗</b></a>
          <a class="gal__act mono" href="#" target="_blank" rel="noopener" data-cursor="打开"><span>网页展示版</span><b>↗</b></a>
        </div>
      </section>
    </div>`;
  document.body.appendChild(gal);

  const elEyebrow = gal.querySelector('.gal__eyebrow');
  const elTitle = gal.querySelector('.gal__title');
  const elSub = gal.querySelector('.gal__sub');
  const elRule = gal.querySelector('.gal__rule');
  const elKicker = gal.querySelector('.gal__kicker');
  const elCap = gal.querySelector('.gal__cap');
  const elText = gal.querySelector('.gal__text');
  const elActions = gal.querySelector('.gal__actions');
  const elRepo = elActions.children[0];
  const elDemo = elActions.children[1];
  const elClose = gal.querySelector('.gal__close');
  const elFrame = gal.querySelector('.gal__frame');
  const elImg = gal.querySelector('.gal__img');
  const elPrev = gal.querySelector('.gal__nav--prev');
  const elNext = gal.querySelector('.gal__nav--next');
  const elCount = gal.querySelector('.gal__count');
  const elThumbs = gal.querySelector('.gal__thumbs');

  let cur = { id: '', data: null, shots: [], idx: 0, label: '', lastFocus: null };
  let seq = 0;

  function cancelAnims(els) {
    els.forEach((el) => {
      if (el && el.getAnimations) el.getAnimations().forEach((a) => a.cancel());
    });
  }

  // 等当前图片解码完成再执行动画，避免动画里出现空白或旧图
  function whenImgReady(fn) {
    const token = ++seq;
    const run = () => requestAnimationFrame(() => { if (token === seq) fn(); });
    if (elImg.complete && elImg.naturalWidth) { run(); return; }
    elImg.addEventListener('load', run, { once: true });
    elImg.addEventListener('error', run, { once: true });
  }

  function panelParts() {
    return [elEyebrow, elTitle, elSub, elRule, elKicker, elCap, ...elText.children, elActions];
  }

  function contentParts() {
    return [elKicker, elCap, ...elText.children];
  }

  function revealPanel() {
    if (reduce) return;
    const parts = panelParts();
    cancelAnims(parts);
    parts.forEach((el, i) => {
      el.animate(
        [{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }],
        { duration: 720, delay: 160 + i * 55, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'both' }
      );
    });
  }

  function animateCopy(dir) {
    if (reduce) return;
    const parts = contentParts();
    cancelAnims(parts);
    parts.forEach((el, i) => {
      el.animate(
        [{ opacity: 0, transform: 'translateY(' + (dir > 0 ? 16 : -12) + 'px)' }, { opacity: 1, transform: 'none' }],
        { duration: 520, delay: i * 40, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'both' }
      );
    });
  }

  function animateImg(dir) {
    if (reduce) return;
    cancelAnims([elImg]);
    elImg.animate(
      [
        { opacity: 0, transform: 'translateX(' + (dir > 0 ? 28 : -28) + 'px) scale(1.012)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 560, easing: 'cubic-bezier(.16,1,.3,1)' }
    );
  }

  function render(idx, dir) {
    const { id, shots } = cur;
    if (!shots.length) return;
    cur.idx = idx;
    const s = shots[idx];
    elImg.src = SRC + id + '/' + s.f;
    elImg.alt = cur.label + ' · ' + s.cap;
    elKicker.textContent = '图 ' + pad(idx + 1) + ' / ' + pad(shots.length);
    elCap.textContent = s.cap;
    elText.innerHTML = '';
    (s.text || []).forEach((t) => {
      const p = document.createElement('p');
      p.textContent = t;
      elText.appendChild(p);
    });
    elCount.innerHTML = '<b>' + pad(idx + 1) + '</b> / ' + pad(shots.length);
    [...elThumbs.children].forEach((b, i) => {
      b.classList.toggle('is-active', i === idx);
      b.setAttribute('aria-current', i === idx ? 'true' : 'false');
    });
    const active = elThumbs.children[idx];
    if (active) {
      const left = active.offsetLeft - (elThumbs.clientWidth - active.offsetWidth) / 2;
      elThumbs.scrollTo({ left, behavior: reduce ? 'auto' : 'smooth' });
    }
    const next = shots[(idx + 1) % shots.length];
    if (next) { const pre = new Image(); pre.src = SRC + id + '/' + next.f; }
    whenImgReady(() => {
      if (dir) { animateImg(dir); animateCopy(dir); }
    });
  }

  function go(step) {
    if (!cur.shots.length) return;
    const n = cur.shots.length;
    const next = (cur.idx + step + n) % n;
    render(next, step > 0 ? 1 : -1);
  }

  function buildThumbs() {
    elThumbs.innerHTML = '';
    cur.shots.forEach((s, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', '查看第 ' + (i + 1) + ' 张：' + s.cap);
      b.setAttribute('data-cursor', '查看');
      const img = document.createElement('img');
      img.src = SRC + cur.id + '/' + s.f;
      img.alt = '';
      img.loading = 'lazy';
      b.appendChild(img);
      b.addEventListener('click', () => {
        if (i === cur.idx) return;
        render(i, i > cur.idx ? 1 : -1);
      });
      elThumbs.appendChild(b);
    });
  }

  // 从点击的缩略图位置展开到图册大图的 FLIP 过渡
  function flipIn(fromRect) {
    if (reduce) return;
    const to = elImg.getBoundingClientRect();
    if (!to.width || !to.height) return;
    const dx = fromRect.left - to.left;
    const dy = fromRect.top - to.top;
    const sx = fromRect.width / to.width;
    const sy = fromRect.height / to.height;
    cancelAnims([elImg]);
    elImg.animate(
      [
        { transformOrigin: '0 0', transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + sx + ',' + sy + ')', borderRadius: '10px' },
        { transformOrigin: '0 0', transform: 'translate(0,0) scale(1,1)', borderRadius: '10px' },
      ],
      { duration: 900, easing: 'cubic-bezier(.16,1,.3,1)' }
    );
  }

  // 打开/关闭时清掉上一个元素残留的自定义游标标签，避免气泡停在旧位置
  function resetCursor() {
    const c = document.querySelector('.cursor');
    if (!c) return;
    c.classList.remove('is-label');
    c.classList.add('is-link');
  }

  function open(gid, btn, ev) {
    if (gal.classList.contains('is-open')) return;
    const data = GALLERIES[gid];
    if (!data || !data.shots.length) return;
    const art = btn.closest('.detail');
    const numEl = art && art.querySelector('.detail__n');
    const num = numEl ? numEl.textContent.trim() : '';
    const en = (art && art.querySelector('h3 .en') ? art.querySelector('h3 .en').textContent : gid).trim();
    const cn = (art && art.querySelector('h3 .cn') ? art.querySelector('h3 .cn').textContent : '').trim();
    const srcEl = btn.querySelector('.dgal__shot img') || btn;
    const sr0 = srcEl.getBoundingClientRect();

    cur = { id: gid, data, shots: data.shots, idx: 0, label: cn || en, lastFocus: document.activeElement };
    elEyebrow.textContent = (num ? num + ' / ' + pad(cards.length) + ' · ' : '') + data.kicker;
    elTitle.textContent = en;
    elSub.textContent = cn;
    elRepo.href = data.repo;
    elDemo.href = data.demo;
    buildThumbs();
    render(0, 0);

    const usePoint = ev && ev.detail > 0;
    const cx = usePoint ? ev.clientX : sr0.left + sr0.width / 2;
    const cy = usePoint ? ev.clientY : sr0.top + sr0.height / 2;
    gal.style.setProperty('--gx', cx + 'px');
    gal.style.setProperty('--gy', cy + 'px');

    gal.classList.add('is-open');
    gal.setAttribute('aria-hidden', 'false');
    document.documentElement.classList.add('gal-lock');
    if (window.__seekLenis) window.__seekLenis.stop();
    elClose.focus({ preventScroll: true });
    resetCursor();

    const fromRect = (btn.querySelector('.dgal__shot img') || btn).getBoundingClientRect();
    requestAnimationFrame(revealPanel);
    whenImgReady(() => {
      if (cur.id !== gid) return;
      flipIn(fromRect);
    });
  }

  function close() {
    if (!gal.classList.contains('is-open')) return;
    gal.classList.remove('is-open');
    gal.setAttribute('aria-hidden', 'true');
    document.documentElement.classList.remove('gal-lock');
    if (window.__seekLenis) window.__seekLenis.start();
    if (cur.lastFocus && cur.lastFocus.focus) cur.lastFocus.focus({ preventScroll: true });
    resetCursor();
  }

  cards.forEach((btn) => btn.addEventListener('click', (e) => open(btn.dataset.gallery, btn, e)));
  elClose.addEventListener('click', close);
  elPrev.addEventListener('click', () => go(-1));
  elNext.addEventListener('click', () => go(1));

  // 触控左右滑动切换
  let tx = 0, ty = 0;
  elFrame.addEventListener('touchstart', (e) => {
    const t = e.touches[0];
    if (t) { tx = t.clientX; ty = t.clientY; }
  }, { passive: true });
  elFrame.addEventListener('touchend', (e) => {
    const t = e.changedTouches[0];
    if (!t) return;
    const dx = t.clientX - tx, dy = t.clientY - ty;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) go(dx < 0 ? 1 : -1);
  }, { passive: true });

  document.addEventListener('keydown', (e) => {
    if (!gal.classList.contains('is-open')) return;
    if (e.key === 'Escape') { close(); return; }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); return; }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); return; }
    if (e.key === 'Tab') {
      const f = [...gal.querySelectorAll('a[href], button')].filter((b) => b.getClientRects().length);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
