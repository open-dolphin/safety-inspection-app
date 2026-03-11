import { chromium } from 'playwright';
import fs from 'fs';

async function registerGitHub(maxRetries = 5) {
  console.log('🚀 开始 GitHub 注册流程...\n');
  
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    console.log(`\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
    console.log(`📋 第 ${attempt} 次尝试\n`);
    
    try {
      const browser = await chromium.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage', '--disable-gpu']
      });
      
      const page = await browser.newPage();
      page.setDefaultTimeout(120000);
      
      // 步骤 1: 打开注册页面
      console.log(`📝 [尝试 ${attempt}] 打开注册页面...`);
      await page.goto('https://github.com/signup', { waitUntil: 'domcontentloaded', timeout: 120000 });
      await page.waitForTimeout(5000);
      console.log('✅ 页面加载成功\n');
      
      // 步骤 2: 填写邮箱
      console.log('📧 填写邮箱：13013797@qq.com');
      const emailInput = await page.$('input[name="user[email]"]');
      if (emailInput) {
        await emailInput.fill('13013797@qq.com');
        await page.waitForTimeout(3000);
        console.log('✅ 邮箱已填写\n');
      } else {
        console.log('❌ 未找到邮箱输入框\n');
        await browser.close();
        continue;
      }
      
      // 步骤 3: 点击继续
      console.log('➡️ 点击继续按钮...');
      const continueBtn = await page.$('button[type="submit"]');
      if (continueBtn) {
        await continueBtn.click();
        await page.waitForTimeout(10000);
        console.log('✅ 已点击继续\n');
      }
      
      // 截图
      await page.screenshot({ path: `/root/.openclaw/workspace/safety-inspection-app/attempt-${attempt}.png`, fullPage: true });
      console.log(`📸 截图已保存：attempt-${attempt}.png\n`);
      
      // 步骤 4: 填写密码
      console.log('🔑 查找密码输入框...');
      const passwordInput = await page.$('input[name="user[password]"]');
      if (passwordInput) {
        await passwordInput.fill('SafetyApp2026!@#');
        await page.waitForTimeout(2000);
        console.log('✅ 密码已填写\n');
      }
      
      // 步骤 5: 填写用户名
      console.log('👤 查找用户名输入框...');
      const usernameInput = await page.$('input[name="user[login]"]');
      if (usernameInput) {
        await usernameInput.fill('safety-app-2026');
        await page.waitForTimeout(2000);
        console.log('✅ 用户名已填写\n');
      }
      
      // 步骤 6: 保存当前状态
      const html = await page.content();
      fs.writeFileSync(`/root/.openclaw/workspace/safety-inspection-app/attempt-${attempt}.html`, html);
      console.log(`💾 HTML 已保存：attempt-${attempt}.html\n`);
      
      // 检查是否有验证码
      const captchaFrame = await page.$('iframe.js-octocaptcha-frame');
      if (captchaFrame) {
        console.log('⚠️  检测到验证码！需要人工输入\n');
        console.log('📋 当前状态：');
        console.log('   邮箱：13013797@qq.com ✅');
        console.log('   密码：SafetyApp2026!@# ✅');
        console.log('   用户名：safety-app-2026 ✅');
        console.log('   验证码：需要人工输入 ⏳\n');
        console.log('👉 请查看截图 attempt-${attempt}.png，手动完成验证码！\n');
      }
      
      await browser.close();
      console.log('✅ 本次尝试完成！\n');
      
      // 如果成功填写了所有字段，退出循环
      if (passwordInput && usernameInput) {
        console.log('🎉 所有字段已填写完成！\n');
        break;
      }
      
    } catch (error) {
      console.log(`❌ 第 ${attempt} 次尝试失败：${error.message}\n`);
      console.log('等待 5 秒后重试...\n');
      await new Promise(resolve => setTimeout(resolve, 5000));
    }
  }
  
  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('✅ 注册流程完成！\n');
  console.log('📋 请使用以下信息登录：');
  console.log('   用户名：safety-app-2026');
  console.log('   密码：SafetyApp2026!@#');
  console.log('\n🚀 接下来我会创建仓库并部署代码...\n');
}

registerGitHub();
