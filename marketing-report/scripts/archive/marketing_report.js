const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.title = "마케팅 주간 보고서 2026년 3월";

// ─── 색상 팔레트 ───────────────────────────────────────────────────
const C = {
  navy:    "1E2761",
  iceBlue: "CADCFC",
  blue:    "0EA5E9",
  teal:    "0D9488",
  white:   "FFFFFF",
  offWhite:"F8FAFF",
  gray:    "64748B",
  lightGray:"E2E8F0",
  dark:    "1E293B",
  red:     "EF4444",
  green:   "10B981",
  amber:   "F59E0B",
};

const makeShadow = () => ({
  type: "outer", blur: 8, offset: 3, angle: 135, color: "000000", opacity: 0.10
});

// ─── 슬라이드 1: 표지 ─────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.navy };

  // 오른쪽 장식 블록
  s.addShape(pres.shapes.RECTANGLE, { x: 7.5, y: 0, w: 2.5, h: 5.625, fill: { color: "162050" }, line: { color: "162050" } });
  s.addShape(pres.shapes.RECTANGLE, { x: 9.2, y: 0, w: 0.8, h: 5.625, fill: { color: C.blue }, line: { color: C.blue } });

  // 수평 강조선
  s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y: 2.55, w: 2.4, h: 0.05, fill: { color: C.iceBlue }, line: { color: C.iceBlue } });

  // 태그
  s.addText("WEEKLY MARKETING REPORT", {
    x: 0.6, y: 1.7, w: 6.5, h: 0.4,
    fontSize: 10, color: C.iceBlue, bold: true, charSpacing: 4, margin: 0,
  });

  // 메인 타이틀
  s.addText("마케팅 주간 보고서", {
    x: 0.6, y: 2.1, w: 6.8, h: 0.85,
    fontSize: 38, color: C.white, bold: true, margin: 0,
  });

  // 기간
  s.addText("2026년 3월 | W4 (3/24 기준)", {
    x: 0.6, y: 2.85, w: 5, h: 0.4,
    fontSize: 13, color: C.iceBlue, margin: 0,
  });

  // 부제
  s.addText("채널별 성과 · 전환 분석 · 인사이트 & 다음 주 액션플랜", {
    x: 0.6, y: 3.6, w: 6.5, h: 0.35,
    fontSize: 11.5, color: "8BA4D4", italic: true, margin: 0,
  });

  // 장식 아이콘 (차트 느낌의 사각형들)
  const bars = [
    { x: 8.05, y: 3.6, w: 0.28, h: 0.9 },
    { x: 8.43, y: 3.1, w: 0.28, h: 1.4 },
    { x: 8.81, y: 2.5, w: 0.28, h: 2.0 },
    { x: 9.19, y: 2.0, w: 0.28, h: 2.5 },
  ];
  bars.forEach((b, i) => {
    const colors = ["3B6FCF", C.blue, "5EEAD4", C.white];
    s.addShape(pres.shapes.RECTANGLE, { ...b, fill: { color: colors[i] }, line: { color: colors[i] } });
  });

  // 날짜
  s.addText("작성일: 2026-04-21", {
    x: 0.6, y: 5.15, w: 4, h: 0.3,
    fontSize: 9.5, color: "6B85B8", margin: 0,
  });
}

// ─── 슬라이드 2: 목차 ─────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.offWhite };

  // 상단 헤더
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.85, fill: { color: C.navy }, line: { color: C.navy } });
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0.85, w: 10, h: 0.07, fill: { color: C.blue }, line: { color: C.blue } });
  s.addText("목 차", { x: 0.5, y: 0, w: 9, h: 0.85, fontSize: 22, color: C.white, bold: true, valign: "middle", margin: 0 });

  const items = [
    { num: "01", title: "W4 핵심 KPI 요약", desc: "전주 대비 주요 지표 변화" },
    { num: "02", title: "주차별 트렌드", desc: "ROAS & CPA 4주 추이" },
    { num: "03", title: "채널별 성과 비교", desc: "검색 · SNS · 이메일 · 디스플레이" },
    { num: "04", title: "신규 vs 재방문 분석", desc: "전환율 및 유입 비중 추이" },
    { num: "05", title: "SNS 어트리뷰션", desc: "SNS → 검색 연쇄 전환 기여" },
    { num: "06", title: "인사이트 & 액션플랜", desc: "핵심 발견 · 가설 · 다음 주 방향" },
  ];

  const cols = [
    { x: 0.45, startY: 1.2 },
    { x: 5.25, startY: 1.2 },
  ];

  items.forEach((item, i) => {
    const col = i < 3 ? cols[0] : cols[1];
    const row = i % 3;
    const y = col.startY + row * 1.3;
    const x = col.x;

    // 카드 배경
    s.addShape(pres.shapes.RECTANGLE, {
      x, y, w: 4.4, h: 1.1,
      fill: { color: C.white }, line: { color: C.lightGray, width: 0.5 },
      shadow: makeShadow(),
    });
    // 번호 박스
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 0.55, h: 1.1, fill: { color: C.navy }, line: { color: C.navy } });
    s.addText(item.num, { x, y, w: 0.55, h: 1.1, fontSize: 15, color: C.iceBlue, bold: true, align: "center", valign: "middle", margin: 0 });
    // 타이틀
    s.addText(item.title, { x: x + 0.65, y: y + 0.15, w: 3.65, h: 0.38, fontSize: 14, color: C.dark, bold: true, margin: 0 });
    // 설명
    s.addText(item.desc, { x: x + 0.65, y: y + 0.55, w: 3.65, h: 0.3, fontSize: 10.5, color: C.gray, margin: 0 });
  });
}

// ─── 슬라이드 3: W4 핵심 KPI ──────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.offWhite };

  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.85, fill: { color: C.navy }, line: { color: C.navy } });
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0.85, w: 10, h: 0.07, fill: { color: C.blue }, line: { color: C.blue } });
  s.addText("W4 핵심 KPI 요약", { x: 0.5, y: 0, w: 7, h: 0.85, fontSize: 22, color: C.white, bold: true, valign: "middle", margin: 0 });
  s.addText("W3 대비", { x: 7.5, y: 0, w: 2, h: 0.85, fontSize: 11, color: C.iceBlue, valign: "middle", align: "right", margin: 0 });

  // KPI 카드 데이터
  const kpis = [
    { label: "광고비", value: "950만원", change: "+8%", up: false, sub: "W3: 880만" },
    { label: "유입수", value: "14,200", change: "+20%", up: true, sub: "W3: 11,800" },
    { label: "전환수", value: "248건", change: "+40%", up: true, sub: "W3: 177건" },
    { label: "전환율", value: "1.75%", change: "+0.25%p", up: true, sub: "W3: 1.50%" },
    { label: "CPA", value: "38,306원", change: "-23%", up: true, sub: "W3: 49,718원" },
    { label: "매출", value: "3,720만원", change: "+40%", up: true, sub: "W3: 2,655만" },
    { label: "ROAS", value: "3.92", change: "+30%", up: true, sub: "W3: 3.02" },
  ];

  // 상단 3개 + 하단 4개 배치
  const topKpis = kpis.slice(0, 3);
  const botKpis = kpis.slice(3);

  topKpis.forEach((k, i) => {
    const x = 0.35 + i * 3.1;
    const y = 1.15;
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 2.9, h: 1.55, fill: { color: C.white }, line: { color: C.lightGray, width: 0.5 }, shadow: makeShadow() });
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 2.9, h: 0.07, fill: { color: k.up ? C.teal : C.amber }, line: { color: k.up ? C.teal : C.amber } });
    s.addText(k.label, { x: x + 0.15, y: y + 0.12, w: 2.6, h: 0.28, fontSize: 10.5, color: C.gray, bold: true, margin: 0 });
    s.addText(k.value, { x: x + 0.15, y: y + 0.42, w: 2.4, h: 0.5, fontSize: 22, color: C.dark, bold: true, margin: 0 });
    const chColor = k.up ? C.green : C.red;
    s.addText(k.change, { x: x + 0.15, y: y + 0.95, w: 1.4, h: 0.28, fontSize: 11, color: chColor, bold: true, margin: 0 });
    s.addText(k.sub, { x: x + 0.15, y: y + 1.22, w: 2.6, h: 0.25, fontSize: 9, color: C.gray, margin: 0 });
  });

  botKpis.forEach((k, i) => {
    const x = 0.35 + i * 2.32;
    const y = 3.0;
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 2.12, h: 1.55, fill: { color: C.white }, line: { color: C.lightGray, width: 0.5 }, shadow: makeShadow() });
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 2.12, h: 0.07, fill: { color: k.up ? C.teal : C.amber }, line: { color: k.up ? C.teal : C.amber } });
    s.addText(k.label, { x: x + 0.12, y: y + 0.12, w: 1.9, h: 0.28, fontSize: 9.5, color: C.gray, bold: true, margin: 0 });
    s.addText(k.value, { x: x + 0.12, y: y + 0.42, w: 1.9, h: 0.46, fontSize: 17, color: C.dark, bold: true, margin: 0 });
    const chColor = k.up ? C.green : C.red;
    s.addText(k.change, { x: x + 0.12, y: y + 0.92, w: 1.3, h: 0.28, fontSize: 10.5, color: chColor, bold: true, margin: 0 });
    s.addText(k.sub, { x: x + 0.12, y: y + 1.22, w: 1.9, h: 0.25, fontSize: 8.5, color: C.gray, margin: 0 });
  });

  // 하단 코멘트
  s.addShape(pres.shapes.RECTANGLE, { x: 0.35, y: 4.85, w: 9.3, h: 0.5, fill: { color: "EFF6FF" }, line: { color: C.iceBlue, width: 0.5 } });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.35, y: 4.85, w: 0.07, h: 0.5, fill: { color: C.blue }, line: { color: C.blue } });
  s.addText("W4는 광고비 8% 증가 대비 전환수 40%, 매출 40%, ROAS 30% 동반 상승 — 역대 최고 효율 주차", {
    x: 0.55, y: 4.85, w: 9.0, h: 0.5, fontSize: 10.5, color: C.navy, bold: true, valign: "middle", margin: 0,
  });
}

// ─── 슬라이드 4: 주차별 트렌드 차트 ──────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.offWhite };

  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.85, fill: { color: C.navy }, line: { color: C.navy } });
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0.85, w: 10, h: 0.07, fill: { color: C.blue }, line: { color: C.blue } });
  s.addText("주차별 트렌드 (W1~W4)", { x: 0.5, y: 0, w: 9, h: 0.85, fontSize: 22, color: C.white, bold: true, valign: "middle", margin: 0 });

  const weeks = ["W1", "W2", "W3", "W4"];

  // ROAS 차트 (왼쪽)
  s.addChart(pres.charts.BAR, [
    { name: "ROAS", labels: weeks, values: [3.28, 3.42, 3.02, 3.92] }
  ], {
    x: 0.3, y: 1.05, w: 4.5, h: 3.0,
    barDir: "col",
    chartColors: [C.teal, C.teal, C.amber, C.blue],
    chartArea: { fill: { color: C.white }, roundedCorners: false },
    catAxisLabelColor: C.gray,
    valAxisLabelColor: C.gray,
    valGridLine: { color: C.lightGray, size: 0.5 },
    catGridLine: { style: "none" },
    showValue: true,
    dataLabelColor: C.dark,
    dataLabelFontSize: 10,
    showLegend: false,
    showTitle: true,
    title: "ROAS (주차별)",
    titleFontSize: 12,
    titleColor: C.dark,
    valAxisMinVal: 0,
    valAxisMaxVal: 5,
  });

  // CPA 차트 (오른쪽)
  s.addChart(pres.charts.BAR, [
    { name: "CPA (원)", labels: weeks, values: [45699, 43810, 49718, 38306] }
  ], {
    x: 5.2, y: 1.05, w: 4.5, h: 3.0,
    barDir: "col",
    chartColors: [C.gray, C.gray, C.red, C.green],
    chartArea: { fill: { color: C.white }, roundedCorners: false },
    catAxisLabelColor: C.gray,
    valAxisLabelColor: C.gray,
    valGridLine: { color: C.lightGray, size: 0.5 },
    catGridLine: { style: "none" },
    showValue: true,
    dataLabelColor: C.dark,
    dataLabelFontSize: 9,
    showLegend: false,
    showTitle: true,
    title: "CPA — 낮을수록 좋음 (원)",
    titleFontSize: 12,
    titleColor: C.dark,
    valAxisMinVal: 0,
    valAxisMaxVal: 60000,
  });

  // 광고비 & 매출 라인 차트
  s.addChart(pres.charts.LINE, [
    { name: "광고비(만원)", labels: weeks, values: [850, 920, 880, 950] },
    { name: "매출(만원)", labels: weeks, values: [2790, 3150, 2655, 3720] },
  ], {
    x: 0.3, y: 4.15, w: 9.4, h: 1.2,
    barDir: "col",
    chartColors: [C.amber, C.navy],
    chartArea: { fill: { color: C.white }, roundedCorners: false },
    catAxisLabelColor: C.gray,
    valAxisLabelColor: C.gray,
    valGridLine: { color: C.lightGray, size: 0.5 },
    catGridLine: { style: "none" },
    lineSize: 2.5,
    lineSmooth: false,
    showValue: true,
    dataLabelFontSize: 8,
    showLegend: true,
    legendPos: "r",
    legendFontSize: 9,
    showTitle: true,
    title: "광고비 vs 매출 추이 (만원)",
    titleFontSize: 10,
    titleColor: C.dark,
  });
}

// ─── 슬라이드 5: 채널별 성과 ──────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.offWhite };

  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.85, fill: { color: C.navy }, line: { color: C.navy } });
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0.85, w: 10, h: 0.07, fill: { color: C.blue }, line: { color: C.blue } });
  s.addText("채널별 성과 비교", { x: 0.5, y: 0, w: 9, h: 0.85, fontSize: 22, color: C.white, bold: true, valign: "middle", margin: 0 });

  // 채널 카드
  const channels = [
    { name: "검색광고", budget: "400만", reach: "6,200", conv: "142건", cpa: "28,169", roas: "5.1", aov: "14만", revenue: "1,988만", roasNum: 5.1, color: C.blue },
    { name: "SNS",   budget: "300만", reach: "5,100", conv: "68건", cpa: "44,118", roas: "2.8", aov: "11만", revenue: "748만", roasNum: 2.8, color: "A855F7" },
    { name: "이메일", budget: "50만",  reach: "1,800", conv: "31건", cpa: "16,129", roas: "8.2", aov: "24만", revenue: "744만", roasNum: 8.2, color: C.teal },
    { name: "디스플레이", budget: "200만", reach: "1,100", conv: "7건", cpa: "285,714", roas: "0.45", aov: "9만", revenue: "63만", roasNum: 0.45, color: C.red },
  ];

  channels.forEach((ch, i) => {
    const x = 0.3 + i * 2.38;
    const y = 1.1;

    // 카드 본체
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 2.2, h: 4.2, fill: { color: C.white }, line: { color: C.lightGray, width: 0.5 }, shadow: makeShadow() });
    // 상단 컬러 바
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 2.2, h: 0.38, fill: { color: ch.color }, line: { color: ch.color } });
    s.addText(ch.name, { x: x + 0.08, y, w: 2.04, h: 0.38, fontSize: 13, color: C.white, bold: true, valign: "middle", margin: 0 });

    // ROAS 대형 표시
    const roasColor = ch.roasNum >= 4 ? C.green : ch.roasNum >= 2 ? C.amber : C.red;
    s.addText("ROAS", { x: x + 0.08, y: y + 0.45, w: 2.04, h: 0.28, fontSize: 9, color: C.gray, bold: true, margin: 0 });
    s.addText(ch.roas, { x: x + 0.08, y: y + 0.68, w: 2.04, h: 0.55, fontSize: 28, color: roasColor, bold: true, margin: 0 });

    // 구분선
    s.addShape(pres.shapes.RECTANGLE, { x: x + 0.1, y: y + 1.3, w: 2.0, h: 0.02, fill: { color: C.lightGray }, line: { color: C.lightGray } });

    // 상세 지표
    const rows = [
      ["광고비", ch.budget],
      ["유입수", ch.reach],
      ["전환수", ch.conv],
      ["CPA", ch.cpa + "원"],
      ["객단가", ch.aov],
      ["매출", ch.revenue],
    ];
    rows.forEach((row, ri) => {
      const ry = y + 1.38 + ri * 0.46;
      s.addText(row[0], { x: x + 0.1, y: ry, w: 0.9, h: 0.38, fontSize: 9.5, color: C.gray, margin: 0 });
      s.addText(row[1], { x: x + 1.0, y: ry, w: 1.12, h: 0.38, fontSize: 9.5, color: C.dark, bold: true, align: "right", margin: 0 });
    });
  });

  // 하단 요약
  s.addShape(pres.shapes.RECTANGLE, { x: 0.3, y: 5.15, w: 9.4, h: 0.32, fill: { color: "FEF3C7" }, line: { color: C.amber, width: 0.5 } });
  s.addText("⚠ 디스플레이: ROAS 0.45 (적자 구조) — 예산 재배분 검토 필요   |   이메일: ROAS 8.2 최우수 채널 — 확장 여지 있음", {
    x: 0.4, y: 5.15, w: 9.2, h: 0.32, fontSize: 9.5, color: "92400E", bold: true, valign: "middle", margin: 0,
  });
}

// ─── 슬라이드 6: 신규 vs 재방문 ──────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.offWhite };

  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.85, fill: { color: C.navy }, line: { color: C.navy } });
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0.85, w: 10, h: 0.07, fill: { color: C.blue }, line: { color: C.blue } });
  s.addText("신규 vs 재방문 전환 분석", { x: 0.5, y: 0, w: 9, h: 0.85, fontSize: 22, color: C.white, bold: true, valign: "middle", margin: 0 });

  // 전환율 라인 차트
  s.addChart(pres.charts.LINE, [
    { name: "신규 전환율(%)", labels: ["W1", "W2", "W3", "W4"], values: [0.90, 0.85, 0.70, 0.55] },
    { name: "재방문 전환율(%)", labels: ["W1", "W2", "W3", "W4"], values: [4.20, 4.50, 4.80, 5.10] },
  ], {
    x: 0.3, y: 1.05, w: 5.8, h: 3.4,
    chartColors: [C.amber, C.teal],
    chartArea: { fill: { color: C.white }, roundedCorners: false },
    catAxisLabelColor: C.gray,
    valAxisLabelColor: C.gray,
    valGridLine: { color: C.lightGray, size: 0.5 },
    catGridLine: { style: "none" },
    lineSize: 3,
    lineSmooth: true,
    showValue: true,
    dataLabelFontSize: 10,
    showLegend: true,
    legendPos: "b",
    showTitle: true,
    title: "신규 vs 재방문 전환율 추이 (%)",
    titleFontSize: 12,
    titleColor: C.dark,
  });

  // 신규 유입 비중 바 차트
  s.addChart(pres.charts.BAR, [
    { name: "신규 유입 비중(%)", labels: ["W1", "W2", "W3", "W4"], values: [78, 73, 68, 58] },
  ], {
    x: 6.3, y: 1.05, w: 3.4, h: 3.4,
    barDir: "col",
    chartColors: [C.iceBlue, C.iceBlue, C.iceBlue, C.blue],
    chartArea: { fill: { color: C.white }, roundedCorners: false },
    catAxisLabelColor: C.gray,
    valAxisLabelColor: C.gray,
    valGridLine: { color: C.lightGray, size: 0.5 },
    catGridLine: { style: "none" },
    showValue: true,
    dataLabelColor: C.dark,
    dataLabelFontSize: 10,
    showLegend: false,
    showTitle: true,
    title: "신규 유입 비중 (%)",
    titleFontSize: 12,
    titleColor: C.dark,
    valAxisMinVal: 0,
    valAxisMaxVal: 100,
  });

  // 인사이트 카드 2개
  const insights = [
    { icon: "📉", title: "신규 전환율 하락", body: "W1 0.90% → W4 0.55%\n신규 유입의 질 저하 또는\n랜딩 페이지 미스매치 가능성" },
    { icon: "📈", title: "재방문 전환율 상승", body: "W1 4.20% → W4 5.10%\n리타게팅·CRM 효과\n충성 고객층 구매 의향 강화" },
  ];

  insights.forEach((ins, i) => {
    const x = 0.3 + i * 4.9;
    s.addShape(pres.shapes.RECTANGLE, { x, y: 4.65, w: 4.55, h: 0.75, fill: { color: C.white }, line: { color: C.lightGray, width: 0.5 }, shadow: makeShadow() });
    s.addShape(pres.shapes.RECTANGLE, { x, y: 4.65, w: 0.07, h: 0.75, fill: { color: i === 0 ? C.amber : C.teal }, line: { color: i === 0 ? C.amber : C.teal } });
    s.addText(ins.title, { x: x + 0.17, y: 4.68, w: 4.2, h: 0.3, fontSize: 11, color: C.dark, bold: true, margin: 0 });
    s.addText(ins.body, { x: x + 0.17, y: 4.97, w: 4.2, h: 0.38, fontSize: 9, color: C.gray, margin: 0 });
  });
}

// ─── 슬라이드 7: SNS 어트리뷰션 ──────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.offWhite };

  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.85, fill: { color: C.navy }, line: { color: C.navy } });
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0.85, w: 10, h: 0.07, fill: { color: C.blue }, line: { color: C.blue } });
  s.addText("SNS 어트리뷰션 분석", { x: 0.5, y: 0, w: 9, h: 0.85, fontSize: 22, color: C.white, bold: true, valign: "middle", margin: 0 });

  // 플로우 다이어그램
  const flowItems = [
    { label: "SNS 광고", sub: "노출·인지", color: "A855F7" },
    { label: "직접 전환", sub: "당주", color: C.blue },
    { label: "검색 전환", sub: "다음 주", color: C.teal },
    { label: "검색 전환", sub: "2주 후", color: C.green },
  ];
  flowItems.forEach((item, i) => {
    const x = 0.5 + i * 2.3;
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.1, w: 1.9, h: 0.7, fill: { color: item.color }, line: { color: item.color } });
    s.addText(item.label, { x, y: 1.1, w: 1.9, h: 0.42, fontSize: 11.5, color: C.white, bold: true, align: "center", valign: "bottom", margin: 0 });
    s.addText(item.sub, { x, y: 1.52, w: 1.9, h: 0.28, fontSize: 9, color: "E0E0FF", align: "center", margin: 0 });
    if (i < 3) {
      s.addShape(pres.shapes.RECTANGLE, { x: x + 1.9, y: 1.4, w: 0.38, h: 0.04, fill: { color: C.gray }, line: { color: C.gray } });
      s.addText("▶", { x: x + 2.15, y: 1.3, w: 0.18, h: 0.22, fontSize: 9, color: C.gray, margin: 0 });
    }
  });

  // 어트리뷰션 데이터 테이블
  const headers = [
    { text: "주차", options: { fill: { color: C.navy }, color: C.white, bold: true, align: "center" } },
    { text: "SNS 광고비", options: { fill: { color: C.navy }, color: C.white, bold: true, align: "center" } },
    { text: "SNS 직접전환", options: { fill: { color: C.navy }, color: C.white, bold: true, align: "center" } },
    { text: "다음주 검색전환", options: { fill: { color: C.navy }, color: C.white, bold: true, align: "center" } },
    { text: "2주후 검색전환", options: { fill: { color: C.navy }, color: C.white, bold: true, align: "center" } },
    { text: "합산 기여전환", options: { fill: { color: C.navy }, color: C.white, bold: true, align: "center" } },
  ];

  const rows = [
    ["W1", "300만", "42", "130", "162", { text: "334", options: { color: C.blue, bold: true, align: "center" } }],
    ["W2", "150만", "23", "118", "168", { text: "309", options: { color: C.blue, bold: true, align: "center" } }],
    ["W3", "350만", "55", "142", "—",   { text: "197+", options: { color: C.amber, bold: true, align: "center" } }],
    ["W4", "100만", "12", "—",   "—",   { text: "12+", options: { color: C.gray, bold: true, align: "center" } }],
  ];

  const stripColors = ["FFFFFF", "F8FAFF"];
  const tableData = [headers, ...rows.map((row, ri) => {
    return row.map((cell, ci) => {
      if (typeof cell === "object") return cell;
      const opts = { fill: { color: stripColors[ri % 2] }, align: ci === 0 ? "center" : "right", color: C.dark };
      if (ci === 0) opts.bold = true;
      return { text: cell, options: opts };
    });
  })];

  s.addTable(tableData, {
    x: 0.4, y: 2.1, w: 9.2, h: 2.1,
    colW: [0.8, 1.5, 1.6, 1.8, 1.8, 1.7],
    border: { pt: 0.5, color: C.lightGray },
    fontSize: 10.5,
  });

  // 인사이트
  s.addShape(pres.shapes.RECTANGLE, { x: 0.4, y: 4.5, w: 9.2, h: 0.85, fill: { color: "EFF6FF" }, line: { color: C.iceBlue, width: 0.5 } });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.4, y: 4.5, w: 0.07, h: 0.85, fill: { color: C.blue }, line: { color: C.blue } });
  s.addText([
    { text: "핵심 발견: ", options: { bold: true } },
    { text: "W1 SNS 300만 투입 → 직접전환 42건에 불과하지만, 2주 후까지 합산하면 334건으로 약 8배 연쇄 효과\n", options: {} },
    { text: "가설: ", options: { bold: true } },
    { text: "SNS는 '인지 → 검색 → 전환' 경로의 시작점으로, 라스트클릭 기준 성과보다 실제 기여가 훨씬 큼", options: {} },
  ], { x: 0.6, y: 4.5, w: 8.9, h: 0.85, fontSize: 10, color: C.navy, valign: "middle", margin: 0 });
}

// ─── 슬라이드 8: 인사이트 & 액션플랜 ─────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.navy };

  // 배경 장식
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 4.5, w: 10, h: 1.125, fill: { color: "162050" }, line: { color: "162050" } });
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 4.5, w: 10, h: 0.05, fill: { color: C.blue }, line: { color: C.blue } });

  s.addText("인사이트 & 다음 주 액션플랜", {
    x: 0.5, y: 0.2, w: 9, h: 0.55,
    fontSize: 22, color: C.white, bold: true, margin: 0,
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 0.75, w: 2.5, h: 0.05, fill: { color: C.blue }, line: { color: C.blue } });

  const insights = [
    {
      num: "01",
      title: "디스플레이 예산 재배분",
      body: "ROAS 0.45 → 적자 채널. 200만원을 이메일(ROAS 8.2) 또는 검색광고(ROAS 5.1)로 이동",
      tag: "예산 최적화",
      tagColor: C.amber,
    },
    {
      num: "02",
      title: "신규 전환율 개선",
      body: "W1 0.90% → W4 0.55% 지속 하락. 랜딩 페이지 A/B 테스트 및 신규 유입 채널 품질 점검",
      tag: "전환율 개선",
      tagColor: C.blue,
    },
    {
      num: "03",
      title: "이메일 확장 투자",
      body: "객단가 24만원, ROAS 8.2 — 가장 효율적인 채널. 50만 → 100~150만원 예산 증액 테스트",
      tag: "채널 확장",
      tagColor: C.teal,
    },
    {
      num: "04",
      title: "SNS 어트리뷰션 가설 검증",
      body: "SNS 직접전환은 낮지만 검색 연쇄 기여는 최대 8배. 멀티터치 어트리뷰션 모델 적용 검토",
      tag: "측정 고도화",
      tagColor: "A855F7",
    },
  ];

  insights.forEach((ins, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 0.4 + col * 4.75;
    const y = 1.05 + row * 1.6;

    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 4.4, h: 1.42, fill: { color: "1a2f6e" }, line: { color: "2a3f7e", width: 0.5 } });
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 0.08, h: 1.42, fill: { color: ins.tagColor }, line: { color: ins.tagColor } });

    // 태그
    s.addShape(pres.shapes.RECTANGLE, { x: x + 0.18, y: y + 0.1, w: 1.1, h: 0.25, fill: { color: ins.tagColor }, line: { color: ins.tagColor } });
    s.addText(ins.tag, { x: x + 0.18, y: y + 0.1, w: 1.1, h: 0.25, fontSize: 8, color: C.white, bold: true, align: "center", valign: "middle", margin: 0 });

    s.addText(ins.title, { x: x + 0.18, y: y + 0.42, w: 4.1, h: 0.3, fontSize: 12.5, color: C.white, bold: true, margin: 0 });
    s.addText(ins.body, { x: x + 0.18, y: y + 0.75, w: 4.1, h: 0.58, fontSize: 9.5, color: C.iceBlue, margin: 0 });
  });

  // 하단 푸터
  s.addText("보송로그 마케팅팀  |  2026.04.21  |  다음 보고: W1 2026년 4월", {
    x: 0.5, y: 4.57, w: 9, h: 0.45,
    fontSize: 9.5, color: "6B85B8", valign: "middle", margin: 0,
  });
}

// ─── 파일 저장 ────────────────────────────────────────────────────
pres.writeFile({ fileName: "마케팅_주간보고서_W4_2026.pptx" })
  .then(() => console.log("✅ 저장 완료: 마케팅_주간보고서_W4_2026.pptx"))
  .catch(e => console.error("❌ 오류:", e));
