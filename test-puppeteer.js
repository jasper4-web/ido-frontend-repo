const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  // Set localStorage
  await page.evaluateOnNewDocument(() => {
    localStorage.setItem('adminToken', 'test-token');
  });

  page.on('console', msg => {
    console.log('BROWSER LOG:', msg.type(), msg.text());
  });

  page.on('pageerror', error => {
    console.log('BROWSER ERROR:', error.message);
  });

  await page.goto('http://localhost:4001/preview/', { waitUntil: 'networkidle0' });
  
  await browser.close();
})();
