const puppeteer = require('puppeteer');
const path = require('path');

const A4_HEIGHT_PX = 1123; // A4 at 96dpi
const MARGIN_MM = 2;
const MARGIN_PX = (MARGIN_MM / 25.4) * 96 * 2; // top + bottom

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.goto('file://' + path.resolve(__dirname, 'output.html'), { waitUntil: 'networkidle0' });

  const contentHeight = await page.evaluate(() => document.body.scrollHeight);
  const availableHeight = A4_HEIGHT_PX - MARGIN_PX;
  const scale = Math.min(1, availableHeight / contentHeight);

  console.log(`Content height: ${contentHeight}px, scale: ${scale.toFixed(3)}`);

  await page.pdf({
    path: 'output.pdf',
    format: 'A4',
    printBackground: true,
    scale,
    margin: { top: `${MARGIN_MM}mm`, bottom: `${MARGIN_MM}mm`, left: `${MARGIN_MM}mm`, right: `${MARGIN_MM}mm` },
  });

  await browser.close();
  console.log('PDF saved to output.pdf');
})();
