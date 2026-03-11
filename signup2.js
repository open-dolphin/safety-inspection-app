import { chromium } from 'playwright';
import fs from 'fs';

(async () => {
  console.log('🚀 开始 GitHub 注册流程...\n');
  
  const browser = await chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
  });
  
  const page = await browser.newPage();
  page.setDefaultTimeout(60000);
  
  // 步骤 1: 打开注册页面
  console.log('📝 步骤 1: 打开注册页面');
  await page.goto('https://github.com/signup', { waitUntil: 'networkidle' });
  await page.waitForTimeout(3000);
  await page.screenshot({ path: '/root/.openclaw/workspace/safety-inspection-app/step1.png' });
  console.log('✅ 截图已保存：step1.png\n');
  
  // 步骤 2: 填写邮箱
  console.log('📝 步骤 2: 填写邮箱');
  await page.fill('input[name="user[email]"]', '13013797@qq.com');
  await page.waitForTimeout(2000);
  await page.screenshot({ path: '/root/.openclaw/workspace/safety-inspection-app/step2.png' });
  console.log('✅ 邮箱已填写：13013797@qq.com');
  console.log('✅ 截图已保存：step2.png\n');
  
  // 步骤 3: 点击继续
  console.log('📝 步骤 3: 点击继续按钮');
  const continueBtn = await page.$('button[type="submit"]');
  if (continueBtn) {
    await continueBtn.click();
    await page.waitForTimeout(5000);
    await page.screenshot({ path: '/root/.openclaw/workspace/safety-inspection-app/step3.png' });
    console.log('✅ 已点击继续按钮');
    console.log('✅ 截图已保存：step3.png\n');
  }
  
  // 步骤 4: 填写密码
  console.log('📝 步骤 4: 查找密码输入框');
  const passwordInput = await page.$('input[name="user[password]"]');
  if (passwordInput) {
    console.log('✅ 找到密码输入框');
    await passwordInput.fill('SafetyApp2026!@#');
    await page.waitForTimeout(2000);
    await page.screenshot({ path: '/root/.openclaw/workspace/safety-inspection-app/step4.png' });
    console.log('✅ 密码已填写');
    console.log('✅ 截图已保存：step4.png\n');
  } else {
    console.log('❓ 密码输入框未找到，可能页面还在加载\n');
  }
  
  // 步骤 5: 填写用户名
  console.log('📝 步骤 5: 查找用户名输入框');
  const usernameInput = await page.$('input[name="user[login]"]');
  if (usernameInput) {
    console.log('✅ 找到用户名输入框');
    await usernameInput.fill('safety-app-2026');
    await page.waitForTimeout(2000);
    await page.screenshot({ path: '/root/.openclaw/workspace/safety-inspection-app/step5.png' });
    console.log('✅ 用户名已填写：safety-app-2026');
    console.log('✅ 截图已保存：step5.png\n');
  }
  
  // 步骤 6: 选择国家
  console.log('📝 步骤 6: 选择国家');
  const countrySelect = await page.$('select[name="user_signup[country_code]"]');
  if (countrySelect) {
    await countrySelect.selectOption('CN');
    console.log('✅ 国家已选择：中国\n');
  }
  
  // 保存当前 HTML
  const html = await page.content();
  fs.writeFileSync('/root/.openclaw/workspace/safety-inspection-app/current-state.html', html);
  console.log('💾 HTML 已保存：current-state.html\n');
  
  // 最终截图
  await page.screenshot({ path: '/root/.openclaw/workspace/safety-inspection-app/final.png', fullPage: true });
  console.log('📸 最终截图已保存：final.png\n');
  
  console.log('✅ 注册流程演示完成！');
  console.log('\n📋 请填写的信息：');
  console.log('   邮箱：13013797@qq.com');
  console.log('   密码：SafetyApp2026!@#');
  console.log('   用户名：safety-app-2026');
  console.log('   国家：中国');
  console.log('\n⚠️  注意：验证码需要人工输入，请查看截图后手动完成！');
  
  await browser.close();
})();
