import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  const page = await browser.newPage();
  
  // 打开注册页面
  await page.goto('https://github.com/signup', { waitUntil: 'networkidle', timeout: 60000 });
  
  // 截图保存注册页面
  await page.screenshot({ path: '/root/.openclaw/workspace/safety-inspection-app/github-signup-1.png' });
  console.log('📸 截图 1 已保存：github-signup-1.png');
  
  // 查找所有输入框
  const inputs = await page.$$('input');
  console.log(`\n📋 找到 ${inputs.length} 个输入框`);
  
  for (let i = 0; i < inputs.length; i++) {
    const input = inputs[i];
    const name = await input.getAttribute('name');
    const type = await input.getAttribute('type');
    const placeholder = await input.getAttribute('placeholder');
    console.log(`  [${i}] name="${name}" type="${type}" placeholder="${placeholder}"`);
  }
  
  // 填写邮箱
  try {
    await page.fill('input[name="email"]', '13013797@qq.com');
    console.log('\n✅ 邮箱已填写：13013797@qq.com');
  } catch (e) {
    console.log('\n❌ 填写邮箱失败:', e.message);
  }
  
  // 等待一下
  await page.waitForTimeout(2000);
  
  // 再次截图
  await page.screenshot({ path: '/root/.openclaw/workspace/safety-inspection-app/github-signup-2.png' });
  console.log('📸 截图 2 已保存：github-signup-2.png');
  
  // 查找继续按钮
  const buttons = await page.$$('button');
  console.log(`\n📋 找到 ${buttons.length} 个按钮`);
  
  for (let i = 0; i < buttons.length; i++) {
    const btn = buttons[i];
    const text = await btn.textContent();
    const type = await btn.getAttribute('type');
    console.log(`  [${i}] type="${type}" text="${text.trim()}"`);
  }
  
  // 尝试点击继续
  try {
    const continueBtn = await page.$('button[type="submit"]');
    if (continueBtn) {
      await continueBtn.click();
      console.log('\n✅ 已点击继续按钮');
      await page.waitForTimeout(3000);
      
      // 截图
      await page.screenshot({ path: '/root/.openclaw/workspace/safety-inspection-app/github-signup-3.png' });
      console.log('📸 截图 3 已保存：github-signup-3.png');
    }
  } catch (e) {
    console.log('\n❌ 点击按钮失败:', e.message);
  }
  
  // 保存当前 HTML
  const html = await page.content();
  const fs = await import('fs');
  fs.writeFileSync('/root/.openclaw/workspace/safety-inspection-app/github-signup.html', html);
  console.log('\n💾 HTML 已保存：github-signup.html');
  
  await browser.close();
  console.log('\n✅ 完成！');
})();
