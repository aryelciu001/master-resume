const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.goto('file://' + path.resolve(__dirname, 'output.html'), { waitUntil: 'networkidle0' });

  await page.pdf({
    path: 'output.pdf',
    format: 'A4',
    printBackground: true,
    margin: { top: '5mm', bottom: '5mm', left: '6mm', right: '6mm' },
  });

  await browser.close();
  console.log('PDF saved to output.pdf');
})();
