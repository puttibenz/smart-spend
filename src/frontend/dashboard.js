/**
 * SmartSpend AI — Swiss Modernism 2.0 Dashboard Controller
 * Left-sidebar 5-tab SPA controller with URL hash routing (#overview, #heatmap,
 * #simulator, #transactions, #benchmarks), dual Light/Dark tokens, EN/TH i18n,
 * Chart.js monochrome+semantic visuals, 7x24 heatmap inspector, Live AI Predictor,
 * and full-page Model Benchmarks evaluation report.
 */

const VALID_TABS = ['overview', 'heatmap', 'simulator', 'transactions', 'benchmarks'];

const I18N = {
  en: {
    skipToMain: 'Skip to main content',
    brandSubtitle: 'Expense & Impulse Engine',
    apiOnline: 'API Online',
    navOverview: 'Overview',
    navHeatmap: 'Spending Heatmap',
    navSimulator: 'Live Predictor',
    navTransactions: 'Transactions',
    navBenchmarks: 'Model Benchmarks',

    overviewTitle: 'Spending Overview',
    overviewSubtitle: '12-month First-Jobber ledger · Jan 2025 – Jan 2026',
    viewBenchmarksLink: 'Audit Model Benchmarks →',

    kpiTotalSpendLabel: 'Total Spend',
    kpiTotalTxSuffix: 'transactions',
    kpiNeedsWantsLabel: 'Needs / Wants',
    kpiImpulseLabel: 'Impulse Spending',
    txUnitSuffix: 'tx',
    kpiNudgesLabel: 'Proactive Nudges',
    kpiNudgeRule: 'Threshold ≥ 70 pts',

    chartTrendTitle: 'Monthly Spending & Impulse Trends',
    chartTrendSubtitle: '12-month total spend vs impulse-flagged spending trajectory',
    legendTotalSpend: 'Total Spend',
    legendImpulseSpend: 'Impulse (Dashed)',

    chartDoughnutTitle: 'Needs vs Wants Ratio',
    chartDoughnutSubtitle: 'Hybrid behavioral classification across full ledger',
    labelNeedsShort: 'Needs',
    labelWantsShort: 'Wants',
    nwTakeaway: 'Baseline split overview',
    nwDetail: 'Discretionary Wants amplify late-night and payday impulse spending windows.',
    legendNeeds: 'Needs (Essential)',
    legendWants: 'Wants (Discretionary)',

    chartCategoryTitle: 'Category Allocation (Needs vs Wants)',
    chartCategorySubtitle: 'NLP spend split across 6 behavioral categories',
    catLedgerHeading: 'Interactive Category Ledger',
    catClickHint: 'Click a row to filter Transactions →',

    heatmapTitle: '7×24 Time-of-Day Spending Heatmap',
    heatmapSubtitle: 'Inspect hourly spend density & late-night impulse clusters (23:00–02:59).',
    heatmapLess: 'Less',
    heatmapMore: 'More',
    heatmapImpulseLegend: 'Late-Night Impulse',
    heatmapInspectorLoading: 'Loading hourly matrix...',
    heatmapHourCol: 'Day \\ Hr',
    inspectorSlotLabel: 'Selected Slot',
    inspectorWindowLabel: 'Window Status',
    inspectorSpend: 'Total Spend',
    inspectorTx: 'Transactions',
    inspectorImpulse: 'Impulse Flagged',
    inspectorLateNight: 'Late-Night Risk Window',
    inspectorNormalWindow: 'Regular Hours',
    hmKeyHint: 'Tip: Hover, click, or use Tab + Enter on any cell to inspect hourly spend and impulse counts.',

    simTitle: 'Live AI Predictor & Simulator',
    simSubtitle: 'Real-time inference with zero train-serve skew across NLP categorization, Needs/Wants, and dual v1/v2 impulse risk.',
    simPresetsLabel: 'Presets:',
    presetLateFood: 'Late GrabFood',
    presetLunch: 'Normal Lunch',
    presetShopee: 'Payday Shopee',
    simErrorTitle: 'Could not run prediction',
    simErrMerchant: 'Please enter a merchant name.',
    simErrAmount: 'Please enter a positive transaction amount greater than 0.',
    simErrDateTime: 'Please provide both a valid date and time.',

    labelMerchant: 'Merchant Name *',
    phMerchant: 'e.g. GrabFood Delivery, Shopee, 7-Eleven',
    labelMemo: 'Transaction Memo',
    phMemo: 'e.g. Late night pizza craving, Flash sale order',
    labelAmount: 'Amount (THB) *',
    labelDate: 'Date *',
    labelTime: 'Time *',
    btnRunInference: 'Run AI Inference',
    btnRunningInference: 'Running AI Inference...',

    outputTitle: 'Inference Output',
    outputReadyBadge: 'Ready for Input',
    outputEmptyTitle: 'Enter a transaction or pick a preset above',
    outputEmptyDesc: 'Returns predicted category, Needs vs Wants reasoning, and dual v1 Heuristic + v2 ML impulse risk scoring.',
    outputCatLabel: 'Predicted Category (NLP)',
    outputNwLabel: 'Needs vs Wants',
    outputV1Label: 'v1 Heuristic Score',
    outputV2Label: 'v2 ML Impulse Probability',
    kvLateNight: 'Late-Night Risk (23:00–02:59)',
    kvPayday: 'Payday Window (25th–28th)',
    kvWantsBonus: 'Wants Classification Bonus',
    kvAnomaly: 'Amount Z-Score Anomaly',
    ptsSuffix: 'pts',
    confPrefix: 'Confidence',
    needsLabelFull: 'Needs (Essential)',
    wantsLabelFull: 'Wants (Discretionary)',
    riskHigh: 'High Risk (Nudge)',
    riskModerate: 'Moderate Risk',
    riskLow: 'Low Risk',
    nudgeTriggeredTitle: 'Proactive Nudge Triggered',
    nudgeClearedTitle: 'Low Impulse Risk',
    nudgeTriggeredDesc: 'v1 score ({score}/100) meets threshold ≥ {thresh} with {prob}% v2 ML risk probability.',
    nudgeClearedDesc: 'v1 score ({score}/100) remains below the {thresh}-point Proactive Nudge threshold ({prob}% ML risk).',

    txTitle: 'Transaction Ledger',
    txSubtitle: 'Pre-scored transaction history with search, category, and Nudge alert filters.',
    phSearch: 'Search merchant or memo...',
    pillAllCategories: 'All Categories',
    labelNudgeOnly: 'Nudge Alerts Only (≥ 70)',
    btnResetFilters: 'Reset filters',
    thDateTime: 'Date / Time',
    thMerchant: 'Merchant & Memo',
    thCategory: 'Category',
    thTxCount: 'Tx',
    thShare: 'Share',
    thTotal: 'Total (THB)',
    thTag: 'Type',
    thAmount: 'Amount (THB)',
    thScore: 'Score',
    thNudge: 'Status',
    nudgeBadgeText: 'Nudge Alert',
    txEmptyTitle: 'No transactions matched your filters',
    txEmptyDesc: 'Try clearing the search box or switching categories.',
    pageWord: 'Page',
    btnPrev: 'Previous',
    btnNext: 'Next',

    benchmarksTitle: 'Model Evaluation & Benchmarks',
    benchmarksSubtitle: 'Phase 1 Thai/EN NLP categorization generalization and Phase 2 Needs/Wants + dual Impulse scoring audit.',
    benchmarksLoading: 'Loading evaluation metrics from API...',
    bmActiveCat: 'Active Categorizer',
    bmActiveImp: 'Active Impulse v2 Model',
    bmThresh: 'Nudge Alert Threshold',
    bmP1Heading: 'Phase 1 — Thai/EN Expense Categorization (662 Test Rows · 20% Unseen Merchants)',
    bmP1Seen: 'Seen Merchant Accuracy',
    bmP1Unseen: 'Unseen Merchant Accuracy',
    bmP1Gap: 'Generalization Gap',
    bmP2Heading: 'Phase 2 — Needs vs Wants & Dual Impulse Risk Scoring',
    bmTransparencyTitle: 'Methodological Transparency & Synthetic Data Notice',

    cat_food: 'Food',
    cat_shopping: 'Shopping',
    cat_bills: 'Bills',
    cat_transport: 'Transport',
    cat_entertainment: 'Entertainment',
    cat_other: 'Other'
  },
  th: {
    skipToMain: 'ข้ามไปยังเนื้อหาหลัก',
    brandSubtitle: 'วิเคราะห์รายจ่ายและความเสี่ยง Impulse',
    apiOnline: 'API พร้อมใช้งาน',
    navOverview: 'ภาพรวม (Overview)',
    navHeatmap: 'แผนที่ความร้อน (Heatmap)',
    navSimulator: 'จำลอง AI (Live Predictor)',
    navTransactions: 'รายการธุรกรรม',
    navBenchmarks: 'ผลประเมินโมเดล',

    overviewTitle: 'ภาพรวมการใช้จ่าย',
    overviewSubtitle: 'ข้อมูลพฤติกรรม First-Jobber 12 เดือน · ม.ค. 2025 – ม.ค. 2026',
    viewBenchmarksLink: 'ดูผลประเมินโมเดล Benchmark →',

    kpiTotalSpendLabel: 'ยอดใช้จ่ายรวม',
    kpiTotalTxSuffix: 'รายการ',
    kpiNeedsWantsLabel: 'สัดส่วน Needs / Wants',
    kpiImpulseLabel: 'ใช้จ่ายแบบ Impulse',
    txUnitSuffix: 'รายการ',
    kpiNudgesLabel: 'แจ้งเตือน Proactive Nudge',
    kpiNudgeRule: 'เกณฑ์คะแนน ≥ 70',

    chartTrendTitle: 'แนวโน้มรายเดือน vs ยอดใช้จ่าย Impulse',
    chartTrendSubtitle: 'เปรียบเทียบยอดใช้จ่ายรวมรายเดือนกับยอดที่เข้าข่ายความเสี่ยง Impulse',
    legendTotalSpend: 'ยอดใช้จ่ายรวม',
    legendImpulseSpend: 'ยอด Impulse (เส้นประ)',

    chartDoughnutTitle: 'สัดส่วน Needs vs Wants',
    chartDoughnutSubtitle: 'จำแนกรายจ่ายจำเป็นเทียบความต้องการระดับรายการ',
    labelNeedsShort: 'Needs',
    labelWantsShort: 'Wants',
    nwTakeaway: 'ภาพรวมสัดส่วนรายจ่าย',
    nwDetail: 'สัดส่วน Wants ที่สูงจะเพิ่มความอ่อนไหวต่อการใช้จ่ายรอบดึกและช่วงเงินเดือนออก',
    legendNeeds: 'Needs (สิ่งจำเป็น)',
    legendWants: 'Wants (ความต้องการ)',

    chartCategoryTitle: 'รายจ่ายแยกตามหมวดหมู่ (Needs vs Wants)',
    chartCategorySubtitle: 'กระจายรายจ่ายทั้ง 6 หมวดหมู่ที่จัดโดยโมเดล NLP',
    catLedgerHeading: 'ตารางสรุปหมวดหมู่ (คลิกเพื่อดูรายการ)',
    catClickHint: 'คลิกแถวเพื่อกรองหน้าธุรกรรม →',

    heatmapTitle: 'แผนที่ความร้อน 7×24 ชั่วโมง',
    heatmapSubtitle: 'วิเคราะห์ความหนาแน่นรายชั่วโมงและช่วงเสี่ยงรอบดึก (23:00–02:59 น.)',
    heatmapLess: 'น้อย',
    heatmapMore: 'มาก',
    heatmapImpulseLegend: 'ช่วงเสี่ยงรอบดึก',
    heatmapInspectorLoading: 'กำลังโหลดตารางเวลา 7×24...',
    heatmapHourCol: 'วัน \\ ชม.',
    inspectorSlotLabel: 'ช่วงเวลาที่เลือก',
    inspectorWindowLabel: 'สถานะช่วงเวลา',
    inspectorSpend: 'ยอดใช้จ่ายรวม',
    inspectorTx: 'จำนวนรายการ',
    inspectorImpulse: 'พบ Impulse',
    inspectorLateNight: 'ช่วงเสี่ยงรอบดึก',
    inspectorNormalWindow: 'ช่วงเวลาปกติ',
    hmKeyHint: 'คำแนะนำ: ชี้เมาส์ คลิก หรือกด Tab + Enter ที่ช่องเวลาใดก็ได้เพื่อดูรายละเอียด',

    simTitle: 'ระบบทำนายและจำลองความเสี่ยง AI แบบเรียลไทม์',
    simSubtitle: 'ทดสอบจัดหมวดหมู่ไทย/อังกฤษ และประเมินความเสี่ยง Impulse แบบ Hybrid v1/v2 จากไปป์ไลน์จริง',
    simPresetsLabel: 'ตัวอย่างด่วน:',
    presetLateFood: 'สั่งอาหารดึก GrabFood',
    presetLunch: 'ข้าวเที่ยงวันทำงาน',
    presetShopee: 'Shopee วันเงินเดือนออก',
    simErrorTitle: 'ไม่สามารถทำนายรายการได้',
    simErrMerchant: 'กรุณาระบุชื่อร้านค้า',
    simErrAmount: 'กรุณาระบุจำนวนเงินที่มากกว่า 0 บาท',
    simErrDateTime: 'กรุณาระบุทั้งวันที่และเวลาให้ครบถ้วน',

    labelMerchant: 'ชื่อร้านค้า *',
    phMerchant: 'เช่น GrabFood Delivery, Shopee, 7-Eleven',
    labelMemo: 'บันทึกช่วยจำ (Memo)',
    phMemo: 'เช่น สั่งพิซซ่ามื้อดึก, โปร Flash Sale',
    labelAmount: 'จำนวนเงิน (บาท) *',
    labelDate: 'วันที่ *',
    labelTime: 'เวลา *',
    btnRunInference: 'ประมวลผลด้วย AI',
    btnRunningInference: 'กำลังประมวลผลด้วย AI...',

    outputTitle: 'ผลลัพธ์การประมวลผล AI',
    outputReadyBadge: 'พร้อมรับข้อมูล',
    outputEmptyTitle: 'กรอกข้อมูลรายการหรือเลือกตัวอย่างด้านบนเพื่อทดสอบ',
    outputEmptyDesc: 'แสดงผลหมวดหมู่จากโมเดล NLP การแยก Needs vs Wants และคะแนนความเสี่ยง v1 + v2 ML',
    outputCatLabel: 'หมวดหมู่ที่ทำนายได้ (NLP)',
    outputNwLabel: 'ความจำเป็น (Needs vs Wants)',
    outputV1Label: 'คะแนนกฎเกณฑ์ v1',
    outputV2Label: 'ความน่าจะเป็น v2 ML',
    kvLateNight: 'ความเสี่ยงรอบดึก (23:00–02:59)',
    kvPayday: 'ช่วงวันเงินเดือนออก (25–28)',
    kvWantsBonus: 'คะแนนเพิ่มหมวด Wants',
    kvAnomaly: 'ความผิดปกติยอดเงิน (Z-Score)',
    ptsSuffix: 'คะแนน',
    confPrefix: 'ความมั่นใจ',
    needsLabelFull: 'Needs (สิ่งจำเป็น)',
    wantsLabelFull: 'Wants (ตามความต้องการ)',
    riskHigh: 'ความเสี่ยงสูง (Nudge)',
    riskModerate: 'ความเสี่ยงปานกลาง',
    riskLow: 'ความเสี่ยงต่ำ',
    nudgeTriggeredTitle: 'แจ้งเตือนสติ: Proactive Nudge ทำงาน',
    nudgeClearedTitle: 'ความเสี่ยงอยู่ในระดับปลอดภัย',
    nudgeTriggeredDesc: 'คะแนน v1 ({score}/100) ผ่านเกณฑ์แจ้งเตือน ≥ {thresh} และโมเดล v2 ML ประเมินความเสี่ยง {prob}%',
    nudgeClearedDesc: 'คะแนน v1 อยู่ที่ {score}/100 (ต่ำกว่าเกณฑ์แจ้งเตือน {thresh} คะแนน · ML {prob}%)',

    txTitle: 'ตารางรายการธุรกรรม',
    txSubtitle: 'รายการที่ผ่านการให้คะแนนความเสี่ยงแล้ว พร้อมค้นหาและกรองตามหมวดหมู่หรือ Nudge',
    phSearch: 'ค้นหาชื่อร้านค้า หรือบันทึกช่วยจำ...',
    pillAllCategories: 'ทุกหมวดหมู่',
    labelNudgeOnly: 'เฉพาะรายการแจ้งเตือน Nudge (≥ 70)',
    btnResetFilters: 'รีเซ็ตตัวกรอง',
    thDateTime: 'วัน / เวลา',
    thMerchant: 'ร้านค้าและบันทึกช่วยจำ',
    thCategory: 'หมวดหมู่',
    thTxCount: 'จำนวน',
    thShare: 'สัดส่วน',
    thTotal: 'ยอดรวม (บาท)',
    thTag: 'ประเภท',
    thAmount: 'จำนวนเงิน (บาท)',
    thScore: 'คะแนน',
    thNudge: 'สถานะ',
    nudgeBadgeText: 'แจ้งเตือน Nudge',
    txEmptyTitle: 'ไม่พบรายการธุรกรรมที่ตรงกับเงื่อนไข',
    txEmptyDesc: 'ลองล้างคำค้นหาหรือเปลี่ยนตัวกรองหมวดหมู่',
    pageWord: 'หน้า',
    btnPrev: 'ก่อนหน้า',
    btnNext: 'ถัดไป',

    benchmarksTitle: 'รายงานประเมินประสิทธิภาพโมเดล',
    benchmarksSubtitle: 'ผลทดสอบ Phase 1 การจัดหมวดหมู่ไทย/อังกฤษ และ Phase 2 การประเมิน Needs/Wants + Impulse Risk',
    benchmarksLoading: 'กำลังโหลดผลประเมินโมเดลจาก API...',
    bmActiveCat: 'โมเดลจัดหมวดหมู่ปัจจุบัน',
    bmActiveImp: 'โมเดลทำนาย Impulse v2',
    bmThresh: 'เกณฑ์แจ้งเตือน Nudge',
    bmP1Heading: 'Phase 1 — การจัดหมวดหมู่ภาษาไทย/อังกฤษ (ชุดทดสอบ 662 รายการ · 20% ร้านค้าใหม่)',
    bmP1Seen: 'ความแม่นยำร้านค้าเคยเห็น',
    bmP1Unseen: 'ความแม่นยำร้านค้าใหม่ (Unseen)',
    bmP1Gap: 'ช่องว่าง Generalization',
    bmP2Heading: 'Phase 2 — Needs vs Wants และ Impulse Risk Scoring (v1 vs v2 ML)',
    bmTransparencyTitle: 'คำชี้แจงเรื่องชุดข้อมูลจำลอง (Methodological Transparency)',

    cat_food: 'อาหาร',
    cat_shopping: 'ช้อปปิ้ง',
    cat_bills: 'บิลและสาธารณูปโภค',
    cat_transport: 'เดินทาง',
    cat_entertainment: 'บันเทิง',
    cat_other: 'อื่นๆ'
  }
};

const PRESETS = {
  'late-food': {
    merchant: 'GrabFood Delivery',
    memo: 'สั่งพิซซ่ามื้อดึกหิวมากหลังเที่ยงคืน',
    amount: '450.00',
    date: '2025-01-26',
    time: '23:45'
  },
  'lunch': {
    merchant: 'ร้านก๋วยเตี๋ยวป้าเพ็ญ',
    memo: 'ข้าวเที่ยงวันทำงาน',
    amount: '65.00',
    date: '2025-02-10',
    time: '12:15'
  },
  'shopee-payday': {
    merchant: 'Shopee Official Store',
    memo: 'กดสั่งรองเท้าผ้าใบโปร Flash Sale',
    amount: '2150.00',
    date: '2025-01-27',
    time: '14:30'
  }
};

const appState = {
  lang: 'en',
  theme: 'light',
  activeTab: 'overview',
  chartsDirty: true,
  nudgeThreshold: 70,
  currentPage: 0,
  pageSize: 25,
  totalCount: 0,
  filteredCount: 0,
  selectedCategory: 'all',
  searchQuery: '',
  isNudgeOnly: false,
  summaryData: null,
  heatmapData: null,
  selectedHeatmapCell: null,
  transactionsData: null,
  metricsData: null,
  lastPrediction: null,
  charts: {}
};

document.addEventListener('DOMContentLoaded', async () => {
  initPreferences();
  setupEventListeners();
  applyLanguage();
  const initialTab = resolveTabFromHash();
  switchTab(initialTab, false);
  await initializeDashboard();
});

function t(key) {
  const dict = I18N[appState.lang] || I18N.en;
  return dict[key] !== undefined ? dict[key] : key;
}

function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getThemeTokens() {
  const s = getComputedStyle(document.documentElement);
  const v = (name, fallback) => s.getPropertyValue(name).trim() || fallback;
  return {
    textPrimary: v('--text-primary', '#09090b'),
    textSecondary: v('--text-secondary', '#52525b'),
    textMuted: v('--text-muted', '#71717a'),
    hairline: v('--hairline', '#e4e4e7'),
    bgSubtle: v('--bg-subtle', '#f4f4f5'),
    ctaBg: v('--cta-bg', '#09090b'),
    ctaText: v('--cta-text', '#ffffff'),
    needs: v('--semantic-needs', '#059669'),
    needsText: v('--semantic-needs-text', '#047857'),
    needsSoft: v('--semantic-needs-soft', 'rgba(5, 150, 105, 0.08)'),
    wants: v('--semantic-wants', '#dc2626'),
    wantsText: v('--semantic-wants-text', '#b91c1c'),
    wantsSoft: v('--semantic-wants-soft', 'rgba(220, 38, 38, 0.08)'),
    chartTotal: v('--chart-total', '#09090b'),
    chartTotalFill: v('--chart-total-fill', 'rgba(9, 9, 11, 0.05)'),
    chartImpulse: v('--chart-impulse', '#dc2626'),
    chartImpulseFill: v('--chart-impulse-fill', 'rgba(220, 38, 38, 0.06)'),
    chartGrid: v('--chart-grid', '#f4f4f5'),
    chartTick: v('--chart-tick', '#71717a'),
    chartBorder: v('--chart-border', '#ffffff'),
    tooltipBg: v('--tooltip-bg', '#09090b'),
    tooltipText: v('--tooltip-text', '#ffffff'),
    hm0: v('--hm-0', '#f4f4f5'),
    hm1: v('--hm-1', '#bbf7d0'),
    hm2: v('--hm-2', '#4ade80'),
    hm3: v('--hm-3', '#16a34a'),
    hm4: v('--hm-4', '#14532d'),
    hmImpulseBorder: v('--hm-impulse-border', '#dc2626')
  };
}

function resolveTabFromHash() {
  const hash = (window.location.hash || '').replace('#', '').toLowerCase();
  return VALID_TABS.includes(hash) ? hash : 'overview';
}

function switchTab(tabId, updateHash = true) {
  const target = VALID_TABS.includes(tabId) ? tabId : 'overview';
  appState.activeTab = target;

  VALID_TABS.forEach((id) => {
    const panel = document.getElementById(`panel-${id}`);
    if (panel) panel.classList.toggle('hidden', id !== target);
  });

  document.querySelectorAll('[role="tab"][data-tab]').forEach((btn) => {
    const isActive = btn.getAttribute('data-tab') === target;
    btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
  });

  if (updateHash && window.location.hash !== `#${target}`) {
    window.history.pushState(null, '', `#${target}`);
  }

  if (target === 'overview' && appState.summaryData) {
    requestAnimationFrame(() => {
      if (appState.chartsDirty) {
        renderOverviewCharts(appState.summaryData);
      } else {
        Object.values(appState.charts).forEach((chart) => {
          if (chart && typeof chart.resize === 'function') chart.resize();
        });
      }
    });
  }
}

function initPreferences() {
  try {
    const savedTheme = localStorage.getItem('smartspend-theme');
    appState.theme = savedTheme === 'dark' ? 'dark' : 'light';
    const savedLang = localStorage.getItem('smartspend-lang');
    appState.lang = savedLang === 'th' ? 'th' : 'en';
  } catch (e) {
    appState.theme = 'light';
    appState.lang = 'en';
  }
  syncThemeUI();
}

function syncThemeUI() {
  const isDark = appState.theme === 'dark';
  document.documentElement.classList.toggle('dark', isDark);
  ['icon-sun', 'icon-sun-mob'].forEach((id) => document.getElementById(id)?.classList.toggle('hidden', !isDark));
  ['icon-moon', 'icon-moon-mob'].forEach((id) => document.getElementById(id)?.classList.toggle('hidden', isDark));
}

function toggleTheme() {
  appState.theme = appState.theme === 'dark' ? 'light' : 'dark';
  try {
    localStorage.setItem('smartspend-theme', appState.theme);
  } catch (e) {}
  syncThemeUI();
  reRenderVisuals();
}

function syncLanguageButtons() {
  document.querySelectorAll('[data-lang]').forEach((btn) => {
    const active = btn.getAttribute('data-lang') === appState.lang;
    btn.style.backgroundColor = active ? 'var(--cta-bg)' : 'transparent';
    btn.style.color = active ? 'var(--cta-text)' : 'var(--text-secondary)';
  });
}

function setLanguage(lang) {
  appState.lang = lang === 'th' ? 'th' : 'en';
  try {
    localStorage.setItem('smartspend-lang', appState.lang);
  } catch (e) {}
  applyLanguage();
  reRenderVisuals();
}

function applyLanguage() {
  document.documentElement.lang = appState.lang === 'th' ? 'th' : 'en';
  syncLanguageButtons();

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const val = t(key);
    if (val) el.textContent = val;
  });

  document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
    const key = el.getAttribute('data-i18n-ph');
    const val = t(key);
    if (val) el.placeholder = val;
  });

  updateSidebarStatusText();
}

function updateSidebarStatusText() {
  const el = document.getElementById('sidebar-status-text');
  if (!el) return;
  const rowsText = appState.totalCount ? appState.totalCount.toLocaleString() : '1,646';
  const unit = appState.lang === 'th' ? 'รายการ' : 'rows';
  el.textContent = `${t('apiOnline')} · ${rowsText} ${unit}`;
}

function reRenderVisuals() {
  appState.chartsDirty = true;
  if (appState.summaryData) renderSummaryDOM(appState.summaryData);
  if (appState.heatmapData) renderHeatmap(appState.heatmapData);
  if (appState.transactionsData) renderTransactionsTable(appState.transactionsData);
  if (appState.lastPrediction) renderPredictionResult(appState.lastPrediction);
  if (appState.metricsData) renderBenchmarksBody(appState.metricsData);
}

function setupEventListeners() {
  // Primary sidebar + mobile underline tabs
  document.querySelectorAll('[role="tab"][data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab'), true));
  });

  // Inline cross-tab jump triggers
  document.querySelectorAll('[data-tab-jump]').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab-jump'), true));
  });

  window.addEventListener('hashchange', () => {
    switchTab(resolveTabFromHash(), false);
  });

  // Theme & Language & Refresh controls (desktop + mobile)
  document.getElementById('btn-theme-toggle')?.addEventListener('click', toggleTheme);
  document.getElementById('btn-theme-toggle-mob')?.addEventListener('click', toggleTheme);
  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.getAttribute('data-lang')));
  });
  document.getElementById('btn-refresh')?.addEventListener('click', initializeDashboard);
  document.getElementById('btn-refresh-mob')?.addEventListener('click', initializeDashboard);

  // Live Predictor presets
  Object.entries({
    'preset-late-food': 'late-food',
    'preset-lunch': 'lunch',
    'preset-shopee': 'shopee-payday'
  }).forEach(([btnId, presetKey]) => {
    document.getElementById(btnId)?.addEventListener('click', () => {
      const p = PRESETS[presetKey];
      document.getElementById('input-merchant').value = p.merchant;
      document.getElementById('input-memo').value = p.memo;
      document.getElementById('input-amount').value = p.amount;
      document.getElementById('input-date').value = p.date;
      document.getElementById('input-time').value = p.time;
      hidePredictError();
    });
  });

  document.getElementById('live-predict-form')?.addEventListener('submit', handleLivePrediction);

  // Transactions filters
  const searchInput = document.getElementById('filter-search');
  const clearBtn = document.getElementById('btn-clear-search');
  let searchTimer;

  searchInput?.addEventListener('input', (e) => {
    const val = e.target.value;
    clearBtn?.classList.toggle('hidden', !val.trim());
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      appState.searchQuery = val;
      appState.currentPage = 0;
      syncResetButton();
      loadTransactions();
    }, 300);
  });

  clearBtn?.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';
    clearBtn.classList.add('hidden');
    appState.searchQuery = '';
    appState.currentPage = 0;
    syncResetButton();
    loadTransactions();
  });

  document.getElementById('filter-category')?.addEventListener('change', (e) => {
    selectCategoryFilter(e.target.value, false);
  });

  document.getElementById('filter-nudge-only')?.addEventListener('change', (e) => {
    appState.isNudgeOnly = e.target.checked;
    appState.currentPage = 0;
    syncResetButton();
    loadTransactions();
  });

  document.getElementById('btn-reset-filters')?.addEventListener('click', resetTransactionFilters);

  document.getElementById('btn-prev-page')?.addEventListener('click', () => {
    if (appState.currentPage > 0) {
      appState.currentPage--;
      loadTransactions();
    }
  });

  document.getElementById('btn-next-page')?.addEventListener('click', () => {
    const maxPage = Math.max(0, Math.ceil(appState.filteredCount / appState.pageSize) - 1);
    if (appState.currentPage < maxPage) {
      appState.currentPage++;
      loadTransactions();
    }
  });
}

async function initializeDashboard() {
  try {
    await Promise.all([
      loadMetricsConfig(),
      loadSummary(),
      loadHeatmap(),
      loadTransactions()
    ]);
    updateSidebarStatusText();
  } catch (err) {
    console.error('Initialization failed:', err);
  }
}

async function loadMetricsConfig() {
  try {
    const res = await fetch('/api/metrics');
    if (!res.ok) return;
    const data = await res.json();
    appState.metricsData = data;
    if (typeof data.nudge_threshold === 'number') {
      appState.nudgeThreshold = data.nudge_threshold;
    }
    renderBenchmarksBody(data);
  } catch (e) {
    console.warn('Could not load metrics config:', e);
  }
}

async function loadSummary() {
  const res = await fetch('/api/summary');
  if (!res.ok) return;
  const data = await res.json();
  appState.summaryData = data;
  appState.totalCount = data.total_transactions || appState.totalCount;
  renderSummaryDOM(data);
}

function renderSummaryDOM(data) {
  const fmtTHB = (val) => `฿${Number(val).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  document.getElementById('kpi-total-spend').textContent = fmtTHB(data.total_spend);
  document.getElementById('kpi-total-tx').textContent = data.total_transactions.toLocaleString();
  document.getElementById('kpi-needs-pct').textContent = `${data.needs_percentage}%`;
  document.getElementById('kpi-wants-pct').textContent = `${data.wants_percentage}%`;

  const needsBar = document.getElementById('kpi-needs-bar');
  const wantsBar = document.getElementById('kpi-wants-bar');
  if (needsBar) needsBar.style.width = `${data.needs_percentage}%`;
  if (wantsBar) wantsBar.style.width = `${data.wants_percentage}%`;

  document.getElementById('kpi-impulse-amount').textContent = fmtTHB(data.impulse_spending_amount);
  document.getElementById('kpi-impulse-pct').textContent = `${data.impulse_spending_percentage}%`;
  document.getElementById('kpi-impulse-count').textContent = data.impulse_transactions_count.toLocaleString();
  document.getElementById('kpi-nudge-count').textContent = data.nudge_alerts_count.toLocaleString();

  document.getElementById('center-wants-pct').textContent = `${data.wants_percentage}%`;
  document.getElementById('legend-needs-amount').textContent = `${fmtTHB(data.needs_amount)} (${data.needs_percentage}%)`;
  document.getElementById('legend-wants-amount').textContent = `${fmtTHB(data.wants_amount)} (${data.wants_percentage}%)`;

  renderCategoryLedgerTable(data.category_breakdown);

  if (appState.activeTab === 'overview') {
    renderOverviewCharts(data);
  } else {
    appState.chartsDirty = true;
  }
}

function renderOverviewCharts(data) {
  renderNeedsWantsChart(data.needs_amount, data.wants_amount);
  renderMonthlyTrendChart(data.monthly_trend);
  renderCategoryBreakdownChart(data.category_breakdown);
  appState.chartsDirty = false;
}

function renderNeedsWantsChart(needsAmt, wantsAmt) {
  const canvas = document.getElementById('chart-needs-wants');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const tokens = getThemeTokens();
  if (appState.charts.needsWants) appState.charts.needsWants.destroy();

  appState.charts.needsWants = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: [t('labelNeedsShort'), t('labelWantsShort')],
      datasets: [{
        data: [needsAmt, wantsAmt],
        backgroundColor: [tokens.needs, tokens.wants],
        borderColor: tokens.chartBorder,
        borderWidth: 2,
        hoverOffset: 4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      cutout: '76%',
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: tokens.tooltipBg,
          titleColor: tokens.tooltipText,
          bodyColor: tokens.tooltipText,
          padding: 10,
          cornerRadius: 6,
          callbacks: {
            label: (ctxItem) => {
              const val = ctxItem.raw;
              const total = needsAmt + wantsAmt;
              const pct = total > 0 ? ((val / total) * 100).toFixed(1) : '0.0';
              return ` ${ctxItem.label}: ฿${val.toLocaleString()} (${pct}%)`;
            }
          }
        }
      }
    }
  });
}

function renderMonthlyTrendChart(monthlyTrends) {
  const canvas = document.getElementById('chart-monthly-trend');
  if (!canvas || !monthlyTrends) return;
  const ctx = canvas.getContext('2d');
  const tokens = getThemeTokens();
  if (appState.charts.monthlyTrend) appState.charts.monthlyTrend.destroy();

  const labels = monthlyTrends.map(m => m.month);
  const totalAmounts = monthlyTrends.map(m => m.total_amount);
  const impulseAmounts = monthlyTrends.map(m => m.impulse_amount);

  appState.charts.monthlyTrend = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: t('legendTotalSpend'),
          data: totalAmounts,
          borderColor: tokens.chartTotal,
          backgroundColor: tokens.chartTotalFill,
          fill: true,
          tension: 0.28,
          borderWidth: 2,
          pointStyle: 'circle',
          pointRadius: 3,
          pointBackgroundColor: tokens.chartTotal
        },
        {
          label: t('legendImpulseSpend'),
          data: impulseAmounts,
          borderColor: tokens.chartImpulse,
          backgroundColor: tokens.chartImpulseFill,
          borderDash: [5, 4],
          fill: true,
          tension: 0.28,
          borderWidth: 1.8,
          pointStyle: 'rectRot',
          pointRadius: 3.5,
          pointBackgroundColor: tokens.chartImpulse
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      scales: {
        x: {
          grid: { display: false },
          border: { color: tokens.hairline },
          ticks: { color: tokens.chartTick, font: { size: 11, family: 'JetBrains Mono' } }
        },
        y: {
          grid: { color: tokens.chartGrid },
          border: { display: false },
          ticks: {
            color: tokens.chartTick,
            font: { size: 11, family: 'JetBrains Mono' },
            callback: value => `฿${(value / 1000).toFixed(0)}k`
          }
        }
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          mode: 'index',
          intersect: false,
          backgroundColor: tokens.tooltipBg,
          titleColor: tokens.tooltipText,
          bodyColor: tokens.tooltipText,
          padding: 10,
          cornerRadius: 6,
          callbacks: {
            label: ctxItem => ` ${ctxItem.dataset.label}: ฿${Number(ctxItem.raw).toLocaleString('en-US', { minimumFractionDigits: 2 })}`
          }
        }
      }
    }
  });
}

function getSortedCategories(categoryBreakdown) {
  return Object.entries(categoryBreakdown).sort((a, b) => b[1].total_amount - a[1].total_amount);
}

function getCategoryLabel(catKey) {
  return t(`cat_${catKey.toLowerCase()}`) || catKey;
}

function renderCategoryBreakdownChart(categoryBreakdown) {
  const canvas = document.getElementById('chart-category-breakdown');
  if (!canvas || !categoryBreakdown) return;
  const ctx = canvas.getContext('2d');
  const tokens = getThemeTokens();
  if (appState.charts.categoryBreakdown) appState.charts.categoryBreakdown.destroy();

  const sorted = getSortedCategories(categoryBreakdown);
  const labels = sorted.map(([key]) => getCategoryLabel(key));
  const needsSeries = sorted.map(([, stat]) => stat.needs_amount);
  const wantsSeries = sorted.map(([, stat]) => stat.wants_amount);

  appState.charts.categoryBreakdown = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        {
          label: t('labelNeedsShort'),
          data: needsSeries,
          backgroundColor: tokens.needs,
          borderRadius: 2,
          barPercentage: 0.62
        },
        {
          label: t('labelWantsShort'),
          data: wantsSeries,
          backgroundColor: tokens.wants,
          borderRadius: 2,
          barPercentage: 0.62
        }
      ]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      scales: {
        x: {
          stacked: true,
          grid: { color: tokens.chartGrid },
          border: { display: false },
          ticks: {
            color: tokens.chartTick,
            font: { size: 11, family: 'JetBrains Mono' },
            callback: value => `฿${(value / 1000).toFixed(0)}k`
          }
        },
        y: {
          stacked: true,
          grid: { display: false },
          border: { color: tokens.hairline },
          ticks: { color: tokens.textPrimary, font: { size: 12, weight: '500' } }
        }
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: tokens.tooltipBg,
          titleColor: tokens.tooltipText,
          bodyColor: tokens.tooltipText,
          padding: 10,
          cornerRadius: 6,
          callbacks: {
            afterBody: (items) => {
              if (!items.length) return '';
              const [, stat] = sorted[items[0].dataIndex];
              return `\nTotal: ฿${stat.total_amount.toLocaleString()} (${stat.percentage_of_total}% · ${stat.transaction_count} ${t('txUnitSuffix')})`;
            },
            label: ctxItem => ` ${ctxItem.dataset.label}: ฿${ctxItem.raw.toLocaleString()}`
          }
        }
      }
    }
  });
}

function renderCategoryLedgerTable(categoryBreakdown) {
  const tbody = document.getElementById('category-ledger-body');
  if (!tbody || !categoryBreakdown) return;

  const sorted = getSortedCategories(categoryBreakdown);
  tbody.innerHTML = sorted.map(([key, stat]) => {
    const label = escapeHtml(getCategoryLabel(key));
    return `
      <tr data-jump-cat="${escapeHtml(key)}" tabindex="0" role="button"
          class="ss-row-hover cursor-pointer transition-colors ss-hairline"
          aria-label="Filter transactions by ${label}">
        <td class="py-2 pr-3 font-medium">${label}</td>
        <td class="py-2 px-3 text-right tabular-nums" style="color: var(--text-secondary);">${stat.transaction_count}</td>
        <td class="py-2 px-3 text-right tabular-nums" style="color: var(--text-secondary);">${stat.percentage_of_total.toFixed(2)}%</td>
        <td class="py-2 pl-3 text-right tabular-nums font-medium">฿${stat.total_amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
      </tr>
    `;
  }).join('');

  tbody.querySelectorAll('tr[data-jump-cat]').forEach((row) => {
    const jump = () => {
      const cat = row.getAttribute('data-jump-cat');
      selectCategoryFilter(cat, false);
      switchTab('transactions', true);
    };
    row.addEventListener('click', jump);
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        jump();
      }
    });
  });
}

function selectCategoryFilter(cat, switchToTx) {
  appState.selectedCategory = cat;
  appState.currentPage = 0;

  const selectEl = document.getElementById('filter-category');
  if (selectEl) selectEl.value = cat;

  syncResetButton();
  loadTransactions();

  if (switchToTx) switchTab('transactions', true);
}

function formatDayName(rawDayStr) {
  if (!rawDayStr) return '';
  if (appState.lang === 'th') {
    return rawDayStr.split(' (')[0].trim();
  }
  const match = rawDayStr.match(/\(([^)]+)\)/);
  return match ? match[1] : rawDayStr;
}

async function loadHeatmap() {
  const res = await fetch('/api/heatmap');
  if (!res.ok) return;
  const data = await res.json();
  appState.heatmapData = data;

  if (!appState.selectedHeatmapCell && data.matrix) {
    let bestD = 0;
    let bestH = 23;
    let bestScore = -1;
    for (let d = 0; d < 7; d++) {
      for (let h = 0; h < 24; h++) {
        const cell = data.matrix[d][h];
        const score = (cell.is_late_night ? cell.impulse_count * 100000 : 0) + cell.total_amount;
        if (score > bestScore) {
          bestScore = score;
          bestD = d;
          bestH = h;
        }
      }
    }
    appState.selectedHeatmapCell = { d: bestD, h: bestH };
  }

  renderHeatmap(data);
}

function renderHeatmap(data) {
  const container = document.getElementById('heatmap-container');
  if (!container) return;

  const tokens = getThemeTokens();
  const days = data.days;
  const matrix = data.matrix;
  const maxAmt = data.max_amount_cell || 1;
  const selected = appState.selectedHeatmapCell || { d: 0, h: 23 };

  let html = `<div class="min-w-[680px] p-1 grid grid-cols-[72px_repeat(24,minmax(0,1fr))] gap-1 text-center text-xs">`;
  html += `<div class="py-1 font-medium text-left" style="color: var(--text-muted);">${t('heatmapHourCol')}</div>`;

  for (let h = 0; h < 24; h++) {
    const isLate = (h >= 23 || h <= 2);
    html += `
      <div class="py-1 tabular-nums font-medium"
           style="${isLate ? `color: ${tokens.wantsText};` : `color: var(--text-muted);`}">
        ${h % 2 === 0 || isLate ? String(h).padStart(2, '0') : ''}
      </div>
    `;
  }

  for (let d = 0; d < 7; d++) {
    const dayLabel = formatDayName(days[d]);
    html += `<div class="text-left font-medium py-1.5 pr-2 truncate">${escapeHtml(dayLabel)}</div>`;

    for (let h = 0; h < 24; h++) {
      const cell = matrix[d][h];
      const amt = cell.total_amount;
      const count = cell.transaction_count;
      const imp = cell.impulse_count;
      const isLate = cell.is_late_night;

      let bgColor = tokens.hm0;
      if (amt > 0) {
        const ratio = amt / maxAmt;
        if (ratio > 0.7) bgColor = tokens.hm4;
        else if (ratio > 0.45) bgColor = tokens.hm3;
        else if (ratio > 0.2) bgColor = tokens.hm2;
        else bgColor = tokens.hm1;
      }

      const isSelected = selected.d === d && selected.h === h;
      const borderStyle = isLate ? `border: 1.5px solid ${tokens.hmImpulseBorder};` : '';
      const ariaLabel = `${dayLabel} ${String(h).padStart(2, '0')}:00 — ฿${amt.toLocaleString()}, ${count} ${t('txUnitSuffix')}, ${imp} impulse`;

      html += `
        <button type="button"
                class="hm-cell relative h-6 w-full cursor-pointer flex items-center justify-center"
                data-day="${d}"
                data-hour="${h}"
                aria-pressed="${isSelected ? 'true' : 'false'}"
                aria-label="${escapeHtml(ariaLabel)}"
                style="background-color: ${bgColor}; ${borderStyle}">
          ${(imp > 0 && isLate) ? `<span class="w-1.5 h-1.5 rounded-full" style="background-color: ${tokens.wants};" aria-hidden="true"></span>` : ''}
        </button>
      `;
    }
  }

  html += `</div>`;
  container.innerHTML = html;

  const updateInspectorFromCell = (dIdx, hIdx, updatePressed) => {
    appState.selectedHeatmapCell = { d: dIdx, h: hIdx };
    if (updatePressed) {
      container.querySelectorAll('.hm-cell[aria-pressed="true"]').forEach(el => el.setAttribute('aria-pressed', 'false'));
      const target = container.querySelector(`.hm-cell[data-day="${dIdx}"][data-hour="${hIdx}"]`);
      if (target) target.setAttribute('aria-pressed', 'true');
    }
    renderHeatmapInspector(data.days[dIdx], hIdx, data.matrix[dIdx][hIdx]);
  };

  container.querySelectorAll('.hm-cell').forEach((btn) => {
    const dIdx = parseInt(btn.dataset.day, 10);
    const hIdx = parseInt(btn.dataset.hour, 10);
    btn.addEventListener('click', () => updateInspectorFromCell(dIdx, hIdx, true));
    btn.addEventListener('mouseenter', () => renderHeatmapInspector(data.days[dIdx], hIdx, data.matrix[dIdx][hIdx]));
    btn.addEventListener('focus', () => updateInspectorFromCell(dIdx, hIdx, false));
  });

  renderHeatmapInspector(days[selected.d], selected.h, matrix[selected.d][selected.h]);
}

function renderHeatmapInspector(rawDayStr, hour, cell) {
  const slotEl = document.getElementById('ins-slot');
  const statusEl = document.getElementById('ins-status');
  const amountEl = document.getElementById('ins-amount');
  const countEl = document.getElementById('ins-count');
  const impulseEl = document.getElementById('ins-impulse');
  if (!slotEl || !cell) return;

  const dayStr = formatDayName(rawDayStr);
  const hourStr = `${String(hour).padStart(2, '0')}:00`;
  slotEl.textContent = `${dayStr} · ${hourStr}`;
  amountEl.textContent = `฿${cell.total_amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  countEl.textContent = `${cell.transaction_count.toLocaleString()}`;
  impulseEl.textContent = `${cell.impulse_count.toLocaleString()}`;
  impulseEl.style.color = cell.impulse_count > 0 ? 'var(--semantic-wants-text)' : 'var(--text-primary)';

  statusEl.textContent = cell.is_late_night ? t('inspectorLateNight') : t('inspectorNormalWindow');
  statusEl.style.color = cell.is_late_night ? 'var(--semantic-wants-text)' : 'var(--text-secondary)';
}

async function loadTransactions() {
  const skip = appState.currentPage * appState.pageSize;
  let url = `/api/transactions?limit=${appState.pageSize}&skip=${skip}`;

  if (appState.selectedCategory && appState.selectedCategory !== 'all') {
    url += `&category=${encodeURIComponent(appState.selectedCategory)}`;
  }
  if (appState.searchQuery.trim()) {
    url += `&search=${encodeURIComponent(appState.searchQuery.trim())}`;
  }
  if (appState.isNudgeOnly) {
    url += `&is_nudge_only=true`;
  }

  const res = await fetch(url);
  if (!res.ok) return;
  const data = await res.json();
  appState.transactionsData = data;
  appState.totalCount = data.total_count;
  appState.filteredCount = data.filtered_count;

  updateSidebarStatusText();
  renderTransactionsTable(data);
}

function renderTransactionsTable(data) {
  const tbody = document.getElementById('transactions-table-body');
  if (!tbody) return;

  if (!data.items || data.items.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" class="py-10 text-center">
          <p class="text-sm font-medium">${escapeHtml(t('txEmptyTitle'))}</p>
          <p class="text-xs mt-1" style="color: var(--text-muted);">${escapeHtml(t('txEmptyDesc'))}</p>
        </td>
      </tr>
    `;
  } else {
    tbody.innerHTML = data.items.map(tx => {
      const isNudge = tx.is_nudge_alert;
      const scoreColor = tx.impulse_score >= appState.nudgeThreshold
        ? 'var(--semantic-wants-text)'
        : 'var(--text-primary)';
      const tagColor = tx.is_wants ? 'var(--semantic-wants-text)' : 'var(--semantic-needs-text)';

      return `
        <tr class="ss-row-hover transition-colors ss-hairline"
            style="${isNudge ? 'background-color: var(--semantic-wants-soft);' : ''}">
          <td class="py-2.5 pr-3 tabular-nums whitespace-nowrap" style="color: var(--text-secondary);">
            ${escapeHtml(tx.date)} <span style="color: var(--text-muted);">${escapeHtml(tx.time)}</span>
          </td>
          <td class="py-2.5 px-3">
            <div class="font-medium">${escapeHtml(tx.merchant)}</div>
            ${tx.memo ? `<div class="truncate max-w-[260px]" style="color: var(--text-muted);">${escapeHtml(tx.memo)}</div>` : ''}
          </td>
          <td class="py-2.5 px-3 whitespace-nowrap capitalize" style="color: var(--text-secondary);">${escapeHtml(getCategoryLabel(tx.category))}</td>
          <td class="py-2.5 px-3 whitespace-nowrap font-medium" style="color: ${tagColor};">${tx.is_wants ? t('labelWantsShort') : t('labelNeedsShort')}</td>
          <td class="py-2.5 px-3 text-right tabular-nums font-medium whitespace-nowrap">
            ฿${tx.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </td>
          <td class="py-2.5 px-3 text-right tabular-nums font-semibold whitespace-nowrap" style="color: ${scoreColor};">
            ${tx.impulse_score}
          </td>
          <td class="py-2.5 pl-3 text-right whitespace-nowrap text-xs font-medium">
            ${isNudge
              ? `<span style="color: var(--semantic-wants-text);">${escapeHtml(t('nudgeBadgeText'))}</span>`
              : `<span style="color: var(--text-muted);">—</span>`}
          </td>
        </tr>
      `;
    }).join('');
  }

  const skip = appState.currentPage * appState.pageSize;
  const startIdx = data.filtered_count === 0 ? 0 : skip + 1;
  const endIdx = Math.min(skip + data.items.length, data.filtered_count);
  const totalPages = Math.max(1, Math.ceil(data.filtered_count / appState.pageSize));

  document.getElementById('page-start-idx').textContent = startIdx.toLocaleString();
  document.getElementById('page-end-idx').textContent = endIdx.toLocaleString();
  document.getElementById('page-total-tx').textContent = data.filtered_count.toLocaleString();
  document.getElementById('page-indicator').textContent = `${t('pageWord')} ${appState.currentPage + 1} / ${totalPages}`;

  const btnPrev = document.getElementById('btn-prev-page');
  const btnNext = document.getElementById('btn-next-page');
  if (btnPrev) btnPrev.disabled = (appState.currentPage === 0);
  if (btnNext) btnNext.disabled = (endIdx >= data.filtered_count);
}

function syncResetButton() {
  const hasFilter = appState.selectedCategory !== 'all' || appState.searchQuery.trim() !== '' || appState.isNudgeOnly;
  document.getElementById('btn-reset-filters')?.classList.toggle('hidden', !hasFilter);
}

function resetTransactionFilters() {
  appState.selectedCategory = 'all';
  appState.searchQuery = '';
  appState.isNudgeOnly = false;
  appState.currentPage = 0;

  const searchInput = document.getElementById('filter-search');
  if (searchInput) searchInput.value = '';
  document.getElementById('btn-clear-search')?.classList.add('hidden');

  const selectEl = document.getElementById('filter-category');
  if (selectEl) selectEl.value = 'all';

  const chk = document.getElementById('filter-nudge-only');
  if (chk) chk.checked = false;

  syncResetButton();
  loadTransactions();
}

function showPredictError(message) {
  const alertEl = document.getElementById('sim-error-alert');
  const msgEl = document.getElementById('sim-error-message');
  if (msgEl) msgEl.textContent = message;
  if (alertEl) alertEl.classList.remove('hidden');
}

function hidePredictError() {
  document.getElementById('sim-error-alert')?.classList.add('hidden');
}

async function handleLivePrediction(e) {
  e.preventDefault();
  hidePredictError();

  const merchant = document.getElementById('input-merchant').value.trim();
  const memo = document.getElementById('input-memo').value.trim();
  const amountVal = parseFloat(document.getElementById('input-amount').value);
  const dateStr = document.getElementById('input-date').value.trim();
  const timeStr = document.getElementById('input-time').value.trim();

  if (!merchant) {
    showPredictError(t('simErrMerchant'));
    return;
  }
  if (!Number.isFinite(amountVal) || amountVal <= 0) {
    showPredictError(t('simErrAmount'));
    return;
  }
  if (!dateStr || !timeStr) {
    showPredictError(t('simErrDateTime'));
    return;
  }

  const btnSubmit = document.getElementById('btn-submit-predict');
  const originalHtml = btnSubmit.innerHTML;
  btnSubmit.disabled = true;
  btnSubmit.innerHTML = `
    <svg class="animate-spin h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" aria-hidden="true">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
    <span>${t('btnRunningInference')}</span>
  `;

  try {
    const res = await fetch('/api/predict', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        merchant,
        memo,
        amount: amountVal,
        date: dateStr,
        time: timeStr
      })
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      let msg = 'Prediction request failed';
      if (typeof errData.detail === 'string') {
        msg = errData.detail;
      } else if (Array.isArray(errData.detail) && errData.detail.length > 0) {
        msg = errData.detail.map(d => d.msg || JSON.stringify(d)).join('; ');
      }
      throw new Error(msg);
    }

    const result = await res.json();
    appState.lastPrediction = result;
    renderPredictionResult(result);
  } catch (err) {
    showPredictError(err.message);
  } finally {
    btnSubmit.disabled = false;
    btnSubmit.innerHTML = originalHtml;
  }
}

function formatNeedsWantsReason(res) {
  if (appState.lang === 'th') return res.needs_wants_reason;
  const raw = res.needs_wants_reason || '';
  if (raw.includes('โดยค่าเริ่มต้น')) {
    return `Category "${res.predicted_category}" defaults to Wants.`;
  }
  if (raw.includes('ค่ามัธยฐาน')) {
    const medMatch = raw.match(/\(([\d,.]+)\s*บ\.\)/);
    const medPart = medMatch ? ` (median ฿${medMatch[1]})` : '';
    return `฿${res.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })} exceeds 1.5x category median${medPart}.`;
  }
  if (raw.includes('จัดเป็น Needs')) {
    return `Category "${res.predicted_category}" is within normal Needs spending bounds.`;
  }
  return raw;
}

function formatRiskLabel(res) {
  if (res.impulse_score_v1 >= appState.nudgeThreshold || res.impulse_probability_v2 >= 0.70) return t('riskHigh');
  if (res.impulse_score_v1 >= 40 || res.impulse_probability_v2 >= 0.40) return t('riskModerate');
  return t('riskLow');
}

function renderPredictionResult(res) {
  document.getElementById('pred-empty-state')?.classList.add('hidden');
  document.getElementById('pred-result-box')?.classList.remove('hidden');

  document.getElementById('res-category').textContent = getCategoryLabel(res.predicted_category);
  document.getElementById('res-cat-conf').textContent = `${t('confPrefix')} ${(res.category_confidence * 100).toFixed(1)}%`;

  const nwTag = document.getElementById('res-nw-tag');
  const nwReason = document.getElementById('res-nw-reason');
  nwTag.textContent = res.is_wants ? t('wantsLabelFull') : t('needsLabelFull');
  nwTag.style.color = res.is_wants ? 'var(--semantic-wants-text)' : 'var(--semantic-needs-text)';
  nwReason.textContent = formatNeedsWantsReason(res);

  const score = res.impulse_score_v1;
  const probPct = (res.impulse_probability_v2 * 100).toFixed(1);
  const v2El = document.getElementById('res-v2-prob');

  document.getElementById('res-v1-score').textContent = score;
  v2El.textContent = `${probPct}%`;
  v2El.style.color = (res.is_nudge_alert || res.impulse_probability_v2 >= 0.5)
    ? 'var(--semantic-wants-text)'
    : 'var(--semantic-needs-text)';

  document.getElementById('res-v1-bar').style.width = `${Math.max(2, Math.min(score, 100))}%`;

  const badge = document.getElementById('pred-risk-badge');
  badge.textContent = formatRiskLabel(res);
  badge.style.color = (res.is_nudge_alert || res.impulse_probability_v2 >= 0.70)
    ? 'var(--semantic-wants-text)'
    : 'var(--semantic-needs-text)';

  const sb = res.score_breakdown || {};
  document.getElementById('chip-late-night').textContent = `+${sb.late_night_score || 0} ${t('ptsSuffix')}`;
  document.getElementById('chip-payday').textContent = `+${sb.payday_score || 0} ${t('ptsSuffix')}`;
  document.getElementById('chip-wants').textContent = `+${sb.wants_score || 0} ${t('ptsSuffix')}`;
  document.getElementById('chip-anomaly').textContent = `+${sb.anomaly_score || 0} ${t('ptsSuffix')}`;

  const banner = document.getElementById('res-nudge-banner');
  const titleEl = banner?.querySelector('div');
  const descEl = document.getElementById('res-nudge-desc');
  if (banner && titleEl && descEl) {
    banner.classList.remove('hidden');
    const fillDesc = (tpl) => tpl
      .replace('{score}', score)
      .replace('{thresh}', appState.nudgeThreshold)
      .replace('{prob}', probPct);

    if (res.is_nudge_alert) {
      banner.style.borderColor = 'var(--semantic-wants)';
      banner.style.backgroundColor = 'var(--semantic-wants-soft)';
      titleEl.style.color = 'var(--semantic-wants-text)';
      titleEl.textContent = t('nudgeTriggeredTitle');
      descEl.textContent = fillDesc(t('nudgeTriggeredDesc'));
    } else {
      banner.style.borderColor = 'var(--semantic-needs)';
      banner.style.backgroundColor = 'var(--semantic-needs-soft)';
      titleEl.style.color = 'var(--semantic-needs-text)';
      titleEl.textContent = t('nudgeClearedTitle');
      descEl.textContent = fillDesc(t('nudgeClearedDesc'));
    }
  }
}

function renderBenchmarksBody(data) {
  const container = document.getElementById('benchmarks-body');
  if (!container || !data) return;

  const p1 = data.phase1_categorization || {};
  const p1Models = p1.models_evaluated || {};
  const overlap = p1.merchant_overlap_analysis || {};
  const p2nw = data.phase2_needs_wants || {};
  const p2imp = data.phase2_impulse_scoring || {};
  const v1 = p2imp.v1_rule_based || {};
  const v2 = p2imp.v2_ml || {};
  const v2cv = v2.cross_validation_5fold || {};
  const v2lgbm = (v2.models_evaluated && v2.models_evaluated.lightgbm) || {};
  const loaded = data.models_loaded || {};

  const pct = (val) => (typeof val === 'number' ? `${(val * 100).toFixed(2)}%` : '—');
  const dec = (val) => (typeof val === 'number' ? val.toFixed(4) : '—');

  container.innerHTML = `
    <!-- Active Pipeline Hairline Strip -->
    <div class="grid grid-cols-1 sm:grid-cols-3 border-y ss-hairline divide-y sm:divide-y-0 sm:divide-x divide-[var(--hairline)]">
      <div class="py-3.5 sm:pr-5 ss-hairline">
        <div class="text-xs" style="color: var(--text-muted);">${escapeHtml(t('bmActiveCat'))}</div>
        <div class="mt-1 text-sm font-semibold">${escapeHtml(loaded.category_model || 'Logistic Regression')} (TF-IDF)</div>
      </div>
      <div class="py-3.5 sm:px-5 ss-hairline">
        <div class="text-xs" style="color: var(--text-muted);">${escapeHtml(t('bmActiveImp'))}</div>
        <div class="mt-1 text-sm font-semibold">${escapeHtml(loaded.impulse_v2_model || 'Logistic Regression')} (8 features)</div>
      </div>
      <div class="py-3.5 sm:pl-5 ss-hairline">
        <div class="text-xs" style="color: var(--text-muted);">${escapeHtml(t('bmThresh'))}</div>
        <div class="mt-1 text-sm font-semibold tabular-nums">Score ≥ ${data.nudge_threshold ?? 70} pts</div>
      </div>
    </div>

    <!-- Phase 1 Table -->
    <div class="space-y-3">
      <h2 class="text-sm font-semibold">${escapeHtml(t('bmP1Heading'))}</h2>
      <div class="overflow-x-auto border-y ss-hairline">
        <table class="w-full text-xs text-left border-collapse">
          <thead>
            <tr class="border-b ss-hairline" style="color: var(--text-muted);">
              <th class="py-2.5 pr-4 font-medium">Model</th>
              <th class="py-2.5 px-4 font-medium text-right">Accuracy</th>
              <th class="py-2.5 px-4 font-medium text-right">Macro-F1</th>
              <th class="py-2.5 pl-4 font-medium text-right">Weighted-F1</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[var(--hairline)] tabular-nums">
            <tr class="ss-hairline">
              <td class="py-2.5 pr-4">Keyword Rule Baseline</td>
              <td class="py-2.5 px-4 text-right">${pct(p1Models.baseline?.accuracy)}</td>
              <td class="py-2.5 px-4 text-right">${dec(p1Models.baseline?.macro_f1)}</td>
              <td class="py-2.5 pl-4 text-right">${pct(p1Models.baseline?.weighted_f1)}</td>
            </tr>
            <tr class="ss-hairline" style="background-color: var(--bg-subtle);">
              <td class="py-2.5 pr-4 font-semibold">Logistic Regression (Active)</td>
              <td class="py-2.5 px-4 text-right font-semibold">${pct(p1Models.logistic_regression?.accuracy)}</td>
              <td class="py-2.5 px-4 text-right font-semibold">${dec(p1Models.logistic_regression?.macro_f1)}</td>
              <td class="py-2.5 pl-4 text-right font-semibold">${pct(p1Models.logistic_regression?.weighted_f1)}</td>
            </tr>
            <tr class="ss-hairline">
              <td class="py-2.5 pr-4">LightGBM</td>
              <td class="py-2.5 px-4 text-right">${pct(p1Models.lightgbm?.accuracy)}</td>
              <td class="py-2.5 px-4 text-right">${dec(p1Models.lightgbm?.macro_f1)}</td>
              <td class="py-2.5 pl-4 text-right">${pct(p1Models.lightgbm?.weighted_f1)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 border-b ss-hairline divide-y sm:divide-y-0 sm:divide-x divide-[var(--hairline)] text-xs">
        <div class="py-2.5 sm:pr-4 flex items-center justify-between ss-hairline">
          <span style="color: var(--text-secondary);">${escapeHtml(t('bmP1Seen'))}</span>
          <strong class="tabular-nums">${pct(overlap.seen_merchant_accuracy)}</strong>
        </div>
        <div class="py-2.5 sm:px-4 flex items-center justify-between ss-hairline">
          <span style="color: var(--text-secondary);">${escapeHtml(t('bmP1Unseen'))}</span>
          <strong class="tabular-nums" style="color: var(--semantic-needs-text);">${pct(overlap.unseen_merchant_accuracy)}</strong>
        </div>
        <div class="py-2.5 sm:pl-4 flex items-center justify-between ss-hairline">
          <span style="color: var(--text-secondary);">${escapeHtml(t('bmP1Gap'))}</span>
          <strong class="tabular-nums">${pct(overlap.generalization_gap)}</strong>
        </div>
      </div>
    </div>

    <!-- Phase 2 Table -->
    <div class="space-y-3">
      <div class="flex flex-wrap items-baseline justify-between gap-2">
        <h2 class="text-sm font-semibold">${escapeHtml(t('bmP2Heading'))}</h2>
        <span class="text-xs tabular-nums" style="color: var(--text-muted);">
          5-Fold CV F1: ${dec(v2cv.mean_f1)} ± ${dec(v2cv.std_f1)} · Mean ROC-AUC: ${dec(v2cv.mean_roc_auc)}
        </span>
      </div>
      <div class="overflow-x-auto border-y ss-hairline">
        <table class="w-full text-xs text-left border-collapse">
          <thead>
            <tr class="border-b ss-hairline" style="color: var(--text-muted);">
              <th class="py-2.5 pr-4 font-medium">Component / Model</th>
              <th class="py-2.5 px-3 font-medium text-right">Precision</th>
              <th class="py-2.5 px-3 font-medium text-right">Recall</th>
              <th class="py-2.5 px-3 font-medium text-right">F1-Score</th>
              <th class="py-2.5 pl-3 font-medium text-right">ROC-AUC</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[var(--hairline)] tabular-nums">
            <tr class="ss-hairline">
              <td class="py-2.5 pr-4">Needs vs Wants Classifier (Acc ${pct(p2nw.value)})</td>
              <td class="py-2.5 px-3 text-right">${dec(p2nw.precision)}</td>
              <td class="py-2.5 px-3 text-right">${dec(p2nw.recall)}</td>
              <td class="py-2.5 px-3 text-right">${dec(p2nw.f1_score)}</td>
              <td class="py-2.5 pl-3 text-right">—</td>
            </tr>
            <tr class="ss-hairline">
              <td class="py-2.5 pr-4">Impulse v1 Rule-Based Heuristic</td>
              <td class="py-2.5 px-3 text-right">${dec(v1.precision)}</td>
              <td class="py-2.5 px-3 text-right">${dec(v1.recall)}</td>
              <td class="py-2.5 px-3 text-right">${dec(v1.f1_score)}</td>
              <td class="py-2.5 pl-3 text-right">${dec(v1.roc_auc)}</td>
            </tr>
            <tr class="ss-hairline" style="background-color: var(--bg-subtle);">
              <td class="py-2.5 pr-4 font-semibold">Impulse v2 ML Logistic Regression (Active)</td>
              <td class="py-2.5 px-3 text-right font-semibold">${dec(v2.precision)}</td>
              <td class="py-2.5 px-3 text-right font-semibold">${dec(v2.recall)}</td>
              <td class="py-2.5 px-3 text-right font-semibold">${dec(v2.f1_score)}</td>
              <td class="py-2.5 pl-3 text-right font-semibold">${dec(v2.roc_auc)}</td>
            </tr>
            <tr class="ss-hairline">
              <td class="py-2.5 pr-4">Impulse v2 ML LightGBM</td>
              <td class="py-2.5 px-3 text-right">${dec(v2lgbm.precision)}</td>
              <td class="py-2.5 px-3 text-right">${dec(v2lgbm.recall)}</td>
              <td class="py-2.5 px-3 text-right">${dec(v2lgbm.f1_score)}</td>
              <td class="py-2.5 pl-3 text-right">${dec(v2lgbm.roc_auc)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    ${p2imp.data_leakage_disclaimer ? `
      <div class="border-l-2 pl-4 py-1 text-xs space-y-1 ss-hairline-strong">
        <div class="font-semibold">${escapeHtml(t('bmTransparencyTitle'))}</div>
        <p style="color: var(--text-secondary);">${escapeHtml(p2imp.data_leakage_disclaimer)}</p>
      </div>
    ` : ''}
  `;
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
