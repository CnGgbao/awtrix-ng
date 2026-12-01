# AWTRIX NG 简体中文汉化版说明

本仓库 Fork 自 [Blueforcer/awtrix-ng](https://github.com/Blueforcer/awtrix-ng)，在保持与上游固件 100% 功能兼容的前提下，为 Web 管理界面提供了完整的**简体中文汉化**与**无冲突自动同步上游**方案。

## 功能特性

1. **完整汉化覆盖**：涵盖仪表盘、应用管理、内置表盘配置、Berry 脚本编辑器、图标管理与编辑器、音频/铃声/电台、调色板、显示与色彩设置、系统网络/MQTT/GPIO/面板布线、脚本主机 (Script Host)、语音助手、蓝牙手柄、备份恢复与固件升级等全部界面。
2. **默认中文 + 实时切换**：浏览器打开默认显示**简体中文**；点击顶部栏右上角的 **`EN` / `中`** 按钮即可免刷新实时切换中英文（偏好保存在当前浏览器的 `localStorage.awtrixLang` 中）。
3. **ESP32 闪存预算友好**：Linux / TC002 专属词条自动置于 `//linux:begin ... //linux:end` 标记内，编译 ESP32 固件时自动剔除，确保 `WEBUI_GZ` 严格控制在 92 KB 预算以内。
4. **零侵入防冲突架构**：
   - 所有中文词典与动态注入逻辑全部独立封装在 `webui/src/shared/i18n-zh.js` 单一文件中；
   - 上游源码中仅在 `webui/src/manifest.json` 增加了一行引用，**未修改任何其他上游源码文件**；
   - 即使上游未来新增尚未翻译的字段，界面也会自动回退显示英文原文，绝不会报错或空白。

---

## 如何同步原作者 (Blueforcer) 的最新更新

### 方式一：在 GitHub 网页上一键同步（推荐）

1. 打开本仓库的 **Actions** 页面；
2. 在左侧选择 **Sync Upstream (同步官方更新)** 工作流；
3. 点击右上角 **Run workflow** 按钮即可自动拉取 `Blueforcer/awtrix-ng:main`、解决生成文件冲突、重新打包压缩中文化 `webui/index.html` 与 `WebUiAsset.h`、运行测试套件并推送至 `main` 分支。
4. 推送完成后，`CI` 工作流还会自动编译包含最新中文 Web UI 的 ESP32 / ESP32-S3 / TC002 固件产物（可在 Actions 对应构建记录的 Artifacts 中下载）。

### 方式二：在本地命令行一键同步

确保本地已安装 Python 3.10+ 与 Node.js 20+，在仓库根目录运行：

```bash
# 拉取上游更新 + 自动重生成中文 Web UI 资源 + 运行校验并提交推送
python scripts/sync_upstream.py --push
```

也可以先进行演练测试（不提交）：

```bash
python scripts/sync_upstream.py --dry-run
```

---

## 如何修改翻译或补充新词条

1. 编辑 `webui/src/shared/i18n-zh.js`（所有 `STR`、`FIELDS`、`APPF`、`SYSF` 词条均集中在此文件）；
2. 运行独立重打包脚本，重新生成 `webui/index.html` 与 `src/transport/http/WebUiAsset.h` 并检查词条覆盖率：
   ```bash
   python scripts/rebuild_webui.py
   ```
3. 运行测试验证：
   ```bash
   python scripts/test_build_webui.py
   cd webui/test && npm test && node i18n-zh.test.js
   ```
