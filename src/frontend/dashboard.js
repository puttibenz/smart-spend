/**
 * SmartSpend AI — Swiss Minimalist Dashboard Controller
 * Implements dual Light/Dark theme tokens, EN/TH i18n switching, Chart.js analytics
 * (Doughnut, Monthly Trend, Stacked Category Breakdown), keyboard-accessible 7x24 Heatmap
 * with docked Cell Inspector, Live AI Simulator with accessible validation, and Model Benchmarks modal.
 */

const I18N = {
  en: {
    skipToMain: 'Skip to main content',
    apiOnline: 'API Ready',
    brandSubtitle: 'Thai/EN NLP Expense Categorization & Impulse Risk Engine',
    navOverview: 'Overview',
    navCategories: 'Categories',
    navHeatmap: 'Heatmap',
    navSimulator: 'Live AI',
    navTransactions: 'Transactions',
    btnBenchmarks: 'Model Benchmarks',

    kpiTotalSpendLabel: 'Total Spend (12M)',
    kpiTotalTxSuffix: 'total transactions',
    kpiNeedsWantsLabel: 'Needs vs Wants Split',
    labelNeedsShort: 'Needs',
    labelWantsShort: 'Wants',
    kpiImpulseLabel: 'Impulse Spending',
    kpiImpulseOfTotal: 'of total spend',
    txUnitSuffix: 'tx',
    kpiNudgesLabel: 'Proactive Nudges',
    kpiNudgeThreshPrefix: 'High-risk trigger (Score ≥',

    chartDoughnutTitle: 'Needs vs Wants',
    chartDoughnutSubtitle: 'Transaction-level median classification',
    badgeModelTagged: 'Model Tagged',
    doughnutCenterLabel: 'Wants Share',
    legendNeeds: 'Needs (Essential)',
    legendWants: 'Wants (Discretionary)',

    chartTrendTitle: 'Monthly Spending & Impulse Trends',
    chartTrendSubtitle: '12-month total spend vs impulse-flagged spending trajectory',
    legendTotalSpend: 'Total Spend',
    legendImpulseSpend: 'Impulse (Dashed)',

    chartCategoryTitle: 'Category Breakdown (Needs vs Wants)',
    chartCategorySubtitle: 'Spending distribution across 6 NLP categories — click a category pill below to filter the explorer',
    pillAllCategories: 'All Categories',

    heatmapTitle: 'Spending & Impulse Risk Matrix',
    heatmapBadge: '7 Days × 24 Hours',
    heatmapSubtitle: 'Hourly spend density highlighting late-night high-risk windows (23:00–02:00). Hover, focus, or click any cell to inspect.',
    heatmapLess: 'Less',
    heatmapMore: 'More',
    heatmapImpulseLegend: 'Late-Night Impulse',
    heatmapInspectorLoading: 'Loading hourly matrix...',
    heatmapHourCol: 'Day \\ Hr',
    inspectorSlotLabel: 'Selected Slot',
    inspectorSpend: 'Total Spend',
    inspectorTx: 'Transactions',
    inspectorImpulse: 'Impulse Flagged',
    inspectorLateNight: 'Late-Night Risk Window',
    inspectorNormalWindow: 'Regular Hours',

    simTitle: 'Live AI Simulator',
    simBadge: 'Real-time Inference',
    simSubtitle: 'Test any transaction in real time — zero train-serve skew with the trained NLP and dual risk pipelines.',
    simPresetsLabel: 'Quick Scenarios',
    presetLateFood: 'Late GrabFood',
    presetLunch: 'Normal Lunch',
    presetShopee: 'Payday Shopee',
    simErrorTitle: 'Could not run prediction',
    simErrMerchant: 'Please enter a merchant name.',
    simErrAmount: 'Please enter a positive transaction amount greater than 0.',
    simErrDateTime: 'Please provide both a valid date and time.',

    labelMerchant: 'Merchant Name *',
    phMerchant: 'e.g. GrabFood Delivery, Shopee, 7-Eleven, BTS',
    labelMemo: 'Transaction Memo',
    phMemo: 'e.g. Late night pizza craving, Flash sale order',
    labelAmount: 'Amount (THB) *',
    labelDate: 'Date *',
    labelTime: 'Time *',
    btnRunInference: 'Run AI Inference',
    btnRunningInference: 'Running AI Inference...',

    outputTitle: 'AI Inference Output',
    outputReadyBadge: 'Ready for Input',
    outputEmptyTitle: 'Enter a transaction or pick a preset to run inference',
    outputEmptyDesc: 'Returns NLP expense category, Needs vs Wants classification, and dual v1 Rule-Based + v2 ML impulse risk scoring.',
    outputCatLabel: 'Predicted Category (NLP)',
    outputNwLabel: 'Needs vs Wants Tagging',
    outputV1Label: 'Impulse Risk Score (v1 Rule-Based)',
    outputV2Label: 'v2 ML Probability',
    chipLate: 'Late-Night (25)',
    chipPayday: 'Payday (25)',
    chipWants: 'Wants (20)',
    chipAnomaly: 'Anomaly (30)',
    ptsSuffix: 'pts',
    confPrefix: 'Confidence',
    needsLabelFull: 'Needs (Essential)',
    wantsLabelFull: 'Wants (Discretionary)',
    riskHigh: 'High Risk (Nudge)',
    riskModerate: 'Moderate Risk',
    riskLow: 'Low Risk',
    nudgeAlertTitle: 'Proactive Nudge Alert',
    nudgeAlertBody: 'This transaction matches high-risk impulse buying signals. Consider waiting 24 hours before completing the purchase.',

    txTitle: 'Transaction Explorer',
    txSubtitle: 'Search, filter, and audit historical records alongside Needs/Wants and impulse scores',
    txSearchLabel: 'Search merchant, memo, or category',
    phSearch: 'Search merchant, memo, category...',
    txCatFilterLabel: 'Filter by category',
    optAllCategories: 'All Categories',
    txNudgeOnly: 'Nudge Only',
    btnResetFilters: 'Reset',
    thDateTime: 'Date / Time',
    thMerchant: 'Merchant & Memo',
    thAmount: 'Amount (THB)',
    thCategory: 'Category',
    thNeedsWants: 'Needs / Wants',
    thScore: 'Impulse Score',
    thNudge: 'Nudge Alert',
    txEmptyTitle: 'No matching transactions found',
    txEmptyDesc: 'Try adjusting your search query, category filter, or nudge toggle.',
    nudgeBadgeText: 'Nudge',
    pageShowing: 'Showing',
    pageOf: 'of',
    pageItems: 'records',
    pageWord: 'Page',
    btnPrev: 'Previous',
    btnNext: 'Next',

    modalTitle: 'AI Model Benchmarks & Evaluation Transparency',
    modalSubtitle: 'Live metrics served directly from /api/metrics evaluation artifacts',
    modalLoading: 'Loading model benchmarks...',
    footerLeft: 'SmartSpend AI — Applied NLP & Behavioral Finance Portfolio',

    catNames: {
      food: 'Food',
      shopping: 'Shopping',
      transport: 'Transport',
      bills: 'Bills',
      entertainment: 'Entertainment',
      other: 'Other'
    }
  },
  th: {
    skipToMain: 'ข้ามไปยังเนื้อหาหลัก',
    apiOnline: 'API พร้อมใช้งาน',
    brandSubtitle: 'ระบบจำแนกหมวดหมู่รายจ่าย NLP (ไทย/อังกฤษ) และประเมินความเสี่ยง Impulse Buying',
    navOverview: 'ภาพรวม',
    navCategories: 'หมวดหมู่',
    navHeatmap: 'Heatmap',
    navSimulator: 'ทดสอบ AI',
    navTransactions: 'รายการธุรกรรม',
    btnBenchmarks: 'ค่าประเมินโมเดล',

    kpiTotalSpendLabel: 'ยอดใช้จ่ายรวม (12 เดือน)',
    kpiTotalTxSuffix: 'รายการทั้งหมด',
    kpiNeedsWantsLabel: 'สัดส่วน Needs vs Wants',
    labelNeedsShort: 'Needs',
    labelWantsShort: 'Wants',
    kpiImpulseLabel: 'ยอด Impulse Buying',
    kpiImpulseOfTotal: 'ของรายจ่ายรวม',
    txUnitSuffix: 'รายการ',
    kpiNudgesLabel: 'การแจ้งเตือนสติ (Nudges)',
    kpiNudgeThreshPrefix: 'เกณฑ์เตือนความเสี่ยงสูง (Score ≥',

    chartDoughnutTitle: 'สัดส่วน Needs vs Wants',
    chartDoughnutSubtitle: 'จำแนกระดับรายการด้วยค่ามัธยฐานหมวดหมู่',
    badgeModelTagged: 'Model Tagged',
    doughnutCenterLabel: 'สัดส่วน Wants',
    legendNeeds: 'Needs (รายจ่ายจำเป็น)',
    legendWants: 'Wants (ตามใจ/ฟุ่มเฟือย)',

    chartTrendTitle: 'แนวโน้มรายจ่ายและ Impulse รายเดือน',
    chartTrendSubtitle: 'เปรียบเทียบยอดใช้จ่ายรวมกับยอด Impulse Buying ตลอด 12 เดือน',
    legendTotalSpend: 'ยอดใช้จ่ายรวม',
    legendImpulseSpend: 'Impulse (เส้นประ)',

    chartCategoryTitle: 'สัดส่วนรายหมวดหมู่ (Needs vs Wants)',
    chartCategorySubtitle: 'การกระจายตัวของรายจ่ายทั้ง 6 หมวดหมู่ NLP — คลิกหมวดด้านล่างเพื่อกรองตารางรายการ',
    pillAllCategories: 'ทุกหมวดหมู่',

    heatmapTitle: 'ตารางความหนาแน่นการใช้จ่าย 7×24',
    heatmapBadge: '7 วัน × 24 ชั่วโมง',
    heatmapSubtitle: 'วิเคราะห์ความถี่รายจ่ายรายชั่วโมง เน้นช่วงเสี่ยงรอบดึก (23:00–02:00) เลื่อนเมาส์ โฟกัส หรือคลิกเพื่อดูรายละเอียด',
    heatmapLess: 'น้อย',
    heatmapMore: 'มาก',
    heatmapImpulseLegend: 'เสี่ยง Impulse รอบดึก',
    heatmapInspectorLoading: 'กำลังโหลดข้อมูลตารางรายชั่วโมง...',
    heatmapHourCol: 'วัน \\ ชม.',
    inspectorSlotLabel: 'ช่วงเวลาที่เลือก',
    inspectorSpend: 'ยอดใช้จ่ายรวม',
    inspectorTx: 'จำนวนรายการ',
    inspectorImpulse: 'เข้าข่าย Impulse',
    inspectorLateNight: 'ช่วงเสี่ยงรอบดึก',
    inspectorNormalWindow: 'ช่วงเวลาปกติ',

    simTitle: 'จำลองการทำนาย AI แบบสด',
    simBadge: 'ประมวลผลทันที',
    simSubtitle: 'ทดสอบรายการใช้จ่ายใหม่แบบ Real-time โดยใช้โมดูลเดียวกับการเทรน (Zero Train-Serve Skew)',
    simPresetsLabel: 'ตัวอย่างทดสอบสำเร็จรูป',
    presetLateFood: 'GrabFood รอบดึก',
    presetLunch: 'ข้าวเที่ยงปกติ',
    presetShopee: 'Shopee วันเงินเดือนออก',
    simErrorTitle: 'ไม่สามารถประมวลผลคำทำนายได้',
    simErrMerchant: 'กรุณากรอกชื่อร้านค้า (Merchant)',
    simErrAmount: 'กรุณากรอกยอดเงินที่มากกว่า 0',
    simErrDateTime: 'กรุณาระบุวันที่และเวลาให้ครบถ้วน',

    labelMerchant: 'ชื่อร้านค้า (Merchant) *',
    phMerchant: 'เช่น GrabFood Delivery, Shopee, 7-Eleven, BTS',
    labelMemo: 'บันทึกช่วยจำ (Memo)',
    phMemo: 'เช่น สั่งพิซซ่ามื้อดึก, กดสั่งโปร Flash Sale',
    labelAmount: 'ยอดเงิน (บาท) *',
    labelDate: 'วันที่ *',
    labelTime: 'เวลา *',
    btnRunInference: 'ประมวลผลด้วย AI',
    btnRunningInference: 'กำลังประมวลผล...',

    outputTitle: 'ผลการวิเคราะห์จาก AI',
    outputReadyBadge: 'พร้อมรับข้อมูล',
    outputEmptyTitle: 'กรอกรายการหรือเลือกตัวอย่างด้านซ้ายเพื่อทดสอบ AI',
    outputEmptyDesc: 'ระบบจะทำนายหมวดหมู่ NLP, จำแนก Needs/Wants และประเมินความเสี่ยงทั้ง v1 Rule-Based และ v2 ML',
    outputCatLabel: 'หมวดหมู่ที่จำแนกได้ (NLP)',
    outputNwLabel: 'การจำแนก Needs vs Wants',
    outputV1Label: 'Impulse Risk Score (v1 Rule-Based)',
    outputV2Label: 'ความน่าจะเป็น v2 ML',
    chipLate: 'รอบดึก (25)',
    chipPayday: 'เงินเดือนออก (25)',
    chipWants: 'Wants (20)',
    chipAnomaly: 'ยอดผิดปกติ (30)',
    ptsSuffix: 'คะแนน',
    confPrefix: 'ความมั่นใจ',
    needsLabelFull: 'Needs (จำเป็น)',
    wantsLabelFull: 'Wants (ฟุ่มเฟือย)',
    riskHigh: 'ความเสี่ยงสูง (High Risk Nudge)',
    riskModerate: 'ความเสี่ยงปานกลาง (Moderate Risk)',
    riskLow: 'ความเสี่ยงต่ำ (Low Risk)',
    nudgeAlertTitle: 'แจ้งเตือนสติก่อนจ่าย (Proactive Nudge)',
    nudgeAlertBody: 'รายการนี้มีสัญญาณความเสี่ยงใช้จ่ายตามอารมณ์สูง แนะนำให้รอทบทวน 24 ชั่วโมงก่อนตัดสินใจซื้อ',

    txTitle: 'ตารางสำรวจรายการธุรกรรม',
    txSubtitle: 'ค้นหา กรอง และตรวจสอบรายการย้อนหลังพร้อมผล Needs/Wants และคะแนน Impulse',
    txSearchLabel: 'ค้นหาร้านค้า, memo หรือหมวดหมู่',
    phSearch: 'ค้นหาร้านค้า, memo, หมวดหมู่...',
    txCatFilterLabel: 'กรองตามหมวดหมู่',
    optAllCategories: 'ทุกหมวดหมู่',
    txNudgeOnly: 'เฉพาะ Nudge',
    btnResetFilters: 'ล้างตัวกรอง',
    thDateTime: 'วัน / เวลา',
    thMerchant: 'ร้านค้า & บันทึก',
    thAmount: 'ยอดเงิน (฿)',
    thCategory: 'หมวดหมู่',
    thNeedsWants: 'Needs / Wants',
    thScore: 'Impulse Score',
    thNudge: 'Nudge Alert',
    txEmptyTitle: 'ไม่พบรายการที่ตรงกับเงื่อนไข',
    txEmptyDesc: 'ลองปรับคำค้นหา ตัวกรองหมวดหมู่ หรือยกเลิกตัวกรองเฉพาะ Nudge',
    nudgeBadgeText: 'Nudge',
    pageShowing: 'แสดง',
    pageOf: 'จาก',
    pageItems: 'รายการ',
    pageWord: 'หน้า',
    btnPrev: 'ก่อนหน้า',
    btnNext: 'ถัดไป',

    modalTitle: 'ค่าประสิทธิภาพโมเดล AI และความโปร่งใสในการประเมิน',
    modalSubtitle: 'ข้อมูลตัวเลขจริงจาก /api/metrics',
    modalLoading: 'กำลังโหลดค่าประเมินโมเดล...',
    footerLeft: 'SmartSpend AI — พอร์ตโฟลิโอ Applied NLP & Behavioral Finance',

    catNames: {
      food: 'อาหาร (Food)',
      shopping: 'ช้อปปิ้ง (Shopping)',
      transport: 'เดินทาง (Transport)',
      bills: 'บิล/ค่าใช้จ่าย (Bills)',
      entertainment: 'บันเทิง (Entertainment)',
      other: 'อื่นๆ (Other)'
    }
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
  charts: {},
  lastFocusBeforeModal: null
};

document.addEventListener('DOMContentLoaded', async () => {
  initPreferences();
  setupEventListeners();
  setupScrollSpy();
  applyLanguage();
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
    textPrimary: v('--text-primary', '#0F172A'),
    textSecondary: v('--text-secondary', '#475569'),
    borderDefault: v('--border-default', '#E2E8F0'),
    needs: v('--semantic-needs', '#059669'),
    wants: v('--semantic-wants', '#DC2626'),
    chartTotal: v('--chart-total', '#1E40AF'),
    chartTotalFill: v('--chart-total-fill', 'rgba(30, 64, 175, 0.10)'),
    chartImpulse: v('--chart-impulse', '#DC2626'),
    chartImpulseFill: v('--chart-impulse-fill', 'rgba(220, 38, 38, 0.08)'),
    chartGrid: v('--chart-grid', '#E2E8F0'),
    chartTick: v('--chart-tick', '#475569'),
    chartBorder: v('--chart-border', '#FFFFFF'),
    tooltipBg: v('--tooltip-bg', '#0F172A'),
    tooltipText: v('--tooltip-text', '#F8FAFC'),
    hm0: v('--hm-0', '#E2E8F0'),
    hm1: v('--hm-1', '#BBF7D0'),
    hm2: v('--hm-2', '#4ADE80'),
    hm3: v('--hm-3', '#16A34A'),
    hm4: v('--hm-4', '#166534'),
    hmLateBg: v('--hm-late-bg', '#FEF2F2'),
    hmLateText: v('--hm-late-text', '#B91C1C')
  };
}

function initPreferences() {
  try {
    const savedTheme = localStorage.getItem('smartspend-theme');
    appState.theme = savedTheme === 'dark' ? 'dark' : 'light';
    const savedLang = localStorage.getItem('smartspend-lang');
    appState.lang = savedLang === 'th' ? 'th' : 'en';
  } catch (e) {
    appState.theme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    appState.lang = 'en';
  }
  syncThemeUI();
  syncLanguageButtons();
}

function syncThemeUI() {
  const isDark = appState.theme === 'dark';
  document.documentElement.classList.toggle('dark', isDark);

  const btnTheme = document.getElementById('btn-theme-toggle');
  const iconMoon = document.getElementById('icon-moon');
  const iconSun = document.getElementById('icon-sun');

  if (btnTheme) btnTheme.setAttribute('aria-pressed', String(isDark));
  if (iconMoon) iconMoon.classList.toggle('hidden', isDark);
  if (iconSun) iconSun.classList.toggle('hidden', !isDark);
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
  const btnEn = document.getElementById('btn-lang-en');
  const btnTh = document.getElementById('btn-lang-th');
  const isEn = appState.lang === 'en';
  document.documentElement.lang = isEn ? 'en' : 'th';

  const setBtnState = (btn, active) => {
    if (!btn) return;
    btn.setAttribute('aria-pressed', String(active));
    if (active) {
      btn.style.backgroundColor = 'var(--bg-surface)';
      btn.style.color = 'var(--text-primary)';
      btn.style.boxShadow = 'var(--shadow-card)';
    } else {
      btn.style.backgroundColor = 'transparent';
      btn.style.color = 'var(--text-secondary)';
      btn.style.boxShadow = 'none';
    }
  };

  setBtnState(btnEn, isEn);
  setBtnState(btnTh, !isEn);
}

function setLanguage(lang) {
  if (lang !== 'en' && lang !== 'th') return;
  appState.lang = lang;
  try {
    localStorage.setItem('smartspend-lang', lang);
  } catch (e) {}
  syncLanguageButtons();
  applyLanguage();
  reRenderVisuals();
}

function applyLanguage() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = t(key);
    if (val) el.textContent = val;
  });

  const merchantInput = document.getElementById('input-merchant');
  const memoInput = document.getElementById('input-memo');
  const searchInput = document.getElementById('table-search');
  if (merchantInput) merchantInput.placeholder = t('phMerchant');
  if (memoInput) memoInput.placeholder = t('phMemo');
  if (searchInput) searchInput.placeholder = t('phSearch');
}

function reRenderVisuals() {
  if (appState.summaryData) {
    renderSummaryDOM(appState.summaryData);
    renderNeedsWantsChart(appState.summaryData.needs_amount, appState.summaryData.wants_amount);
    renderMonthlyTrendChart(appState.summaryData.monthly_trend);
    renderCategoryBreakdownChart(appState.summaryData.category_breakdown);
    renderCategoryQuickPills(appState.summaryData.category_breakdown);
  }
  if (appState.heatmapData) {
    renderHeatmap(appState.heatmapData);
  }
  if (appState.transactionsData) {
    renderTransactionsTable(appState.transactionsData);
  }
  if (appState.lastPrediction) {
    renderPredictionResult(appState.lastPrediction);
  }
  if (appState.metricsData) {
    renderMetricsModalBody(appState.metricsData);
  }
}

function setupEventListeners() {
  // Language toggle
  document.getElementById('btn-lang-en')?.addEventListener('click', () => setLanguage('en'));
  document.getElementById('btn-lang-th')?.addEventListener('click', () => setLanguage('th'));

  // Theme toggle
  document.getElementById('btn-theme-toggle')?.addEventListener('click', toggleTheme);

  // Refresh button
  const btnRefresh = document.getElementById('btn-refresh');
  if (btnRefresh) {
    btnRefresh.addEventListener('click', async () => {
      const icon = document.getElementById('icon-refresh');
      if (icon && !prefersReducedMotion()) icon.classList.add('animate-spin');
      await initializeDashboard();
      if (icon) setTimeout(() => icon.classList.remove('animate-spin'), 500);
    });
  }

  // Benchmarks Modal
  const modal = document.getElementById('modal-metrics');
  const btnOpenMetrics = document.getElementById('btn-open-metrics');
  const btnCloseMetrics = document.getElementById('btn-close-metrics');

  const openMetricsModal = async () => {
    appState.lastFocusBeforeModal = document.activeElement;
    if (!appState.metricsData) await loadMetricsConfig();
    if (appState.metricsData) renderMetricsModalBody(appState.metricsData);
    modal?.classList.remove('hidden');
    btnCloseMetrics?.focus();
  };

  const closeMetricsModal = () => {
    modal?.classList.add('hidden');
    if (appState.lastFocusBeforeModal && typeof appState.lastFocusBeforeModal.focus === 'function') {
      appState.lastFocusBeforeModal.focus();
    }
  };

  btnOpenMetrics?.addEventListener('click', openMetricsModal);
  btnCloseMetrics?.addEventListener('click', closeMetricsModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeMetricsModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
      closeMetricsModal();
    }
  });

  // Preset Buttons
  document.querySelectorAll('.btn-preset').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const targetBtn = e.currentTarget;
      const presetKey = targetBtn.dataset.preset;
      const data = PRESETS[presetKey];
      if (!data) return;

      document.getElementById('input-merchant').value = data.merchant;
      document.getElementById('input-memo').value = data.memo;
      document.getElementById('input-amount').value = data.amount;
      document.getElementById('input-date').value = data.date;
      document.getElementById('input-time').value = data.time;
      hidePredictError();

      document.querySelectorAll('.btn-preset').forEach(b => {
        b.style.borderColor = 'var(--border-default)';
        b.style.backgroundColor = 'var(--bg-subtle)';
        b.style.color = 'var(--text-primary)';
      });
      targetBtn.style.borderColor = 'var(--brand-primary)';
      targetBtn.style.backgroundColor = 'var(--brand-soft)';
      targetBtn.style.color = 'var(--brand-soft-text)';
    });
  });

  // Live Predict Form Submission
  document.getElementById('predict-form')?.addEventListener('submit', handleLivePrediction);

  // Transaction Search & Clear
  const searchInput = document.getElementById('table-search');
  const btnClearSearch = document.getElementById('btn-clear-search');
  if (searchInput) {
    let debounceTimer;
    searchInput.addEventListener('input', (e) => {
      const val = e.target.value;
      btnClearSearch?.classList.toggle('hidden', val.trim().length === 0);
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        appState.searchQuery = val;
        appState.currentPage = 0;
        syncResetButton();
        loadTransactions();
      }, 280);
    });
  }
  btnClearSearch?.addEventListener('click', () => {
    if (searchInput) {
      searchInput.value = '';
      searchInput.focus();
    }
    btnClearSearch.classList.add('hidden');
    appState.searchQuery = '';
    appState.currentPage = 0;
    syncResetButton();
    loadTransactions();
  });

  // Category Dropdown
  document.getElementById('table-category-filter')?.addEventListener('change', (e) => {
    selectCategoryFilter(e.target.value, false);
  });

  // Nudge Toggle
  document.getElementById('toggle-nudge-only')?.addEventListener('change', (e) => {
    appState.isNudgeOnly = e.target.checked;
    appState.currentPage = 0;
    syncResetButton();
    loadTransactions();
  });

  // Reset Filters
  document.getElementById('btn-reset-filters')?.addEventListener('click', resetTransactionFilters);

  // Pagination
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

function setupScrollSpy() {
  const sections = ['section-overview', 'section-categories', 'section-heatmap', 'section-simulator', 'section-transactions'];
  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        document.querySelectorAll('[data-nav-target]').forEach(link => {
          const isActive = link.getAttribute('data-nav-target') === id;
          link.setAttribute('aria-current', isActive ? 'true' : 'false');
        });
      }
    });
  }, { rootMargin: '-25% 0px -65% 0px', threshold: 0.01 });

  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });
}

async function initializeDashboard() {
  try {
    await loadMetricsConfig();
    await Promise.all([
      loadSummary(),
      loadHeatmap(),
      loadTransactions()
    ]);

    // Default form date/time in local time if empty
    const now = new Date();
    const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const dateInput = document.getElementById('input-date');
    const timeInput = document.getElementById('input-time');
    if (dateInput && !dateInput.value) dateInput.value = todayStr;
    if (timeInput && !timeInput.value) timeInput.value = timeStr;
  } catch (err) {
    console.error('[Dashboard Init Error]', err);
  }
}

async function loadMetricsConfig() {
  try {
    const res = await fetch('/api/metrics');
    if (res.ok) {
      const data = await res.json();
      appState.metricsData = data;
      appState.nudgeThreshold = data.nudge_threshold || 70;
      const elThresh = document.getElementById('kpi-nudge-thresh');
      if (elThresh) elThresh.textContent = appState.nudgeThreshold;
    }
  } catch (e) {
    console.warn('Could not fetch metrics config, using default 70', e);
  }
}

async function loadSummary() {
  const res = await fetch('/api/summary');
  if (!res.ok) throw new Error('Failed to load summary');
  const data = await res.json();
  appState.summaryData = data;

  renderSummaryDOM(data);
  renderNeedsWantsChart(data.needs_amount, data.wants_amount);
  renderMonthlyTrendChart(data.monthly_trend);
  renderCategoryBreakdownChart(data.category_breakdown);
  renderCategoryQuickPills(data.category_breakdown);
}

function renderSummaryDOM(data) {
  document.getElementById('kpi-total-spend').textContent = `฿${data.total_spend.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  document.getElementById('kpi-total-tx').textContent = data.total_transactions.toLocaleString();

  document.getElementById('kpi-needs-pct').textContent = `${data.needs_percentage}%`;
  document.getElementById('kpi-wants-pct').textContent = `${data.wants_percentage}%`;
  document.getElementById('kpi-needs-bar').style.width = `${data.needs_percentage}%`;
  document.getElementById('kpi-wants-bar').style.width = `${data.wants_percentage}%`;
  document.getElementById('kpi-needs-amt').textContent = `฿${Math.round(data.needs_amount).toLocaleString()}`;
  document.getElementById('kpi-wants-amt').textContent = `฿${Math.round(data.wants_amount).toLocaleString()}`;

  document.getElementById('kpi-impulse-amt').textContent = `฿${data.impulse_spending_amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  document.getElementById('kpi-impulse-pct').textContent = `${data.impulse_spending_percentage}%`;
  document.getElementById('kpi-impulse-count').textContent = `${data.impulse_transactions_count.toLocaleString()} ${t('txUnitSuffix')}`;

  document.getElementById('kpi-nudge-count').textContent = data.nudge_alerts_count.toLocaleString();

  document.getElementById('doughnut-center-pct').textContent = `${data.wants_percentage}%`;
  document.getElementById('legend-needs-val').textContent = `${data.needs_percentage}% (฿${data.needs_amount.toLocaleString()})`;
  document.getElementById('legend-wants-val').textContent = `${data.wants_percentage}% (฿${data.wants_amount.toLocaleString()})`;
}

function renderNeedsWantsChart(needsAmt, wantsAmt) {
  const ctx = document.getElementById('chart-needs-wants').getContext('2d');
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
        borderWidth: 3,
        hoverOffset: 5
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: prefersReducedMotion() ? 0 : 450 },
      cutout: '74%',
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: tokens.tooltipBg,
          titleColor: tokens.tooltipText,
          bodyColor: tokens.tooltipText,
          padding: 10,
          cornerRadius: 8,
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
  const ctx = document.getElementById('chart-monthly-trend').getContext('2d');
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
          tension: 0.32,
          borderWidth: 2.5,
          pointStyle: 'circle',
          pointRadius: 3.5,
          pointBackgroundColor: tokens.chartTotal
        },
        {
          label: t('legendImpulseSpend'),
          data: impulseAmounts,
          borderColor: tokens.chartImpulse,
          backgroundColor: tokens.chartImpulseFill,
          borderDash: [6, 4],
          fill: true,
          tension: 0.32,
          borderWidth: 2.5,
          pointStyle: 'rectRot',
          pointRadius: 4.5,
          pointBackgroundColor: tokens.chartImpulse
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: prefersReducedMotion() ? 0 : 450 },
      scales: {
        x: {
          grid: { color: tokens.chartGrid },
          ticks: { color: tokens.chartTick, font: { size: 11, family: 'JetBrains Mono' } }
        },
        y: {
          grid: { color: tokens.chartGrid },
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
          backgroundColor: tokens.tooltipBg,
          titleColor: tokens.tooltipText,
          bodyColor: tokens.tooltipText,
          padding: 10,
          cornerRadius: 8,
          callbacks: {
            label: ctxItem => ` ${ctxItem.dataset.label}: ฿${ctxItem.raw.toLocaleString()}`
          }
        }
      }
    }
  });
}

function getSortedCategories(categoryBreakdown) {
  return Object.entries(categoryBreakdown || {}).sort((a, b) => b[1].total_amount - a[1].total_amount);
}

function getCategoryLabel(catKey) {
  const map = I18N[appState.lang]?.catNames || I18N.en.catNames;
  return map[catKey] || catKey;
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
          borderRadius: 4,
          barPercentage: 0.65
        },
        {
          label: t('labelWantsShort'),
          data: wantsSeries,
          backgroundColor: tokens.wants,
          borderRadius: 4,
          barPercentage: 0.65
        }
      ]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: prefersReducedMotion() ? 0 : 450 },
      scales: {
        x: {
          stacked: true,
          grid: { color: tokens.chartGrid },
          ticks: {
            color: tokens.chartTick,
            font: { size: 11, family: 'JetBrains Mono' },
            callback: value => `฿${(value / 1000).toFixed(0)}k`
          }
        },
        y: {
          stacked: true,
          grid: { display: false },
          ticks: { color: tokens.textPrimary, font: { size: 12, weight: '600' } }
        }
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: tokens.tooltipBg,
          titleColor: tokens.tooltipText,
          bodyColor: tokens.tooltipText,
          padding: 10,
          cornerRadius: 8,
          callbacks: {
            afterBody: (items) => {
              if (!items.length) return '';
              const idx = items[0].dataIndex;
              const [, stat] = sorted[idx];
              return `\nTotal: ฿${stat.total_amount.toLocaleString()} (${stat.percentage_of_total}% · ${stat.transaction_count} ${t('txUnitSuffix')})`;
            },
            label: ctxItem => ` ${ctxItem.dataset.label}: ฿${ctxItem.raw.toLocaleString()}`
          }
        }
      }
    }
  });
}

function renderCategoryQuickPills(categoryBreakdown) {
  const container = document.getElementById('category-quick-pills');
  if (!container || !categoryBreakdown) return;

  const sorted = getSortedCategories(categoryBreakdown);
  const allActive = appState.selectedCategory === 'all';

  let html = `
    <button type="button" data-cat-pill="all"
            class="min-h-[34px] px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition whitespace-nowrap"
            style="${allActive
              ? 'background-color: var(--brand-primary); color: var(--brand-on-primary);'
              : 'background-color: var(--bg-subtle); color: var(--text-secondary); border: 1px solid var(--border-default);'}">
      ${t('pillAllCategories')}
    </button>
  `;

  sorted.forEach(([key, stat]) => {
    const active = appState.selectedCategory === key;
    html += `
      <button type="button" data-cat-pill="${escapeHtml(key)}"
              class="min-h-[34px] px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition whitespace-nowrap inline-flex items-center gap-1.5 tabular-nums"
              style="${active
                ? 'background-color: var(--brand-primary); color: var(--brand-on-primary);'
                : 'background-color: var(--bg-subtle); color: var(--text-primary); border: 1px solid var(--border-default);'}">
        <span>${escapeHtml(getCategoryLabel(key))}</span>
        <span class="opacity-75 font-mono-num">${stat.percentage_of_total}%</span>
      </button>
    `;
  });

  container.innerHTML = html;
  container.querySelectorAll('[data-cat-pill]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const cat = e.currentTarget.getAttribute('data-cat-pill');
      selectCategoryFilter(cat, true);
    });
  });
}

function selectCategoryFilter(cat, scrollToTable) {
  appState.selectedCategory = cat || 'all';
  appState.currentPage = 0;

  const selectEl = document.getElementById('table-category-filter');
  if (selectEl) selectEl.value = appState.selectedCategory;

  if (appState.summaryData) {
    renderCategoryQuickPills(appState.summaryData.category_breakdown);
  }
  syncResetButton();
  loadTransactions();

  if (scrollToTable) {
    document.getElementById('section-transactions')?.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth'
    });
  }
}

function formatDayName(rawDayStr) {
  if (!rawDayStr) return '';
  if (appState.lang === 'en') {
    const match = rawDayStr.match(/\(([^)]+)\)/);
    return match ? match[1] : rawDayStr;
  }
  return rawDayStr.split(' ')[0];
}

async function loadHeatmap() {
  const res = await fetch('/api/heatmap');
  if (!res.ok) return;
  const data = await res.json();
  appState.heatmapData = data;

  // Pick highest late-night impulse cell as initial inspector selection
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

  let html = `<div class="grid grid-cols-[76px_repeat(24,minmax(24px,1fr))] gap-1.5 text-center text-[11px]">`;
  html += `<div class="py-1 font-semibold text-left" style="color: var(--text-muted);">${t('heatmapHourCol')}</div>`;

  for (let h = 0; h < 24; h++) {
    const isLate = (h >= 23 || h <= 2);
    html += `
      <div class="py-1 rounded font-mono-num font-semibold"
           style="${isLate ? `background-color: ${tokens.hmLateBg}; color: ${tokens.hmLateText};` : `color: var(--text-muted);`}">
        ${String(h).padStart(2, '0')}
      </div>
    `;
  }

  for (let d = 0; d < 7; d++) {
    const dayLabel = formatDayName(days[d]);
    html += `<div class="text-left font-semibold py-1.5 truncate pr-1" style="color: var(--text-secondary);">${escapeHtml(dayLabel)}</div>`;

    for (let h = 0; h < 24; h++) {
      const cell = matrix[d][h];
      const amt = cell.total_amount;
      const count = cell.transaction_count;
      const imp = cell.impulse_count;
      const isLate = cell.is_late_night;

      let bgColor = tokens.hm0;
      if (amt > 0) {
        const ratio = amt / maxAmt;
        if (ratio > 0.6) bgColor = tokens.hm4;
        else if (ratio > 0.3) bgColor = tokens.hm3;
        else if (ratio > 0.1) bgColor = tokens.hm2;
        else bgColor = tokens.hm1;
      }

      const hasImpulseIndicator = (imp > 0 && isLate);
      const isSelected = selected.d === d && selected.h === h;
      const ariaLabel = `${dayLabel} ${String(h).padStart(2, '0')}:00 — ฿${amt.toLocaleString()}, ${count} ${t('txUnitSuffix')}, ${imp} impulse`;

      html += `
        <button type="button"
                class="hm-cell relative h-7 w-full flex items-center justify-center"
                data-day="${d}"
                data-hour="${h}"
                aria-pressed="${isSelected ? 'true' : 'false'}"
                aria-label="${escapeHtml(ariaLabel)}"
                style="background-color: ${bgColor};">
          ${hasImpulseIndicator ? `<span class="w-2 h-2 rounded-full" style="background-color: var(--semantic-wants); box-shadow: 0 0 0 2px #ffffff;" aria-hidden="true"></span>` : ''}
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

  container.querySelectorAll('.hm-cell').forEach(btn => {
    const dIdx = parseInt(btn.getAttribute('data-day'), 10);
    const hIdx = parseInt(btn.getAttribute('data-hour'), 10);
    btn.addEventListener('mouseenter', () => updateInspectorFromCell(dIdx, hIdx, false));
    btn.addEventListener('focus', () => updateInspectorFromCell(dIdx, hIdx, false));
    btn.addEventListener('click', () => updateInspectorFromCell(dIdx, hIdx, true));
  });

  renderHeatmapInspector(days[selected.d], selected.h, matrix[selected.d][selected.h]);
}

function renderHeatmapInspector(rawDayStr, hour, cell) {
  const inspector = document.getElementById('heatmap-inspector');
  if (!inspector || !cell) return;

  const dayLabel = formatDayName(rawDayStr);
  const hourStr = `${String(hour).padStart(2, '0')}:00–${String(hour).padStart(2, '0')}:59`;
  const isLate = cell.is_late_night;

  inspector.innerHTML = `
    <div class="flex flex-wrap items-center gap-2.5">
      <span class="text-[11px] font-semibold uppercase tracking-wider" style="color: var(--text-muted);">${t('inspectorSlotLabel')}:</span>
      <span class="font-bold font-mono-num" style="color: var(--text-primary);">${escapeHtml(dayLabel)} · ${hourStr}</span>
      <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold"
            style="${isLate
              ? 'background-color: var(--semantic-wants-soft); color: var(--semantic-wants-text); border: 1px solid var(--semantic-wants-border);'
              : 'background-color: var(--bg-surface); color: var(--text-secondary); border: 1px solid var(--border-default);'}">
        ${isLate ? t('inspectorLateNight') : t('inspectorNormalWindow')}
      </span>
    </div>
    <div class="flex flex-wrap items-center gap-4 tabular-nums">
      <span>
        <span style="color: var(--text-secondary);">${t('inspectorSpend')}:</span>
        <strong class="font-mono-num ml-1" style="color: var(--text-primary);">฿${cell.total_amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>
      </span>
      <span>
        <span style="color: var(--text-secondary);">${t('inspectorTx')}:</span>
        <strong class="font-mono-num ml-1" style="color: var(--text-primary);">${cell.transaction_count.toLocaleString()}</strong>
      </span>
      <span>
        <span style="color: var(--text-secondary);">${t('inspectorImpulse')}:</span>
        <strong class="font-mono-num ml-1" style="color: ${cell.impulse_count > 0 ? 'var(--semantic-wants-text)' : 'var(--text-primary)'};">${cell.impulse_count.toLocaleString()}</strong>
      </span>
    </div>
  `;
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

  renderTransactionsTable(data);
}

function renderTransactionsTable(data) {
  const tbody = document.getElementById('transactions-table-body');
  if (!tbody) return;

  if (!data.items || data.items.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" class="px-4 py-10 text-center">
          <p class="text-sm font-semibold" style="color: var(--text-primary);">${t('txEmptyTitle')}</p>
          <p class="text-xs mt-1" style="color: var(--text-secondary);">${t('txEmptyDesc')}</p>
        </td>
      </tr>
    `;
  } else {
    tbody.innerHTML = data.items.map(tx => {
      const categoryBadge = getCategoryBadge(tx.category);
      const isNudge = tx.is_nudge_alert;
      const scoreColor = tx.impulse_score >= appState.nudgeThreshold
        ? 'var(--semantic-wants-text)'
        : (tx.impulse_score >= 40 ? 'var(--semantic-warning-text)' : 'var(--text-secondary)');

      return `
        <tr style="border-bottom: 1px solid var(--border-default); ${isNudge ? 'background-color: var(--semantic-wants-soft);' : ''}">
          <td class="px-4 py-3 font-mono-num whitespace-nowrap">
            <div class="font-medium" style="color: var(--text-primary);">${escapeHtml(tx.date)}</div>
            <div class="text-[11px]" style="color: var(--text-muted);">${escapeHtml(tx.time)}</div>
          </td>
          <td class="px-4 py-3">
            <div class="font-semibold" style="color: var(--text-primary);">${escapeHtml(tx.merchant)}</div>
            ${tx.memo ? `<div class="text-[11px] truncate max-w-xs" style="color: var(--text-secondary);">${escapeHtml(tx.memo)}</div>` : ''}
          </td>
          <td class="px-4 py-3 text-right font-mono-num font-semibold whitespace-nowrap" style="color: var(--text-primary);">
            ฿${tx.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </td>
          <td class="px-4 py-3 whitespace-nowrap">${categoryBadge}</td>
          <td class="px-4 py-3 text-center whitespace-nowrap">
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
                  style="${tx.is_wants
                    ? 'background-color: var(--semantic-wants-soft); color: var(--semantic-wants-text); border: 1px solid var(--semantic-wants-border);'
                    : 'background-color: var(--semantic-needs-soft); color: var(--semantic-needs-text); border: 1px solid var(--semantic-needs-border);'}">
              ${tx.is_wants ? t('labelWantsShort') : t('labelNeedsShort')}
            </span>
          </td>
          <td class="px-4 py-3 text-center whitespace-nowrap">
            <span class="font-mono-num font-bold" style="color: ${scoreColor};">${tx.impulse_score}</span>
          </td>
          <td class="px-4 py-3 text-center whitespace-nowrap">
            ${isNudge
              ? `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold inline-flex items-center gap-1"
                       style="background-color: var(--bg-surface); color: var(--semantic-wants-text); border: 1px solid var(--semantic-wants-border);">
                   <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
                     <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                   </svg>
                   <span>${t('nudgeBadgeText')}</span>
                 </span>`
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
  const hasFilters = appState.selectedCategory !== 'all' || appState.searchQuery.trim() !== '' || appState.isNudgeOnly;
  document.getElementById('btn-reset-filters')?.classList.toggle('hidden', !hasFilters);
}

function resetTransactionFilters() {
  appState.selectedCategory = 'all';
  appState.searchQuery = '';
  appState.isNudgeOnly = false;
  appState.currentPage = 0;

  const searchEl = document.getElementById('table-search');
  const selectEl = document.getElementById('table-category-filter');
  const nudgeEl = document.getElementById('toggle-nudge-only');
  if (searchEl) searchEl.value = '';
  if (selectEl) selectEl.value = 'all';
  if (nudgeEl) nudgeEl.checked = false;
  document.getElementById('btn-clear-search')?.classList.add('hidden');

  if (appState.summaryData) {
    renderCategoryQuickPills(appState.summaryData.category_breakdown);
  }
  syncResetButton();
  loadTransactions();
}

function showPredictError(message) {
  const banner = document.getElementById('predict-error-banner');
  const textEl = document.getElementById('predict-error-text');
  if (!banner || !textEl) return;
  textEl.textContent = message;
  banner.classList.remove('hidden');
  banner.focus();
}

function hidePredictError() {
  document.getElementById('predict-error-banner')?.classList.add('hidden');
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
    <svg class="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24" aria-hidden="true">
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
  if (res.impulse_score_v1 >= 70 || res.impulse_probability_v2 >= 0.70) return t('riskHigh');
  if (res.impulse_score_v1 >= 40 || res.impulse_probability_v2 >= 0.40) return t('riskModerate');
  return t('riskLow');
}

function renderPredictionResult(res) {
  document.getElementById('pred-empty-state')?.classList.add('hidden');
  document.getElementById('pred-result-box')?.classList.remove('hidden');

  document.getElementById('pred-category-name').textContent = getCategoryLabel(res.predicted_category);
  document.getElementById('pred-category-conf').textContent = `${t('confPrefix')} ${(res.category_confidence * 100).toFixed(1)}%`;

  const nwTag = document.getElementById('pred-needs-wants-tag');
  nwTag.textContent = res.is_wants ? t('wantsLabelFull') : t('needsLabelFull');
  nwTag.style.color = res.is_wants ? 'var(--semantic-wants)' : 'var(--semantic-needs)';

  const nwReason = document.getElementById('pred-needs-wants-reason');
  nwReason.textContent = formatNeedsWantsReason(res);

  document.getElementById('pred-v1-score').textContent = res.impulse_score_v1;
  document.getElementById('pred-score-bar').style.width = `${Math.min(100, Math.max(0, res.impulse_score_v1))}%`;

  const suffix = t('ptsSuffix');
  document.getElementById('chip-late').textContent = `${res.score_breakdown.late_night_score} ${suffix}`;
  document.getElementById('chip-payday').textContent = `${res.score_breakdown.payday_score} ${suffix}`;
  document.getElementById('chip-wants').textContent = `${res.score_breakdown.wants_score} ${suffix}`;
  document.getElementById('chip-anomaly').textContent = `${res.score_breakdown.anomaly_score} ${suffix}`;

  document.getElementById('pred-v2-prob').textContent = `${(res.impulse_probability_v2 * 100).toFixed(1)}%`;

  const riskBadge = document.getElementById('pred-risk-badge');
  riskBadge.textContent = formatRiskLabel(res);
  if (res.is_nudge_alert || res.impulse_score_v1 >= 70 || res.impulse_probability_v2 >= 0.70) {
    riskBadge.style.backgroundColor = 'var(--semantic-wants-soft)';
    riskBadge.style.color = 'var(--semantic-wants-text)';
    riskBadge.style.border = '1px solid var(--semantic-wants-border)';
  } else if (res.impulse_score_v1 >= 40 || res.impulse_probability_v2 >= 0.40) {
    riskBadge.style.backgroundColor = 'var(--semantic-warning-soft)';
    riskBadge.style.color = 'var(--semantic-warning-text)';
    riskBadge.style.border = '1px solid var(--semantic-warning-border)';
  } else {
    riskBadge.style.backgroundColor = 'var(--semantic-needs-soft)';
    riskBadge.style.color = 'var(--semantic-needs-text)';
    riskBadge.style.border = '1px solid var(--semantic-needs-border)';
  }

  document.getElementById('pred-nudge-box')?.classList.toggle('hidden', !res.is_nudge_alert);
}

function renderMetricsModalBody(data) {
  const container = document.getElementById('modal-metrics-body');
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
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 tabular-nums">
      <div class="surface-subtle rounded-xl p-3.5">
        <span class="block text-[11px] font-semibold uppercase" style="color: var(--text-muted);">Category Classifier</span>
        <strong class="text-sm mt-1 block" style="color: var(--text-primary);">${escapeHtml(loaded.category_model || 'Logistic Regression')}</strong>
      </div>
      <div class="surface-subtle rounded-xl p-3.5">
        <span class="block text-[11px] font-semibold uppercase" style="color: var(--text-muted);">Impulse v2 Model</span>
        <strong class="text-sm mt-1 block" style="color: var(--text-primary);">${escapeHtml(loaded.impulse_v2_model || 'Logistic Regression')}</strong>
      </div>
      <div class="surface-subtle rounded-xl p-3.5">
        <span class="block text-[11px] font-semibold uppercase" style="color: var(--text-muted);">Nudge Threshold</span>
        <strong class="text-sm font-mono-num mt-1 block" style="color: var(--semantic-warning-text);">Score ≥ ${data.nudge_threshold ?? 70}</strong>
      </div>
    </div>

    <div class="space-y-2">
      <h3 class="text-sm font-bold" style="color: var(--text-primary);">Phase 1 — Thai/EN Expense Categorization (662 Test Tx · 20% Unseen Merchants)</h3>
      <div class="overflow-x-auto rounded-xl" style="border: 1px solid var(--border-default);">
        <table class="w-full text-left text-xs tabular-nums">
          <thead class="surface-subtle" style="color: var(--text-secondary); border-bottom: 1px solid var(--border-default);">
            <tr>
              <th class="px-3 py-2.5">Model</th>
              <th class="px-3 py-2.5 text-right">Accuracy</th>
              <th class="px-3 py-2.5 text-right">Macro-F1</th>
              <th class="px-3 py-2.5 text-right">Weighted-F1</th>
            </tr>
          </thead>
          <tbody>
            <tr style="border-bottom: 1px solid var(--border-default);">
              <td class="px-3 py-2 font-medium">Keyword Baseline</td>
              <td class="px-3 py-2 text-right font-mono-num">${pct(p1Models.baseline?.accuracy)}</td>
              <td class="px-3 py-2 text-right font-mono-num">${dec(p1Models.baseline?.macro_f1)}</td>
              <td class="px-3 py-2 text-right font-mono-num">${pct(p1Models.baseline?.weighted_f1)}</td>
            </tr>
            <tr style="border-bottom: 1px solid var(--border-default); background-color: var(--brand-soft);">
              <td class="px-3 py-2 font-bold" style="color: var(--brand-soft-text);">Logistic Regression (Selected)</td>
              <td class="px-3 py-2 text-right font-mono-num font-bold">${pct(p1Models.logistic_regression?.accuracy)}</td>
              <td class="px-3 py-2 text-right font-mono-num font-bold">${dec(p1Models.logistic_regression?.macro_f1)}</td>
              <td class="px-3 py-2 text-right font-mono-num font-bold">${pct(p1Models.logistic_regression?.weighted_f1)}</td>
            </tr>
            <tr>
              <td class="px-3 py-2 font-medium">LightGBM</td>
              <td class="px-3 py-2 text-right font-mono-num">${pct(p1Models.lightgbm?.accuracy)}</td>
              <td class="px-3 py-2 text-right font-mono-num">${dec(p1Models.lightgbm?.macro_f1)}</td>
              <td class="px-3 py-2 text-right font-mono-num">${pct(p1Models.lightgbm?.weighted_f1)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs tabular-nums pt-1">
        <div class="surface-subtle rounded-lg px-3 py-2 flex justify-between">
          <span style="color: var(--text-secondary);">Seen Merchant Acc:</span>
          <strong class="font-mono-num">${pct(overlap.seen_merchant_accuracy)}</strong>
        </div>
        <div class="surface-subtle rounded-lg px-3 py-2 flex justify-between">
          <span style="color: var(--text-secondary);">Unseen Merchant Acc:</span>
          <strong class="font-mono-num" style="color: var(--semantic-needs-text);">${pct(overlap.unseen_merchant_accuracy)}</strong>
        </div>
        <div class="surface-subtle rounded-lg px-3 py-2 flex justify-between">
          <span style="color: var(--text-secondary);">Generalization Gap:</span>
          <strong class="font-mono-num">${pct(overlap.generalization_gap)}</strong>
        </div>
      </div>
    </div>

    <div class="space-y-2">
      <h3 class="text-sm font-bold" style="color: var(--text-primary);">Phase 2 — Needs/Wants (${pct(p2nw.value)} Acc) &amp; Dual Impulse Risk Scoring</h3>
      <div class="overflow-x-auto rounded-xl" style="border: 1px solid var(--border-default);">
        <table class="w-full text-left text-xs tabular-nums">
          <thead class="surface-subtle" style="color: var(--text-secondary); border-bottom: 1px solid var(--border-default);">
            <tr>
              <th class="px-3 py-2.5">Engine</th>
              <th class="px-3 py-2.5 text-right">Precision</th>
              <th class="px-3 py-2.5 text-right">Recall</th>
              <th class="px-3 py-2.5 text-right">F1-Score</th>
              <th class="px-3 py-2.5 text-right">ROC-AUC</th>
            </tr>
          </thead>
          <tbody>
            <tr style="border-bottom: 1px solid var(--border-default);">
              <td class="px-3 py-2 font-medium">v1 Rule-Based (Baseline)</td>
              <td class="px-3 py-2 text-right font-mono-num">${pct(v1.precision)}</td>
              <td class="px-3 py-2 text-right font-mono-num">${pct(v1.recall)}</td>
              <td class="px-3 py-2 text-right font-mono-num">${dec(v1.f1_score)}</td>
              <td class="px-3 py-2 text-right font-mono-num">${dec(v1.roc_auc)}</td>
            </tr>
            <tr style="border-bottom: 1px solid var(--border-default); background-color: var(--brand-soft);">
              <td class="px-3 py-2 font-bold" style="color: var(--brand-soft-text);">v2 ML Logistic Regression (5-Fold CV F1: ${dec(v2cv.mean_f1)})</td>
              <td class="px-3 py-2 text-right font-mono-num font-bold">${pct(v2.precision)}</td>
              <td class="px-3 py-2 text-right font-mono-num font-bold">${pct(v2.recall)}</td>
              <td class="px-3 py-2 text-right font-mono-num font-bold">${dec(v2.f1_score)}</td>
              <td class="px-3 py-2 text-right font-mono-num font-bold">${dec(v2.roc_auc)}</td>
            </tr>
            <tr>
              <td class="px-3 py-2 font-medium">v2 ML LightGBM</td>
              <td class="px-3 py-2 text-right font-mono-num">${pct(v2lgbm.precision)}</td>
              <td class="px-3 py-2 text-right font-mono-num">${pct(v2lgbm.recall)}</td>
              <td class="px-3 py-2 text-right font-mono-num">${dec(v2lgbm.f1_score)}</td>
              <td class="px-3 py-2 text-right font-mono-num">${dec(v2lgbm.roc_auc)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    ${p2imp.data_leakage_disclaimer ? `
      <div class="p-3.5 rounded-xl text-xs leading-relaxed"
           style="background-color: var(--semantic-warning-soft); border: 1px solid var(--semantic-warning-border); color: var(--semantic-warning-text);">
        <strong class="block font-semibold mb-0.5">Methodological Transparency</strong>
        <span>${escapeHtml(p2imp.data_leakage_disclaimer)}</span>
      </div>
    ` : ''}
  `;
}

function getCategoryBadge(cat) {
  const label = escapeHtml(getCategoryLabel(cat.toLowerCase()));
  const base = 'px-2.5 py-0.5 rounded-full text-[11px] font-semibold inline-block whitespace-nowrap';
  switch (cat.toLowerCase()) {
    case 'food':
      return `<span class="${base}" style="background-color: var(--semantic-needs-soft); color: var(--semantic-needs-text); border: 1px solid var(--semantic-needs-border);">${label}</span>`;
    case 'shopping':
      return `<span class="${base}" style="background-color: var(--semantic-wants-soft); color: var(--semantic-wants-text); border: 1px solid var(--semantic-wants-border);">${label}</span>`;
    case 'transport':
      return `<span class="${base}" style="background-color: var(--brand-soft); color: var(--brand-soft-text); border: 1px solid var(--brand-border);">${label}</span>`;
    case 'bills':
      return `<span class="${base}" style="background-color: var(--semantic-warning-soft); color: var(--semantic-warning-text); border: 1px solid var(--semantic-warning-border);">${label}</span>`;
    case 'entertainment':
      return `<span class="${base} bg-purple-500/10 text-purple-600 dark:text-purple-300 border border-purple-500/25">${label}</span>`;
    default:
      return `<span class="${base} surface-subtle" style="color: var(--text-secondary);">${label}</span>`;
  }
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
