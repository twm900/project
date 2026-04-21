const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.title = "마케팅 주간 보고서 v2 - 인사이트 중심";

// ─── 색상 팔레트 ───────────────────────────────────────────────────
const C = {
  navy:      "1E2761",
  navyDark:  "141B4D",
  navyLight: "2A3A8A",
  iceBlue:   "CADCFC",
  blue:      "0EA5E9",
  teal:      "0D9488",
  white:     "FFFFFF",
  offWhite:  "F8FAFF",
  gray:      "64748B",
  lightGray: "E2E8F0",
  dark:      "1E293B",
  red:       "EF4444",
  redLight:  "FEE2E2",
  green:     "10B981",
  greenLight:"D1FAE5",
  amber:     "F59E0B",
  amberLight:"FEF3C7",
  purple:    "7C3AED",
  purpleLight:"EDE9FE",
};

const makeShadow = () => ({
  type: "outer", blur: 8, offset: 3, angle: 135, color: "000000", opacity: 0.09
});

// ─── 공통 헤더 함수 ────────────────────────────────────────────────
function addHeader(s, title, subtitle, accentColor) {
  const acc = accentColor || C.blue;
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.92, fill: { color: C.navy }, line: { color: C.navy } });
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0.92, w: 10, h: 0.06, fill: { color: acc }, line: { color: acc } });
  s.addText(title, { x: 0.45, y: 0, w: subtitle ? 7 : 9.1, h: 0.92, fontSize: 20, color: C.white, bold: true, valign: "middle", margin: 0 });
  if (subtitle) {
    s.addShape(pres.shapes.RECTANGLE, { x: 7.8, y: 0.16, w: 1.85, h: 0.6, fill: { color: C.navyDark }, line: { color: C.navyDark } });
    s.addText(subtitle, { x: 7.8, y: 0.16, w: 1.85, h: 0.6, fontSize: 9.5, color: C.iceBlue, align: "center", valign: "middle", margin: 0 });
  }
}

// ─── 공통 인사이트 박스 함수 ──────────────────────────────────────
function addInsightBox(s, x, y, w, h, label, text, color) {
  const col = color || C.blue;
  s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: C.offWhite }, line: { color: C.lightGray, width: 0.5 }, shadow: makeShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x, y, w: 0.07, h, fill: { color: col }, line: { color: col } });
  s.addShape(pres.shapes.RECTANGLE, { x: x + 0.15, y: y + 0.1, w: w * 0.28, h: 0.22, fill: { color: col }, line: { color: col } });
  s.addText(label, { x: x + 0.15, y: y + 0.1, w: w * 0.28, h: 0.22, fontSize: 8, color: C.white, bold: true, align: "center", valign: "middle", margin: 0 });
  s.addText(text, { x: x + 0.15, y: y + 0.37, w: w - 0.3, h: h - 0.47, fontSize: 9.5, color: C.dark, margin: 0 });
}

// ─── 슬라이드 1: 표지 ─────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.navy };

  s.addShape(pres.shapes.RECTANGLE, { x: 7.6, y: 0, w: 2.4, h: 5.625, fill: { color: C.navyDark }, line: { color: C.navyDark } });
  s.addShape(pres.shapes.RECTANGLE, { x: 9.3, y: 0, w: 0.7, h: 5.625, fill: { color: C.blue }, line: { color: C.blue } });

  s.addText("MARKETING WEEKLY REPORT", {
    x: 0.6, y: 1.5, w: 6.5, h: 0.35, fontSize: 9.5, color: C.iceBlue, bold: true, charSpacing: 5, margin: 0,
  });
  s.addText("마케팅 주간 보고서", {
    x: 0.6, y: 1.9, w: 6.5, h: 0.9, fontSize: 40, color: C.white, bold: true, margin: 0,
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y: 2.82, w: 2.8, h: 0.05, fill: { color: C.blue }, line: { color: C.blue } });
  s.addText("2026년 3월 W4 · 인사이트 중심 분석", {
    x: 0.6, y: 2.95, w: 6.5, h: 0.38, fontSize: 13.5, color: C.iceBlue, margin: 0,
  });

  // 핵심 질문 3개
  const qs = [
    { q: "Q1", text: "W4 성과는 지속 가능한가?" },
    { q: "Q2", text: "어디에 더 쓰고 어디를 줄여야 하는가?" },
    { q: "Q3", text: "다음 주 무엇을 테스트해야 하는가?" },
  ];
  qs.forEach((item, i) => {
    const y = 3.55 + i * 0.47;
    s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y, w: 0.42, h: 0.33, fill: { color: C.blue }, line: { color: C.blue } });
    s.addText(item.q, { x: 0.6, y, w: 0.42, h: 0.33, fontSize: 8.5, color: C.white, bold: true, align: "center", valign: "middle", margin: 0 });
    s.addText(item.text, { x: 1.1, y: y + 0.02, w: 5.5, h: 0.3, fontSize: 11.5, color: C.white, margin: 0 });
  });

  s.addText("데이터 출처: Google Sheets  |  분석: Claude  |  2026.04.21", {
    x: 0.6, y: 5.2, w: 6, h: 0.28, fontSize: 9, color: "6B85B8", margin: 0,
  });

  // 오른쪽 장식
  const bars = [
    [7.88, 3.2, 0.28, 1.8],
    [8.28, 2.6, 0.28, 2.4],
    [8.68, 1.9, 0.28, 3.1],
    [9.08, 1.2, 0.28, 3.8],
  ];
  const barColors = ["3B6FCF", C.blue, "5EEAD4", "A0C4FF"];
  bars.forEach(([x, y, w, h], i) => {
    s.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: barColors[i] }, line: { color: barColors[i] } });
  });
}

// ─── 슬라이드 2: W3 이상치 ─────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.offWhite };
  addHeader(s, "W3 이상치 분석", "3월 17일 주차", C.red);

  // 핵심 메시지 배너
  s.addShape(pres.shapes.RECTANGLE, { x: 0.4, y: 1.12, w: 9.2, h: 0.58, fill: { color: C.redLight }, line: { color: C.red, width: 0.8 } });
  s.addText("핵심 메시지: W3 ROAS 3.02 급락은 광고비 소폭 감소(-4.3%)로 설명되지 않는다 — 구조적 원인이 존재한다", {
    x: 0.55, y: 1.12, w: 9.0, h: 0.58, fontSize: 11, color: "991B1B", bold: true, valign: "middle", margin: 0,
  });

  // 주차별 비교 데이터 카드 (4개)
  const weeks = [
    { week: "W1", roas: "3.28", cpa: "45,699", traffic: "12,400", cvr: "1.50%", budget: "850만", marker: false },
    { week: "W2", roas: "3.42", cpa: "43,810", traffic: "13,100", cvr: "1.60%", budget: "920만", marker: false },
    { week: "W3", roas: "3.02", cpa: "49,718", traffic: "11,800", cvr: "1.50%", budget: "880만", marker: true },
    { week: "W4", roas: "3.92", cpa: "38,306", traffic: "14,200", cvr: "1.75%", budget: "950만", marker: false },
  ];

  weeks.forEach((w, i) => {
    const x = 0.35 + i * 2.3;
    const y = 1.9;
    const isOutlier = w.marker;
    const cardColor = isOutlier ? C.redLight : C.white;
    const borderColor = isOutlier ? C.red : C.lightGray;

    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 2.1, h: 2.7, fill: { color: cardColor }, line: { color: borderColor, width: isOutlier ? 1.5 : 0.5 }, shadow: makeShadow() });

    const topColor = isOutlier ? C.red : C.navy;
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 2.1, h: 0.4, fill: { color: topColor }, line: { color: topColor } });
    s.addText(w.week + (isOutlier ? " ⚠" : ""), { x, y, w: 2.1, h: 0.4, fontSize: 14, color: C.white, bold: true, align: "center", valign: "middle", margin: 0 });

    const rows = [
      { label: "광고비", val: w.budget },
      { label: "유입수", val: w.traffic },
      { label: "전환율", val: w.cvr },
      { label: "CPA", val: w.cpa + "원" },
      { label: "ROAS", val: w.roas },
    ];
    rows.forEach((r, ri) => {
      const ry = y + 0.5 + ri * 0.43;
      s.addText(r.label, { x: x + 0.1, y: ry, w: 0.9, h: 0.35, fontSize: 9.5, color: C.gray, margin: 0 });
      const isRoas = r.label === "ROAS";
      const isCpa = r.label === "CPA";
      const valColor = isOutlier && (isRoas || isCpa) ? C.red : C.dark;
      const valBold = isOutlier && (isRoas || isCpa);
      s.addText(r.val, { x: x + 1.0, y: ry, w: 1.0, h: 0.35, fontSize: 9.5, color: valColor, bold: valBold, align: "right", margin: 0 });
    });
  });

  // W3 원인 가설 박스
  s.addShape(pres.shapes.RECTANGLE, { x: 0.35, y: 4.75, w: 9.3, h: 0.68, fill: { color: C.amberLight }, line: { color: C.amber, width: 0.5 } });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.35, y: 4.75, w: 0.07, h: 0.68, fill: { color: C.amber }, line: { color: C.amber } });
  s.addText([
    { text: "W3 이상치 가능 원인  ", options: { bold: true, color: "92400E" } },
    { text: "① SNS 광고 소재 피로 (W3에서 SNS 최대집행 350만) → 클릭 품질 저하  ", options: { color: C.dark } },
    { text: "② 경쟁사 동기간 광고 집중 또는 CPC 급등  ", options: { color: C.dark } },
    { text: "③ 랜딩 페이지 트래픽 품질 미스매치  ", options: { color: C.dark } },
  ], { x: 0.5, y: 4.75, w: 9.1, h: 0.68, fontSize: 9.5, valign: "middle", margin: 0 });
}

// ─── 슬라이드 3: W4 성과의 진실 ──────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.offWhite };
  addHeader(s, "W4 성과 분해 — 진짜 원인은 무엇인가?", "어트리뷰션 분석", C.purple);

  s.addShape(pres.shapes.RECTANGLE, { x: 0.4, y: 1.12, w: 9.2, h: 0.58, fill: { color: C.purpleLight }, line: { color: C.purple, width: 0.8 } });
  s.addText("핵심 메시지: W4 ROAS 3.92의 상당 부분은 W3 SNS 350만 투자의 검색 지연 전환 효과이며, W4 자체 효율은 과대평가될 수 있다", {
    x: 0.55, y: 1.12, w: 9.0, h: 0.58, fontSize: 10.5, color: "5B21B6", bold: true, valign: "middle", margin: 0,
  });

  // SNS 어트리뷰션 테이블 (핵심)
  const hStyle = { fill: { color: C.navy }, color: C.white, bold: true, align: "center" };
  const headers = [
    { text: "주차", options: hStyle },
    { text: "SNS 광고비", options: hStyle },
    { text: "당주\n직접전환", options: hStyle },
    { text: "다음주\n검색전환", options: hStyle },
    { text: "2주후\n검색전환", options: hStyle },
    { text: "합산\n기여전환", options: hStyle },
    { text: "실제 CPA\n(합산기준)", options: hStyle },
  ];

  const attrData = [
    { week: "W1", budget: "300만", direct: 42, next: 130, twoWeek: 162, total: 334, cpa: "8,982원", highlight: false },
    { week: "W2", budget: "150만", direct: 23, next: 118, twoWeek: 168, total: 309, cpa: "4,854원", highlight: false },
    { week: "W3", budget: "350만", direct: 55, next: 142, twoWeek: null, total: "197+", cpa: "미확정", highlight: true },
    { week: "W4", budget: "100만", direct: 12, next: null, twoWeek: null, total: "12+", cpa: "미확정", highlight: false },
  ];

  const stripColors = [C.white, C.offWhite];
  const tableData = [headers, ...attrData.map((row, ri) => {
    const fill = row.highlight ? { color: C.purpleLight } : { color: stripColors[ri % 2] };
    const textColor = row.highlight ? C.purple : C.dark;
    return [
      { text: row.week, options: { fill, color: textColor, bold: true, align: "center" } },
      { text: row.budget, options: { fill, color: textColor, align: "right" } },
      { text: String(row.direct), options: { fill, color: textColor, align: "center" } },
      { text: row.next ? String(row.next) : "측정중", options: { fill, color: row.next ? textColor : C.gray, align: "center", italic: !row.next } },
      { text: row.twoWeek ? String(row.twoWeek) : "측정중", options: { fill, color: row.twoWeek ? textColor : C.gray, align: "center", italic: !row.twoWeek } },
      { text: String(row.total), options: { fill, color: row.highlight ? C.purple : C.blue, bold: true, align: "center" } },
      { text: row.cpa, options: { fill, color: row.cpa === "미확정" ? C.gray : C.green, bold: row.cpa !== "미확정", align: "right" } },
    ];
  })];

  s.addTable(tableData, {
    x: 0.4, y: 1.85, w: 9.2, h: 2.0,
    colW: [0.7, 1.2, 1.2, 1.3, 1.3, 1.3, 1.6],
    border: { pt: 0.5, color: C.lightGray },
    fontSize: 10,
    rowH: 0.42,
  });

  // W4 이월효과 분석
  s.addShape(pres.shapes.RECTANGLE, { x: 0.4, y: 4.05, w: 4.45, h: 1.35, fill: { color: C.white }, line: { color: C.lightGray, width: 0.5 }, shadow: makeShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.4, y: 4.05, w: 0.07, h: 1.35, fill: { color: C.purple }, line: { color: C.purple } });
  s.addText("W4 전환 248건 분해 추정", { x: 0.57, y: 4.1, w: 4.1, h: 0.3, fontSize: 11, color: C.dark, bold: true, margin: 0 });
  s.addText([
    { text: "· W3 SNS→검색 이월 기여분: ", options: { color: C.purple } },
    { text: "~142건 (57%)\n", options: { bold: true, color: C.purple } },
    { text: "· W4 자체 광고 기여분: ", options: { color: C.gray } },
    { text: "~106건 (43%)\n", options: { color: C.dark } },
    { text: "→ 순수 W4 ROAS 추정: ", options: { color: C.gray } },
    { text: "~1.7 (실망스러운 수치)", options: { bold: true, color: C.red } },
  ], { x: 0.57, y: 4.43, w: 4.15, h: 0.9, fontSize: 9.5, margin: 0 });

  // 가정 박스
  s.addShape(pres.shapes.RECTANGLE, { x: 5.05, y: 4.05, w: 4.55, h: 1.35, fill: { color: C.amberLight }, line: { color: C.amber, width: 0.5 }, shadow: makeShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x: 5.05, y: 4.05, w: 0.07, h: 1.35, fill: { color: C.amber }, line: { color: C.amber } });
  s.addText("가정 (Assumption)", { x: 5.22, y: 4.1, w: 4.2, h: 0.3, fontSize: 11, color: "92400E", bold: true, margin: 0 });
  s.addText([
    { text: "① W3 SNS→다음주 검색전환 142건이 W4에 귀속\n", options: {} },
    { text: "② 이월 전환의 객단가는 전체 평균(15만)과 동일\n", options: {} },
    { text: "③ W4 자체 광고비 950만 전체가 순수 기여\n", options: {} },
    { text: "⚠ 실제 이월 비율은 검색 쿼리 데이터 없이 미확인", options: { italic: true, color: C.gray } },
  ], { x: 5.22, y: 4.43, w: 4.25, h: 0.9, fontSize: 9, color: C.dark, margin: 0 });
}

// ─── 슬라이드 4: 채널 효율 격차 ──────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.offWhite };
  addHeader(s, "채널 효율 격차 — ROAS 18배 차이", "W4 채널별 분석", C.teal);

  s.addShape(pres.shapes.RECTANGLE, { x: 0.4, y: 1.12, w: 9.2, h: 0.58, fill: { color: C.greenLight }, line: { color: C.teal, width: 0.8 } });
  s.addText("핵심 메시지: 이메일(ROAS 8.2)과 디스플레이(ROAS 0.45) 간 격차 18배 — 예산 재배분으로 즉각적 전체 ROAS 개선 가능", {
    x: 0.55, y: 1.12, w: 9.0, h: 0.58, fontSize: 10.5, color: "065F46", bold: true, valign: "middle", margin: 0,
  });

  // 채널 ROAS 시각화 (가로 막대)
  const channels = [
    { name: "이메일", roas: 8.2, budget: 50, revenue: 744, cpa: 16129, aov: 24, color: C.teal, note: "최우선 확장" },
    { name: "검색광고", roas: 5.1, budget: 400, revenue: 1988, cpa: 28169, aov: 14, color: C.blue, note: "핵심 채널 유지" },
    { name: "SNS", roas: 2.8, budget: 300, revenue: 748, cpa: 44118, aov: 11, color: C.purple, note: "어트리뷰션 재산정 필요" },
    { name: "디스플레이", roas: 0.45, budget: 200, revenue: 63, cpa: 285714, aov: 9, color: C.red, note: "⚠ 즉시 재검토" },
  ];

  const maxRoas = 8.2;
  channels.forEach((ch, i) => {
    const y = 1.88 + i * 0.82;
    const barW = (ch.roas / maxRoas) * 5.8;

    // 채널명
    s.addText(ch.name, { x: 0.4, y: y + 0.24, w: 1.2, h: 0.32, fontSize: 11.5, color: C.dark, bold: true, margin: 0 });
    // 예산
    s.addText(`예산 ${ch.budget}만`, { x: 0.4, y: y + 0.54, w: 1.2, h: 0.24, fontSize: 8.5, color: C.gray, margin: 0 });

    // 막대
    s.addShape(pres.shapes.RECTANGLE, { x: 1.7, y: y + 0.18, w: 5.85, h: 0.44, fill: { color: C.lightGray }, line: { color: C.lightGray } });
    if (barW > 0) {
      s.addShape(pres.shapes.RECTANGLE, { x: 1.7, y: y + 0.18, w: barW, h: 0.44, fill: { color: ch.color }, line: { color: ch.color } });
    }
    s.addText(`ROAS ${ch.roas}`, { x: 1.72, y: y + 0.22, w: barW > 1.2 ? barW - 0.1 : 1.0, h: 0.36, fontSize: 11, color: C.white, bold: true, align: barW > 1.2 ? "right" : "left", margin: 0 });

    // 우측 지표
    s.addText(`매출 ${ch.revenue.toLocaleString()}만  /  객단가 ${ch.aov}만  /  CPA ${ch.cpa.toLocaleString()}원`, {
      x: 7.6, y: y + 0.24, w: 2.05, h: 0.28, fontSize: 8.5, color: C.gray, margin: 0,
    });
    // 액션 태그
    const tagColor = ch.roas >= 5 ? C.teal : ch.roas >= 2.5 ? C.blue : C.red;
    s.addShape(pres.shapes.RECTANGLE, { x: 7.6, y: y + 0.52, w: 1.7, h: 0.22, fill: { color: tagColor }, line: { color: tagColor } });
    s.addText(ch.note, { x: 7.6, y: y + 0.52, w: 1.7, h: 0.22, fontSize: 7.5, color: C.white, bold: true, align: "center", valign: "middle", margin: 0 });
  });

  // 비용 재배분 시뮬레이션
  s.addShape(pres.shapes.RECTANGLE, { x: 0.4, y: 5.12, w: 9.2, h: 0.36, fill: { color: C.greenLight }, line: { color: C.teal, width: 0.5 } });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.4, y: 5.12, w: 0.07, h: 0.36, fill: { color: C.teal }, line: { color: C.teal } });
  s.addText("시뮬레이션: 디스플레이 200만 → 이메일 100만 + 검색 100만 재배분 시, 전체 ROAS 3.92 → 약 4.35 개선 추정 (가정: 이메일/검색 효율 선형 유지)", {
    x: 0.55, y: 5.12, w: 9.0, h: 0.36, fontSize: 9, color: "065F46", bold: false, valign: "middle", margin: 0,
  });
}

// ─── 슬라이드 5: 신규 전환 악화 vs 재방문 개선 ────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.offWhite };
  addHeader(s, "전환율 상승의 이면 — 재방문이 성과를 가리고 있다", "신규 vs 재방문 분석");

  s.addShape(pres.shapes.RECTANGLE, { x: 0.4, y: 1.12, w: 9.2, h: 0.58, fill: { color: C.iceBlue }, line: { color: C.blue, width: 0.8 } });
  s.addText("핵심 메시지: 전체 전환율 1.5%→1.75% 개선은 재방문 비중 증가 때문이며, 신규 전환율은 W1 0.90%→W4 0.55%로 악화 중", {
    x: 0.55, y: 1.12, w: 9.0, h: 0.58, fontSize: 10.5, color: C.navy, bold: true, valign: "middle", margin: 0,
  });

  // 차트
  s.addChart(pres.charts.LINE, [
    { name: "신규 전환율(%)", labels: ["W1", "W2", "W3", "W4"], values: [0.90, 0.85, 0.70, 0.55] },
    { name: "재방문 전환율(%)", labels: ["W1", "W2", "W3", "W4"], values: [4.20, 4.50, 4.80, 5.10] },
    { name: "전체 전환율(%)", labels: ["W1", "W2", "W3", "W4"], values: [1.5, 1.6, 1.5, 1.75] },
  ], {
    x: 0.35, y: 1.85, w: 5.3, h: 3.25,
    chartColors: [C.amber, C.teal, C.blue],
    chartArea: { fill: { color: C.white }, roundedCorners: false },
    catAxisLabelColor: C.gray,
    valAxisLabelColor: C.gray,
    valGridLine: { color: C.lightGray, size: 0.5 },
    catGridLine: { style: "none" },
    lineSize: 2.5,
    lineSmooth: true,
    showValue: true,
    dataLabelFontSize: 9,
    showLegend: true,
    legendPos: "b",
    legendFontSize: 9,
    showTitle: true,
    title: "주차별 전환율 3가지 추이 (%)",
    titleFontSize: 11,
    titleColor: C.dark,
  });

  // 오른쪽 인사이트 패널
  const panels = [
    {
      title: "신규 비중: 78% → 58%",
      body: "4주 만에 20%p 감소\n신규 획득 채널(SNS, 디스플레이)의 효율 저하 또는 재방문 마케팅(이메일, 리타게팅) 강화 효과",
      color: C.amber,
    },
    {
      title: "재방문 전환율: 4.2% → 5.1%",
      body: "4주 연속 상승 (+0.9%p)\n기존 고객의 구매 의향 강화\n→ CRM·리텐션 전략이 작동 중",
      color: C.teal,
    },
    {
      title: "신규 전환율: 0.90% → 0.55%",
      body: "위험 신호: 4주 연속 하락\n신규 유입의 관심도·구매 준비도 저하\n→ 랜딩 최적화 또는 소재 개선 긴급",
      color: C.red,
    },
  ];
  panels.forEach((p, i) => {
    const y = 1.85 + i * 1.08;
    addInsightBox(s, 5.85, y, 3.75, 0.95, p.title, p.body, p.color);
  });
}

// ─── 슬라이드 6: SNS 라스트클릭 함정 ─────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.offWhite };
  addHeader(s, "SNS 라스트클릭 함정 — 실제 CPA는 8분의 1", "어트리뷰션 심층 분석", C.purple);

  s.addShape(pres.shapes.RECTANGLE, { x: 0.4, y: 1.12, w: 9.2, h: 0.58, fill: { color: C.purpleLight }, line: { color: C.purple, width: 0.8 } });
  s.addText("핵심 메시지: SNS 라스트클릭 CPA 44,118원은 과장된 수치 — 2주 합산 어트리뷰션 적용 시 W1 실제 CPA ≈ 8,982원", {
    x: 0.55, y: 1.12, w: 9.0, h: 0.58, fontSize: 10.5, color: "5B21B6", bold: true, valign: "middle", margin: 0,
  });

  // 플로우 다이어그램 (SNS → 검색 → 전환)
  const flowSteps = [
    { label: "SNS 광고\n노출·인지", color: C.purple, pct: null },
    { label: "당주\n직접전환", color: C.blue, pct: "13%" },
    { label: "1주후\n검색전환", color: C.teal, pct: "39%" },
    { label: "2주후\n검색전환", color: C.green, pct: "48%" },
  ];

  flowSteps.forEach((step, i) => {
    const x = 0.4 + i * 2.3;
    const y = 1.85;
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 2.0, h: 0.7, fill: { color: step.color }, line: { color: step.color } });
    s.addText(step.label, { x, y, w: 2.0, h: 0.7, fontSize: 10.5, color: C.white, bold: true, align: "center", valign: "middle", margin: 0 });
    if (step.pct) {
      s.addShape(pres.shapes.RECTANGLE, { x: x + 0.4, y: y + 0.7, w: 1.2, h: 0.3, fill: { color: step.color }, line: { color: step.color } });
      s.addText(`W1 기준 ${step.pct}`, { x: x + 0.4, y: y + 0.7, w: 1.2, h: 0.3, fontSize: 8.5, color: C.white, align: "center", valign: "middle", margin: 0 });
    }
    if (i < 3) {
      s.addText("▶", { x: x + 2.02, y: y + 0.22, w: 0.25, h: 0.3, fontSize: 14, color: C.gray, margin: 0 });
    }
  });

  // W1 사례 분해 박스
  s.addShape(pres.shapes.RECTANGLE, { x: 0.4, y: 3.1, w: 4.35, h: 1.8, fill: { color: C.white }, line: { color: C.lightGray, width: 0.5 }, shadow: makeShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.4, y: 3.1, w: 4.35, h: 0.38, fill: { color: C.purple }, line: { color: C.purple } });
  s.addText("W1 사례 — SNS 300만원 투자 결과", { x: 0.48, y: 3.1, w: 4.2, h: 0.38, fontSize: 11, color: C.white, bold: true, valign: "middle", margin: 0 });

  const w1rows = [
    ["라스트클릭 기준", "직접전환 42건", "CPA 71,429원"],
    ["2주 합산 기준", "기여전환 334건", "CPA 8,982원"],
    ["차이 (배율)", "—", "7.95배 차이"],
  ];
  w1rows.forEach((row, ri) => {
    const ry = 3.58 + ri * 0.43;
    const bgColor = ri % 2 === 0 ? C.white : C.offWhite;
    const isLast = ri === 2;
    s.addShape(pres.shapes.RECTANGLE, { x: 0.4, y: ry, w: 4.35, h: 0.4, fill: { color: isLast ? C.purpleLight : bgColor }, line: { color: C.lightGray, width: 0.3 } });
    const textColors = [C.gray, C.dark, isLast ? C.purple : C.dark];
    row.forEach((cell, ci) => {
      const cx = 0.42 + ci * 1.42;
      s.addText(cell, { x: cx, y: ry + 0.05, w: 1.38, h: 0.3, fontSize: 9.5, color: textColors[ci], bold: isLast && ci > 0, align: ci === 0 ? "left" : "center", margin: 0 });
    });
  });

  // 오른쪽: 채널별 라스트클릭 vs 어트리뷰션 비교
  s.addShape(pres.shapes.RECTANGLE, { x: 5.0, y: 3.1, w: 4.6, h: 1.8, fill: { color: C.white }, line: { color: C.lightGray, width: 0.5 }, shadow: makeShadow() });
  s.addShape(pres.shapes.RECTANGLE, { x: 5.0, y: 3.1, w: 4.6, h: 0.38, fill: { color: C.navy }, line: { color: C.navy } });
  s.addText("채널별 CPA 비교 (라스트클릭 vs 실제)", { x: 5.08, y: 3.1, w: 4.45, h: 0.38, fontSize: 10.5, color: C.white, bold: true, valign: "middle", margin: 0 });

  const cpaRows = [
    { ch: "검색광고", lc: "28,169원", real: "28,169원", note: "직접전환 채널" },
    { ch: "SNS", lc: "44,118원", real: "~8,982원", note: "간접기여 큼" },
    { ch: "이메일", lc: "16,129원", real: "16,129원", note: "직접전환 채널" },
    { ch: "디스플레이", lc: "285,714원", real: "미확인", note: "기여도 불명확" },
  ];
  cpaRows.forEach((row, ri) => {
    const ry = 3.58 + ri * 0.33;
    const bg = ri % 2 === 0 ? C.offWhite : C.white;
    s.addShape(pres.shapes.RECTANGLE, { x: 5.0, y: ry, w: 4.6, h: 0.32, fill: { color: bg }, line: { color: C.lightGray, width: 0.3 } });
    s.addText(row.ch, { x: 5.05, y: ry + 0.05, w: 0.95, h: 0.24, fontSize: 9, color: C.dark, bold: true, margin: 0 });
    s.addText(row.lc, { x: 6.0, y: ry + 0.05, w: 1.2, h: 0.24, fontSize: 9, color: C.red, align: "right", margin: 0 });
    s.addText(row.real, { x: 7.25, y: ry + 0.05, w: 1.2, h: 0.24, fontSize: 9, color: C.green, bold: true, align: "right", margin: 0 });
    s.addText(row.note, { x: 8.5, y: ry + 0.05, w: 1.05, h: 0.24, fontSize: 8, color: C.gray, margin: 0 });
  });

  // 가정 박스
  s.addShape(pres.shapes.RECTANGLE, { x: 0.4, y: 5.05, w: 9.2, h: 0.4, fill: { color: C.amberLight }, line: { color: C.amber, width: 0.5 } });
  s.addText("가정: 직접전환 CPA 기준 (300만/42건=71,429원)과 달리, 실제 CPA는 W3 SNS 어트리뷰션 총 전환 334건 기준으로 산출. 2주 이후 전환은 미포함. 실제는 더 낮을 수 있음.", {
    x: 0.55, y: 5.05, w: 9.05, h: 0.4, fontSize: 8.5, color: "92400E", valign: "middle", margin: 0,
  });
}

// ─── 슬라이드 7: 인사이트 요약 & 가설 ────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.navy };

  // 헤더
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.92, fill: { color: C.navyDark }, line: { color: C.navyDark } });
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0.92, w: 10, h: 0.06, fill: { color: C.blue }, line: { color: C.blue } });
  s.addText("가설 & 액션플랜 — 확신도 기준", {
    x: 0.45, y: 0, w: 9, h: 0.92, fontSize: 20, color: C.white, bold: true, valign: "middle", margin: 0,
  });

  const hypos = [
    {
      id: "H1",
      title: "디스플레이 예산 80% 삭감 + 검색/이메일 재배분",
      confidence: 72,
      action: "200만 → 검색 100만 + 이메일 100만 이동",
      measure: "전체 ROAS 4.2 이상 달성 여부 (다음 주)",
      assumption: "이메일/검색 효율이 추가 예산에 선형 반응",
      color: C.teal,
      tag: "즉시 실행",
    },
    {
      id: "H2",
      title: "SNS 어트리뷰션 재정의 — 멀티터치 모델 도입",
      confidence: 58,
      action: "GA4 또는 데이터스튜디오에 경로 분석 설정",
      measure: "SNS 기여전환 CPA가 검색 대비 ±20% 이내 확인",
      assumption: "검색 쿼리 데이터와 SNS 노출 데이터 교차 연결 가능",
      color: C.purple,
      tag: "2주 내",
    },
    {
      id: "H3",
      title: "신규 유입 랜딩 페이지 A/B 테스트",
      confidence: 43,
      action: "현재 랜딩 vs 신규 소재 (가격 강조 vs 혜택 강조) 분리 운영",
      measure: "신규 전환율 0.55% → 0.75% 달성 (2주 테스트)",
      assumption: "전환율 하락이 랜딩 페이지 문제이며 소재가 아님",
      color: C.amber,
      tag: "2주 내",
    },
    {
      id: "H4",
      title: "이메일 예산 3배 확대 (50만 → 150만)",
      confidence: 38,
      action: "이메일 세그먼트 확장 or 발송 빈도 증가",
      measure: "이메일 ROAS 6.0 이상 유지 여부 (예산 확대 후 2주)",
      assumption: "현재 이메일 리스트가 포화되지 않았으며 반응률 유지 가능",
      color: C.teal,
      tag: "1달 내",
    },
  ];

  hypos.forEach((h, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 0.35 + col * 4.82;
    const y = 1.1 + row * 2.08;

    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 4.55, h: 1.92, fill: { color: "192560" }, line: { color: "283680", width: 0.5 } });
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 4.55, h: 0.08, fill: { color: h.color }, line: { color: h.color } });

    // 상단: ID + 태그 + 확신도
    s.addShape(pres.shapes.RECTANGLE, { x: x + 0.12, y: y + 0.17, w: 0.42, h: 0.3, fill: { color: h.color }, line: { color: h.color } });
    s.addText(h.id, { x: x + 0.12, y: y + 0.17, w: 0.42, h: 0.3, fontSize: 9, color: C.white, bold: true, align: "center", valign: "middle", margin: 0 });

    s.addShape(pres.shapes.RECTANGLE, { x: x + 0.6, y: y + 0.17, w: 0.75, h: 0.3, fill: { color: "2A3A6A" }, line: { color: "2A3A6A" } });
    s.addText(h.tag, { x: x + 0.6, y: y + 0.17, w: 0.75, h: 0.3, fontSize: 8.5, color: C.iceBlue, align: "center", valign: "middle", margin: 0 });

    // 확신도 바
    const confW = (h.confidence / 100) * 2.3;
    const confColor = h.confidence >= 60 ? C.teal : h.confidence >= 40 ? C.amber : C.red;
    s.addShape(pres.shapes.RECTANGLE, { x: x + 1.5, y: y + 0.17, w: 2.35, h: 0.3, fill: { color: "2A3A6A" }, line: { color: "2A3A6A" } });
    s.addShape(pres.shapes.RECTANGLE, { x: x + 1.5, y: y + 0.17, w: confW, h: 0.3, fill: { color: confColor }, line: { color: confColor } });
    s.addText(`확신도 ${h.confidence}%`, { x: x + 1.5, y: y + 0.17, w: 2.35, h: 0.3, fontSize: 9, color: C.white, bold: true, align: "center", valign: "middle", margin: 0 });

    s.addText(h.title, { x: x + 0.12, y: y + 0.54, w: 4.3, h: 0.34, fontSize: 10.5, color: C.white, bold: true, margin: 0 });

    s.addText("실행:", { x: x + 0.12, y: y + 0.92, w: 0.42, h: 0.26, fontSize: 8.5, color: h.color, bold: true, margin: 0 });
    s.addText(h.action, { x: x + 0.55, y: y + 0.92, w: 3.88, h: 0.26, fontSize: 8.5, color: C.iceBlue, margin: 0 });

    s.addText("측정:", { x: x + 0.12, y: y + 1.2, w: 0.42, h: 0.26, fontSize: 8.5, color: h.color, bold: true, margin: 0 });
    s.addText(h.measure, { x: x + 0.55, y: y + 1.2, w: 3.88, h: 0.26, fontSize: 8.5, color: C.iceBlue, margin: 0 });

    s.addText("가정:", { x: x + 0.12, y: y + 1.5, w: 0.42, h: 0.26, fontSize: 8.5, color: C.amber, bold: true, margin: 0 });
    s.addText(h.assumption, { x: x + 0.55, y: y + 1.5, w: 3.88, h: 0.26, fontSize: 8.5, color: "8BA4D4", italic: true, margin: 0 });
  });

  // 하단 요약
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 5.31, w: 10, h: 0.315, fill: { color: C.navyDark }, line: { color: C.navyDark } });
  s.addText("확신도 기준: 70%+ 즉시 실행 | 40~69% 2주 내 테스트 | 40% 미만 추가 데이터 수집 후 판단", {
    x: 0.4, y: 5.31, w: 9.2, h: 0.315, fontSize: 9, color: "6B85B8", valign: "middle", margin: 0,
  });
}

// ─── 슬라이드 8: 클로징 & 다음 보고 ──────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.navyDark };

  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 4.95, w: 10, h: 0.675, fill: { color: C.navy }, line: { color: C.navy } });
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 4.95, w: 10, h: 0.05, fill: { color: C.blue }, line: { color: C.blue } });

  s.addText("이번 주 핵심 결론 3줄 요약", {
    x: 0.6, y: 0.6, w: 8.5, h: 0.5, fontSize: 22, color: C.white, bold: true, margin: 0,
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y: 1.12, w: 3.0, h: 0.05, fill: { color: C.blue }, line: { color: C.blue } });

  const conclusions = [
    { num: "1", text: "W4 ROAS 3.92는 과대평가 — W3 SNS 지연효과 제거 시 실질 ROAS는 낮을 것이며, W5 성과로 진실이 드러난다" },
    { num: "2", text: "디스플레이 200만은 지금 당장 재배분해야 한다 — 어떤 기준으로도 ROAS 0.45는 적자이며, 해당 예산의 재배분 효과는 즉각적이다" },
    { num: "3", text: "신규 전환율 0.55% 하락이 가장 위험한 신호 — 재방문이 결과를 가리고 있지만, 신규 고객 확보가 막히면 6주 후부터 전체 매출이 꺾인다" },
  ];

  conclusions.forEach((c, i) => {
    const y = 1.35 + i * 1.05;
    s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y, w: 8.6, h: 0.85, fill: { color: "192560" }, line: { color: "283680", width: 0.5 } });
    s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y, w: 0.5, h: 0.85, fill: { color: C.blue }, line: { color: C.blue } });
    s.addText(c.num, { x: 0.6, y, w: 0.5, h: 0.85, fontSize: 18, color: C.white, bold: true, align: "center", valign: "middle", margin: 0 });
    s.addText(c.text, { x: 1.18, y: y + 0.12, w: 7.9, h: 0.62, fontSize: 10.5, color: C.iceBlue, margin: 0 });
  });

  // 다음 보고 체크리스트
  s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y: 4.6, w: 8.6, h: 0.28, fill: { color: "192560" }, line: { color: "283680" } });
  s.addText("다음 보고 확인 항목: ① W5 ROAS가 3.5 미만이면 W4는 이월효과  ② 디스플레이 재배분 후 검색/이메일 ROAS 변화  ③ 신규 전환율 반등 여부", {
    x: 0.7, y: 4.62, w: 8.4, h: 0.24, fontSize: 9, color: "8BA4D4", margin: 0,
  });

  s.addText("마케팅팀  |  보송로그  |  2026.04.21  |  다음 보고: W5 (2026년 4월)", {
    x: 0.5, y: 5.02, w: 9, h: 0.36, fontSize: 9.5, color: "6B85B8", valign: "middle", margin: 0,
  });
}

// ─── 파일 저장 ────────────────────────────────────────────────────
pres.writeFile({ fileName: "마케팅_주간보고서_W4_인사이트_v2.pptx" })
  .then(() => console.log("✅ 저장 완료: 마케팅_주간보고서_W4_인사이트_v2.pptx"))
  .catch(e => console.error("❌ 오류:", e));
