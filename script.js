// Read directly from the scrolling element so the progress fill updates on both
// down-scroll and up-scroll, including a fast drag on the browser scrollbar.
(() => {
  const fill = document.querySelector('.scroll-progress span');
  const page = document.scrollingElement || document.documentElement;
  let frame = 0;
  function sync() {
    frame = 0;
    const range = Math.max(0, page.scrollHeight - page.clientHeight);
    const fraction = range ? Math.max(0, Math.min(1, page.scrollTop / range)) : 0;
    fill.style.transform = `scaleX(${fraction})`;
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(sync);
  }
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', schedule, {passive:true});
  window.addEventListener('pageshow', schedule);
  const observer = new ResizeObserver(schedule);
  observer.observe(document.documentElement);
  observer.observe(document.body);
  document.fonts?.ready.then(schedule);
  schedule();
})();

const projectDetails = {
  jd: `<div class="section-kicker">02 / 京东 · 2025.03 — 2025.07</div>
    <h2 id="project-dialog-title">京东地勤 CRM · 拜访模块 · 陌生拜访建设</h2>
    <h3>工作概述</h3>
    <p>参与京东地勤 CRM 平台的陌生拜访功能<strong>从 0 到 1</strong>搭建，深入一线业务调研和痛点梳理，负责输出业务流程和具体产品功能设计，完成原型方案和 PRD 的撰写，协同研发测试团队实现产品功能，并参与产品推广过程，覆盖京东全业务的 BD。</p>
    <h3>项目背景</h3>
    <p>京东地勤 CRM 平台原有的产品能力未能覆盖 BD 线下陌生拜访的业务场景，原有功能设计与一线 BD 真实作业流程脱节，导致三个核心痛点：</p>
    <ul><li>陌生拜访场景无法标准化线上记录，BD 真实工作量无法量化。</li>
    <li>各业务陌生拜访作业的 BD 过程管控缺失。</li>
    <li>陌生拜访的拓店线索来源无法全链路溯源。</li></ul>
    <h3>核心工作</h3>
    <ol class="project-work-list">
    <li><strong>业务调研：</strong>京喜通、京东外卖、京东养车三大重点业务调研，梳理 BD 陌生拜访的工作流程与核心痛点，并提炼通用需求。</li>
    <li><strong>BD 陌拜能力搭建（App 端）：</strong>在京东地勤 CRM 平台 App 端，设计陌生拜访全流程，包括创建陌生拜访计划、录入拜访信息以及拜访历史记录，并打通线索模块记录线索信息，使线索来源全链路可追溯。</li>
    <li><strong>管理者陌拜看板搭建（PC 端）：</strong>在京东地勤 CRM 管理平台升级针对陌生拜访场景的管理看板，构建 BD 作业执行到管理侧监控的全流程线上闭环，支撑业务精细化运营。</li>
    <li><strong>产品推广与运营：</strong>产品上线后负责培训材料输出、BD 培训、使用答疑及数据监控，结合一线使用反馈持续定位产品使用阻塞点并推动优化；推广阶段推动产品日覆盖率由上线初期约 <strong>30% 提升至 70%–80%</strong>，提升 <strong>40–50 个百分点</strong>，并沉淀用户反馈及关联需求，支撑后续产品迭代。</li>
    </ol>
    <h3>项目成果</h3>
    <p class="result">系统全面推广使用后覆盖集团 <strong>3000 多名 BD</strong>，日均通过陌拜生成有效拓店线索 <strong>4000 条</strong>，实现陌生拜访从线下非标准作业向线上标准化流程迁移，既提升一线 BD 陌拜过程的可量化程度，解决了相应痛点，也帮助管理层实现拓客业务精细化管控。</p>`,
  aigc: `<div class="section-kicker">05 / 建筑学长 · 2026.04 — 2026.07</div>
    <h2 id="project-dialog-title">建筑 / 室内风格化模型训练</h2>
    <h3>工作概述</h3><p>负责建筑与室内赛道的风格化需求梳理、Prompt 设计及模型效果验证，基于 FLUX 训练并上线室内设计风格 LoRA 模型，沉淀可复用的训练流程。</p>
    <h3>项目背景</h3><p>面向建筑、室内与规划设计客户，建立特定风格的图像生成能力，为 C / B 端用户提供效果预览，降低决策成本与设计师工作量。</p>
    <h3>核心工作</h3><ul>
    <li><strong>需求与优先级：</strong>与业务团队沟通，梳理建筑及室内赛道的分析图、效果图风格化需求。</li>
    <li><strong>Prompt 与训练：</strong>针对建筑新中式、室内现代简约等风格设计测试 Prompt；基于 FLUX 底座独立训练 8 个室内设计风格 LoRA 模型。</li>
    <li><strong>验证与迭代：</strong>组织内部测试，收集反馈并优化模型效果。</li>
    <li><strong>流程与工具：</strong>将“需求分析 → Prompt 设计 → 模型训练 → 效果验证”形成 SOP；测试 GPT、Banana Pro 等工具在设计场景的效果，输出选型建议。</li></ul>
    <h3>项目成果</h3><p class="result">完成 Prompt 撰写与 <strong>8 个风格化模型上线</strong>，覆盖多个室内设计风格，并沉淀可复用的训练流程。</p>`,
  cmsMaterials: `<div class="section-kicker">03 / 百度 · CMS 平台</div>
    <h2 id="project-dialog-title">敏捷物料测试平台 · 从 0 到 1 搭建</h2>
    <h3>工作概述</h3><p>参与数字阅读业务平台的产品功能建设，与需求方深入沟通，挖掘业务需求，为运营效率负责，沉淀平台业务流程，分析从内容生产入库到分发再到收益结算的全链路，针对性进行优化。协调研发、测试、运营资源，把控项目开发进程，推动产品落地实施，并负责线上平台内容梳理及维护。</p>
    <h3>项目背景</h3><p>小说业务在开展内容运营时，经常需要根据书籍内容生产标题、推荐语、简介、封面提示词、图片及视频等物料。当前物料生产主要依赖运营人员手动选择书籍、编写或调整 Prompt、调用模型、整理生成结果，再将可用物料录入 CMS。</p>
    <h3>核心工作</h3><ol class="project-work-list">
    <li><strong>需求调研：</strong>梳理原 feed 及百家号物料的测试及生成链路，及运营侧的业务流程；发现原流程中物料的测试生产及上线分散在多平台，且运营无法独自完成测试、生产、审核及上线，需依赖研发测试提示词及大模型，导致整个工作流程较为繁琐，且效率较低，进而影响到物料的上线率及物料的质量。</li>
    <li><strong>业务流程梳理：</strong>通过梳理工作流程，得出工作流优化方案，进而设定平台测试审核及物料生产逻辑。</li>
    <li><strong>敏捷物料测试平台搭建：</strong>基于存量的 <strong>661 条提示词</strong>，定义归纳为九类分类体系；平台分别设置四个子页面：Prompt 管理、物料测试、质量审核、任务列表，分别用于对存量及新增的 Prompt 进行分类管理；依据 Prompt 类型及物料类型批量新建物料测试任务；运营侧便捷地进行模型生成质量的审核；方便查看任务状态及对任务进行开始、暂停、取消等操作。调研市面上的大模型，在衡量效果及成本后择优为该平台引入测试及生产用的大模型。</li>
    <li><strong>原型设计及文档撰写：</strong>利用 Codex 制作高质量可交互原型，降低需求评审时的沟通解释成本，并撰写相应的 PRD。</li>
    <li><strong>迭代优化：</strong>持续收集运营及研发的使用及开发意见，不断完善产品功能，并为后期 CMS 物料生产的融合平台做提前规划。</li></ol>
    <h3>项目成果</h3><p class="result">通过该平台，单批物料生产耗时降低 <strong>90%</strong>，单条审核耗时降低；同时平台减少了人员参与数量及人工操作环节数，使运营效率显著提升，优质物料产出量提升。</p>`,
  cmsInterstitial: `<div class="section-kicker">04 / 百度 · CMS 平台</div>
    <h2 id="project-dialog-title">插屏广告管理 V3</h2>
    <h3>工作概述</h3><p>旧机制广告类型与渠道混排，插屏广告频控分散各端，Android / iOS / 鸿蒙难以同步，运营缺少自助配置入口，只能提需研发改端上逻辑，调整成本高、时效差，同时用户侧也会因连续刷到插屏降低体验。插屏广告 V3 把广告频控与路由从端侧收口到服务端，由 CMS 统一配置、全渠道生效。</p>
    <h3>项目背景</h3><h4>需求目标</h4><p>CMS 支持配置广告类型优先级；按类型配整体频控；配各类型下渠道优先级；按渠道配独立频控；分配与频控收口服务端、全渠道生效；按 SID / 端 / 版本号 / 生效时间控范围；支持增删改复制与草稿；权限控制与操作留痕。</p>
    <h3>核心工作</h3><ol class="project-work-list">
    <li><strong>需求调研：</strong>旧机制下广告展示逻辑为品牌 &amp; 非标优先级大于信息流，占用的是信息流普插的展现，但非标强插场景使用的是普插的广告位和频控，会导致大促期间强插整体展现量级扩大，且用户容易同时刷到多个强插，对体验影响较大。因此 CMS 需支持配置广告类型及渠道优先级。</li>
    <li><strong>原型制作：</strong>CMS 插屏管理新增广告策略配置入口及页面；页面内支持各类型广告的基础频控、广告类型下各渠道的优先级配置与渠道频控；整合各预算主广告分配机制，广告优先级从预算主与广告位融合，改为先根据广告位区分优先级，再根据预算主区分优先级。支持增删改复制与草稿；权限控制与操作留痕。</li>
    <li><strong>迭代优化：</strong>通过新增出广告比例优化广告消耗速度，通过新增单设备当日最大次数保障单个用户避免被反复打扰，优化用户体验。</li></ol>
    <h3>项目成果</h3><p class="result">通过 <strong>5%</strong> 流量实验及放量 <strong>20%</strong> 试验验证后得出用户侧持平、商业侧持平。项目全量上线后，实验验证用户与商业核心指标双持平（charge <strong>0.00%</strong>）；在运营侧实现大促广告策略 CMS 自助配置、无需研发改端、全渠道生效，使插屏广告由端侧分散控制升级为服务端统一调度。</p>`,
  carpet: `<div class="section-kicker">01 / AI 先锋未来人才大赛 · 懂车帝命题赛道</div>
    <h2 id="project-dialog-title">CarPet Agent｜车宠</h2>
    <h3>项目概述</h3><p>CarPet Agent｜车宠是懂车帝 × 车友搭子参加 2026 AI 先锋未来人才大赛的 40 强方案。项目以真实车辆为载体，通过长期 Memory、场景理解与工具调用，持续理解车主及车辆，将一次购车关系延伸为覆盖用车全生命周期的个性化陪伴，核心是构建“越来越懂我和我的车”的长期汽车 AI Agent。</p>
    <h3>需求调研</h3><p>购车后需求分散于保养、出行、社区、活动与置换，现有 AI 偏通用问答，缺乏对具体人车的持续理解。用户需要透明可信的个性化判断、可管理的长期记忆，以及覆盖车辆全生命周期的主动陪伴服务。</p>
    <h3>核心工作</h3><p>构建 Vehicle Record 与 CarPet Memory 双数据资产；设计 Memory Evidence、数据分级及 Emergency Mode；打通“记忆—判断—真实行为—新记忆”飞轮；以真实任务和纪念章增强回访；形成用户成长与懂车帝业务双闭环；完成车辆领养至车辆档案的 MVP 及可交互 Demo。</p>
    <h3>项目成果</h3><p class="result">方案入围 2026 AI 先锋未来人才大赛<strong>全国 40 强</strong>。</p>`
};

// Both entry points use the full project text; only the preview is initially visible.
function getProjectContent(key) {
  const template = document.createElement('template');
  template.innerHTML = projectDetails[key];
  return template.content;
}

function renderProjectDisclosure(key, showTitle = true) {
  const source = getProjectContent(key);
  const title = source.querySelector('h2');
  const previewLabel = key === 'cmsInterstitial' ? '工作概述' : key === 'carpet' ? '项目概述' : '项目背景';
  const previewHeading = [...source.querySelectorAll('h3')].find(heading => heading.textContent === previewLabel);
  const previewText = [];
  for (let node = previewHeading.nextElementSibling; node && node.tagName !== 'H3'; node = node.nextElementSibling) {
    previewText.push(node.textContent.trim());
  }

  const details = document.createElement('details');
  details.className = 'project-disclosure';
  details.dataset.projectDetail = key;
  const summary = document.createElement('summary');
  summary.innerHTML = `<span class="project-disclosure-title"></span>
    <span class="project-disclosure-preview"><span class="project-preview-label"></span><span class="project-preview-copy"></span></span>
    <span class="project-disclosure-action"><span class="project-expand-label">展开完整内容</span><span class="project-collapse-label">收起详情</span><span class="project-disclosure-chevron" aria-hidden="true">↓</span></span>`;
  if (showTitle) summary.querySelector('.project-disclosure-title').textContent = title.textContent;
  else summary.querySelector('.project-disclosure-title').remove();
  summary.querySelector('.project-preview-label').textContent = previewLabel;
  summary.querySelector('.project-preview-copy').textContent = previewText.join('\n');

  source.querySelector('.section-kicker').remove();
  title.remove();
  // The internship's project list sits under an h3, so its section headings use h4.
  if (showTitle) {
    source.querySelectorAll('h3, h4').forEach(heading => {
      const nested = document.createElement(heading.tagName === 'H3' ? 'h4' : 'h5');
      nested.textContent = heading.textContent;
      heading.replaceWith(nested);
    });
  }
  const body = document.createElement('div');
  body.className = 'project-disclosure-body';
  body.append(source);
  details.append(summary, body);
  return details.outerHTML;
}

function renderProjectDialog(key) {
  const source = getProjectContent(key);
  return source.querySelector('.section-kicker').outerHTML + source.querySelector('h2').outerHTML + renderProjectDisclosure(key, false);
}

const projectDialog = document.querySelector('#project-dialog');
const projectBody = document.querySelector('#project-dialog-body');
document.querySelector('#project-track').addEventListener('click', event => {
  const button = event.target.closest('[data-project]');
  if (!button || !projectDetails[button.dataset.project]) return;
  projectBody.innerHTML = renderProjectDialog(button.dataset.project);
  projectDialog.showModal();
  projectDialog.scrollTop = 0;
});

// Internship details reuse the verified project descriptions where applicable.
const experienceDetails = {
  baidu: `<div class="section-kicker">百度 · 2026.08 — 2026.12</div>
    <h2 id="experience-dialog-title">产品经理 · 数字阅读业务平台</h2>
    <h3>工作概述</h3><p>参与数字阅读业务平台的产品功能建设，与需求方深入沟通，挖掘业务需求，为运营效率负责，沉淀平台业务流程，分析从内容生产入库到分发再到收益结算的全链路，针对性进行优化。协调研发、测试、运营资源，把控项目开发进程，推动产品落地实施，并负责线上平台内容梳理及维护。</p>
    <h3>项目经历</h3>
    ${renderProjectDisclosure('cmsMaterials')}
    ${renderProjectDisclosure('cmsInterstitial')}`,
  aigc: renderProjectDialog('aigc').replace('project-dialog-title', 'experience-dialog-title'),
  jd: renderProjectDialog('jd').replace('project-dialog-title', 'experience-dialog-title')
};
const experienceDialog = document.querySelector('#experience-dialog');
const experienceBody = document.querySelector('#experience-dialog-body');
let experienceOpener;
function openExperience(card) {
  const content = experienceDetails[card.dataset.experience];
  if (!content || experienceDialog.open) return;
  experienceOpener = card;
  experienceBody.innerHTML = content;
  experienceDialog.showModal();
  experienceDialog.scrollTop = 0;
}
document.querySelectorAll('[data-experience]').forEach(card => {
  card.addEventListener('click', () => openExperience(card));
  card.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openExperience(card);
    }
  });
});
experienceDialog.addEventListener('close', () => experienceOpener?.focus({ preventScroll: true }));

// Add real work in works.js; empty entries keep the labelled category placeholders.
const gallery = document.querySelector('#gallery');
const galleryDialog = document.querySelector('#gallery-dialog');
const galleryImage = galleryDialog.querySelector('img');
const galleryCaption = galleryDialog.querySelector('p');
(window.portfolioWorks || []).forEach((work, index) => {
  if (!work.src || !work.title) return;
  const button = document.createElement('button');
  button.className = 'gallery-item';
  button.type = 'button';
  button.setAttribute('aria-label', `查看作品：${work.title}`);
  const img = document.createElement('img');
  img.src = work.src;
  img.alt = work.alt || work.title;
  img.loading = 'lazy';
  const meta = document.createElement('span');
  meta.className = 'gallery-meta';
  meta.textContent = work.title;
  button.append(img, meta);
  const placeholder = gallery.querySelector('.work-placeholder');
  if (placeholder) placeholder.replaceWith(button); else gallery.append(button);
  button.addEventListener('click', () => {
    galleryImage.src = work.full || work.src;
    galleryImage.alt = work.alt || work.title;
    galleryCaption.textContent = [work.title, work.category, work.caption].filter(Boolean).join(' / ');
    galleryDialog.showModal();
  });
});

document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    const rect = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
  });
});
