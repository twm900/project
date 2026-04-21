const puppeteer = require('puppeteer');
const pptxgen   = require('pptxgenjs');
const path      = require('path');
const fs        = require('fs');

const HTML_FILE  = path.resolve(__dirname, '../reports/W4/마케팅 주간 리포트 W4.html');
const OUT_FILE   = path.resolve(__dirname, '../reports/W4/마케팅_주간리포트_W4_design.pptx');
const SLIDE_W    = 1920;
const SLIDE_H    = 1080;

(async () => {
  console.log('브라우저 실행 중...');
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--font-render-hinting=none'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: SLIDE_W, height: SLIDE_H, deviceScaleFactor: 1 });

  const fileUrl = 'file:///' + HTML_FILE.replace(/\\/g, '/');
  await page.goto(fileUrl, { waitUntil: 'networkidle0', timeout: 30000 });

  // deck-stage가 로드될 때까지 대기
  await page.waitForFunction(() => customElements.get('deck-stage') !== undefined, { timeout: 10000 });
  await new Promise(r => setTimeout(r, 500));

  // 슬라이드 수 확인
  const totalSlides = await page.evaluate(() => {
    const ds = document.querySelector('deck-stage');
    return ds ? ds.querySelectorAll(':scope > section').length : 0;
  });
  console.log(`총 슬라이드: ${totalSlides}장`);

  const tmpDir = path.join(__dirname, '../.tmp_slides');
  fs.mkdirSync(tmpDir, { recursive: true });

  const shots = [];

  for (let i = 0; i < totalSlides; i++) {
    // API로 슬라이드 이동
    await page.evaluate((idx) => {
      const ds = document.querySelector('deck-stage');
      if (ds && ds.goTo) ds.goTo(idx);
      else {
        const slides = ds.querySelectorAll(':scope > section');
        slides.forEach((s, j) => {
          s.style.visibility = j === idx ? 'visible' : 'hidden';
          s.style.opacity    = j === idx ? '1' : '0';
        });
      }
    }, i);

    await new Promise(r => setTimeout(r, 300));

    const shotPath = path.join(tmpDir, `slide-${String(i + 1).padStart(2, '0')}.png`);
    await page.screenshot({ path: shotPath, type: 'png', clip: { x: 0, y: 0, width: SLIDE_W, height: SLIDE_H } });
    shots.push(shotPath);
    console.log(`  캡처 완료: 슬라이드 ${i + 1}/${totalSlides}`);
  }

  await browser.close();

  // PPTX 생성
  console.log('PPTX 생성 중...');
  const pptx = new pptxgen();
  pptx.layout = 'LAYOUT_WIDE'; // 16:9 (33.87 x 19.05 cm)

  for (const shotPath of shots) {
    const slide = pptx.addSlide();
    slide.addImage({
      path: shotPath,
      x: 0, y: 0,
      w: '100%', h: '100%',
    });
  }

  await pptx.writeFile({ fileName: OUT_FILE });
  console.log(`완료: ${OUT_FILE}`);

  // 임시 파일 정리
  fs.rmSync(tmpDir, { recursive: true, force: true });
})();
