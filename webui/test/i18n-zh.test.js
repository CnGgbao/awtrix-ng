/* Verifies Simplified Chinese (zh-CN) localization, live 中/EN language switching,
   default browser vs jsdom detection, and Linux-only asset stripping. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const { boot, goto, flush } = require('./harness');

async function testChineseRenderingAndToggle() {
  const { window, store } = await boot({
    caps: {
      transitions: ['Random', 'Slide', 'Fade'],
      audio: { mp3: true, rtttl: true, radio: true, speech: true },
      voice: true,
      gamepad: true,
      ble: true,
      mqttTls: true,
      bootSound: true,
      enlargeApps: true,
      microphone: true,
      oauth: true,
      secret: true,
      sensors: { light: true },
      display: { width: 32, height: 8, configurable: true },
      gpio: {
        soc: 'esp32',
        max: 39,
        matrix: [32, 21],
        adc1: [[32, 39]],
        inputOnly: [[34, 39]],
        missing: [],
        reserved: [],
        defaults: { pinMatrix: 32, pinBtnLeft: 26, pinBtnSelect: 27, pinBtnRight: 14, pinI2sBclk: -1 }
      }
    }
  });

  try {
    const doc = window.document;
    const langBtn = doc.querySelector('#langbtn');
    assert.ok(langBtn, '#langbtn exists in topbar');

    // In jsdom with unset localStorage, defaults to English so upstream tests pass untouched.
    assert.equal(doc.documentElement.lang, 'en');
    assert.equal(langBtn.textContent, '中');
    assert.equal(doc.querySelector('#nav a[href="#/"]').textContent, 'Dashboard');

    // Click #langbtn -> switches live to Simplified Chinese!
    langBtn.click();
    await flush(40);
    assert.equal(doc.documentElement.lang, 'zh-CN');
    assert.equal(window.localStorage.getItem('awtrixLang'), 'zh');
    assert.equal(langBtn.textContent, 'EN');
    assert.equal(doc.querySelector('#nav a[href="#/"]').textContent, '仪表盘');
    assert.equal(doc.querySelector('#nav a[href="#/apps"]').textContent, '应用');
    assert.equal(doc.querySelector('#nav a[href="#/scripts"]').textContent, '脚本');
    assert.equal(doc.querySelector('#nav a[href="#/system"]').textContent, '系统');

    // Navigate to Display settings and verify Chinese labels, BRI_H, and transitions.
    Object.assign(store.settings, { brightness: 120, autoBrightness: true, transitionEffect: 'Slide' });
    await goto(window, '#/display');
    await flush(40);
    const dispText = doc.querySelector('#view').textContent;
    assert.ok(dispText.includes('调节屏幕显示亮度与电源。'), 'Display group help is localized');
    assert.ok(dispText.includes('开启自动亮度时忽略手动值。'), 'BRI_H dynamic help is localized');
    const transOpts = [...doc.querySelectorAll('option')].map(o => o.textContent);
    assert.ok(transOpts.includes('滑动'), 'Transition option label is localized');

    // Navigate to System settings and verify fields, secret placeholders, GPIO, and Linux sections.
    store.settings.musicSource = 'auto';
    Object.assign(store.system, { wifiSsid: 'HomeWiFi', pinMatrix: 32, pinBtnLeft: -1 });
    await goto(window, '#/system');
    await flush(60);
    const sysText = doc.querySelector('#view').textContent;
    assert.ok(sysText.includes('Wi-Fi 网络'), 'Wi-Fi section is localized');
    assert.ok(sysText.includes('游戏手柄'), 'Gamepad section title is localized');
    assert.ok(sysText.includes('语音助手'), 'Voice assistant section is localized');
    assert.ok(sysText.includes('设备维护'), 'Maintenance section is localized');
    assert.ok(sysText.includes('备份与恢复'), 'Backup section is localized');

    const pwInput = doc.querySelector('#sec-wifi input[type="password"]');
    assert.ok(pwInput, 'Wi-Fi password input found');
    assert.equal(pwInput.placeholder, '（保持不变）', 'Secret widget placeholder is localized');

    const gpioOpts = [...doc.querySelectorAll('#sec-gpio option')].map(o => o.textContent);
    assert.ok(gpioOpts.some(t => t.includes('未连接')), 'GPIO Not connected option is localized');
    assert.ok(gpioOpts.some(t => t.includes('（默认）')), 'GPIO (default) suffix is localized');

    // Click #langbtn again -> switches cleanly back to English!
    langBtn.click();
    await flush(60);
    assert.equal(doc.documentElement.lang, 'en');
    assert.equal(window.localStorage.getItem('awtrixLang'), 'en');
    assert.equal(langBtn.textContent, '中');
    assert.equal(doc.querySelector('#nav a[href="#/"]').textContent, 'Dashboard');
    const enSysText = doc.querySelector('#view').textContent;
    assert.ok(enSysText.includes('Maintenance'), 'English Maintenance restored cleanly');
    assert.ok(enSysText.includes('Backup & restore'), 'English Backup restored cleanly');
  } finally {
    window.close();
  }
}

async function testEmbeddedAssetsCarryChinese() {
  const header = fs.readFileSync(path.join(__dirname, '../../src/transport/http/WebUiAsset.h'), 'utf8');
  const extract = name => {
    const m = header.match(new RegExp(name + '_GZ\\[\\] PROGMEM = \\{([\\s\\S]*?)\\};'));
    assert.ok(m, `${name}_GZ exists`);
    const bytes = Buffer.from(m[1].match(/0x[\da-f]+/g).map(Number));
    return { bytes, html: zlib.gunzipSync(bytes).toString('utf8') };
  };
  const esp32 = extract('WEBUI');
  const linux = extract('WEBUI_FULL');

  assert.ok(esp32.bytes.length <= 92 * 1024, `ESP32 WEBUI_GZ (${esp32.bytes.length} B) fits 92 KB budget`);
  assert.ok(esp32.html.includes('仪表盘'), 'ESP32 embedded asset includes Chinese strings');
  assert.ok(!esp32.html.includes('游戏手柄'), 'ESP32 embedded asset strips Linux-only Chinese strings');
  assert.ok(linux.html.includes('游戏手柄'), 'Linux/TC002 full asset includes Linux-only Chinese strings');
}

(async () => {
  await testChineseRenderingAndToggle();
  await testEmbeddedAssetsCarryChinese();
  console.log('i18n-zh: Chinese rendering, live 中/EN toggle, and asset checks passed');
})().catch(err => {
  console.error(err);
  process.exitCode = 1;
});
