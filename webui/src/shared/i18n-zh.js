// Standalone Simplified Chinese (zh-CN) localization & live language switcher.
// Self-contained so upstream merges only touch manifest.json by one line.
(()=>{
const ZH_STR={
  skip:'跳至内容',mainnav:'主导航',dash:'仪表盘',display:'显示',system:'系统',icons:'图标',palettes:'调色板',log:'日志',
  audioTab:'音频',
  mp3s:'MP3',
  mp3shelp:'先显示自传 MP3，后显示随脚本安装的音效。',
  mp3find:'搜索音频',mp3nohit:'无匹配音频',mp3n:'个音频',
  sndOwner:'确定？正被 {s} 使用',sndOrphan:'脚本已移除',delSndAsk:'{s} 含专属音效（{n}）。',delWithSnd:'连同音效删除',keepSnd:'保留音效',sndLink:'音效 ({n})',sndAdd:'添加音效',sndNoScript:'该脚本已不在时钟上。',
  sndRestart:'重启 {s} 后生效。',
  sndNoMp3:'非 MP3 文件。',sndName:'请重命名：仅限字母、数字、_、-，最多 32 字符。',sndFull:'存储空间不足。',sndClash:'同名音频已存在',sndDl:'无法从 Hub 下载 {f}。',
  sndRoom:'空间不足：需 {n}，仅剩 {f}。',
  sndOff:'已跳过音效：设备不支持 MP3。',sndStep:'音效 {i}/{n}：{f}',
  sndInst:'正在安装 {s}…',sndDel:'正在清理旧音效…',retry:'重试',
  fitSave:'仍然保存',fitImport:'仍然导入',
  nowon:'当前播放',nowidle:'未在播放',
  radioTab:'电台',
  radioH:'网络广播电台。',
  radionone:'暂无电台，请在下方添加。',
  radioname:'名称',radiourl:'流地址',
  radioadd:'添加电台',
  radiodupe:'名称已被占用',radiobadurl:'须以 http:// 或 https:// 开头',

  appsTab:'应用',apploop:'轮播显示',apploopH:'依次轮流显示，拖动 ⠿ 排序。',
  background:'后台运行',backgroundH:'常驻后台运行，不参与显示。',
  ondemandapps:'设备菜单',ondemandH:'长按时钟中键选择 Scripts 启动，再长按退出。',start:'启动',started:'正在启动…',
  disabledapps:'已停用',disabledH:'未运行。',
  sharedcfg:'共享设置',sharedcfgH:'供多个脚本共用。',
  switchto:'显示',more:'操作',dupapp:'复制项',moveUp:'上移',moveDown:'下移',
  noapps:'暂无应用',dragord:'拖动排序',
  kindBuiltin:'内置',kindScript:'脚本',kindPushed:'推送',kindModule:'模块',
  appRuns:'运行 {n}',appOn:'已启用 {n}',appOff:'已停用 {n}',
  undo:'撤销',undone:'已撤销',
  chipErr:'错误',chipFit:'不适配',chipRun:'运行中',chipRunH:'正在屏幕显示。',
  chipSkip:'已跳过',chipSkipH:'本轮跳过，仍保留在轮播中。',
  chipGone:'无数据',chipGoneH:'暂无数据，下次更新后显示。',
  orderSaved:'已保存',
  modules:'模块',modulesH:'供其他脚本用 import 加载的代码。',
  modnone:'暂无模块',
  suCheck:'检查更新',suChecking:'检查更新中…',suReady:'可更新',suCurrent:'已是最新',suLocal:'本地已改',suMissing:'Hub 已下架',suOffline:'无法连接 Hub',suUpdate:'更新脚本',suCopy:'存为新脚本',suConfirm:'从 Hub 安装此版本？应用设置将保留。',suModified:'脚本已被修改，建议存为新脚本以保留改动。',suBusy:'正在更新…',suDone:'脚本已更新',suFirmware:'请先升级固件以更新脚本。',suChanged:'脚本已变更，请重新检查。',suIntegrity:'下载校验不一致，请重试。',suUnknown:'未检查',
  suRevision:'Hub 版本',
  reqNeeds:'{s} 需要：',reqHub:'从 Hub 安装',reqSelf:'缺失，需手动安装',reqGone:'Hub 无此项，需手动安装',reqWith:'全部安装',reqOnly:'仅此脚本',reqDone:'已安装 {s} 与 {d}',reqGot:'已安装 {d}',reqLeft:'仍缺少：',reqFail:'{d} 安装失败：',reqMissing:'缺少：',reqInstall:'安装',
  cfgTitle:'设置',cfgHide:'收起设置',cfgLoading:'加载设置中…',cfgNone:'无设置项。',
  cfgSaved:'已保存，应用已重启。',cfgSavedBuiltin:'已保存',cfgDefaults:'恢复默认',
  cfgInherit:'全局文字颜色',cfgGroupTime:'时间',cfgGroupDate:'日期',cfgGroupCalendar:'日历与日期',cfgGroupWeekday:'星期条',
  cfgWarnH:'此脚本设置块有误，请在编辑器修复。',
  save:'保存',saved:'已保存',sure:'确定？',cancel:'取消',del:'删除',edit:'编辑',
  discard:'放弃',unsaved:'项未保存更改',choose:'选择文件…',
  upload:'上传',uploaded:'已上传',
  neterr:'无法连接时钟',power:'电源',brightness:'亮度',prevapp:'上一应用',nextapp:'下一应用',rotpause:'暂停轮播',rotplay:'恢复轮播',
  dismiss:'关闭通知',dismissed:'通知已关闭',
  snap:'保存截图',rec:'录制 GIF',recstop:'停止并保存 GIF',
  livepre:'实时预览',version:'版本',host:'主机名',ip:'IP 地址',mac:'MAC 地址',wifi:'Wi-Fi',uptime:'运行时间',ram:'可用内存',psram:'PSRAM',
  psramnone:'无',
  battery:'电量',light:'光强',temp:'温度',hum:'湿度',curapp:'当前应用',
  excellent:'极佳',good:'良好',fair:'一般',weak:'较弱',
  advanced:'高级',advhelp:'尚无专属表单的参数，请谨慎修改。',
  rebootreq:'已保存，重启后生效。',rebootnow:'立即重启',rbclose:'关闭',
  rebooting:'正在重启… 页面将自动刷新。',reboot:'重启',
  apbanner:'配网模式：请在下方连接 Wi-Fi。',
  macH:'开启 MAC 过滤的网络需登记此地址。',
  scan:'扫描',scanning:'扫描中…',networks:'个网络',
  maint:'设备维护',mainthelp:'固件升级与重置。',
  apmaintH:'重启以应用已保存的 Wi-Fi 设置。',
  fwfile:'上传固件 (.bin)',
  update:'固件更新',updchk:'检查更新',updchecking:'检查更新中…',
  updcur:'{v} 已是最新版本。',updnew:'发现新版本 {v}',updfail:'检查更新失败，请稍后重试。',updrate:'请求过于频繁，请稍后再试。',
  updnotes:'更新说明',updavail:'有更新',
  updinstall:'下载并安装',upddownloading:'正在下载固件…',upduploading:'正在上传固件…',updnotready:'该版本暂未就绪，请稍后再试或手动上传。',updbadfile:'固件校验失败，未安装，请重试。',updbusy:'固件更新正在进行中。',
  resetset:'重置显示设置',resetsetH:'恢复默认显示设置，保留网络配置。',
  factory:'恢复出厂设置',factoryH:'清空 Wi-Fi、文件与全部设置，输入主机名确认。',
  erase:'清空全部',eraseNo:'主机名不匹配',
  bkSection:'备份与恢复',bkSectionH:'打包下载所选内容为 ZIP，或从备份恢复。',
  bkSectionAp:'恢复',
  bkTitle:'创建备份',bkDownload:'下载备份',bkDownloadH:'勾选要包含的内容并保存 .zip。',
  bkWorking:'打包中…',bkDone:'备份已下载',bkAll:'全选',
  bkWifi:'Wi-Fi',bkSettings:'设置',bkIcons:'图标',bkMelodies:'铃声',bkPalettes:'调色板',bkMp3:'MP3',bkRadio:'电台',bkScripts:'脚本',bkApporder:'应用顺序',
  bkRestoreT:'恢复备份',bkRestore:'选择备份…',
  bkRestoreH:'上传备份 .zip 文件。',
  bkCaptiveHint:'配网弹窗无法上传文件，请在浏览器打开：',
  bkRestored:'备份已恢复',bkWarnings:'条警告',bkRebootQ:'已恢复，立即重启？',
  of:'/',free:'可用',
  editorTab:'图标编辑',
  edLoading:'加载编辑器中…',
  edUnreachable:'编辑器加载失败。',
  edIconOpenError:'无法打开该图标。',
  edLiveSize:'尺寸过大，无法实时预览。',edLiveColors:'颜色过多，无法实时预览。',
  edLiveKeep:'时钟保留显示上一可用帧。',
  edLiveStill:'动画过大无法实时串流，仅显示当前帧。',
  melodies:'铃声',melodieshelp:'供通知和脚本使用的提示旋律。',
  newmelo:'新建铃声',meloname:'名称',melortttl:'d=4,o=5,b=120:c,e,g',
  melopre:'浏览器试听',meloprestop:'停止',meloplay:'时钟播放',melostop:'停止时钟播放',
  mixer:'混音器',
  audnone:'无音频输出，请在“系统 › GPIO”配置蜂鸣器或扬声器引脚。',
  melonone:'暂无铃声',
  melonotes:'音符',melobroken:'旋律格式无效',
  meloexists:'同名铃声已存在',
  melobadname:'名称仅限字母、数字、_、-，最多 24 字符',
  idbnone:'无匹配图标',idbfail:'无法连接 Hub，请检查网络。',
  idbterms:'发布即代表同意服务条款。',
  hubConnect:'连接 Hub',hubStorageFail:'无法保存密钥，请允许本站存储数据后重试。',
  hubIconUnavailable:'该图标在 Hub 上已不可用。',hubDownloadFailed:'下载失败，请重试。',hubPublishFailed:'发布失败，请重试。',hubPublishing:'发布中…',
  hubSection:'AWTRIX Hub',hubSectionH:'连接 Hub 账号以获取图标、脚本更新并分享图标。',
  hubAuthRequired:'请先连接 Hub 账号再下载。',hubAuthRejected:'Hub 拒绝了此密钥，请核对或更换。',hubWrongHost:'图标来自其他站点，请前往原站点下载。',hubTokenLbl:'Hub 连接密钥',hubTokenH:'仅保存在当前浏览器。',
  hubOn:'已保存',hubOff:'未保存',hubClear:'清除密钥',hubCleared:'已移除浏览器中的 Hub 密钥。',hubStored:'Hub 密钥已保存。',
  hubGetLbl:'获取连接密钥',hubGetH:'从 Hub 账号设置中复制密钥。',hubGet:'打开 Hub 账号',
  icfromhub:'来自 Hub',icmodified:'本地已改',icchecking:'检查状态中…',icunknown:'无法连接 Hub',
  icviewhub:'在 Hub 查看',icvariant:'作为新图标分享',
  icoriginfail:'图标未关联 Hub 来源，请重新安装。',
  icconflict:'已有同名图标：',
  icpubname:'图标名称',icpubexample:'Sunny sky',
  icpubnamehelp:'请使用含字母的描述性名称。',
  scricons:'安装图标',scriconsok:'图标已就绪',
  scriconserr:'以下图标安装失败：',idbsend:'发布',
  icintro:'选择或自制屏幕像素图标。',icsearch:'搜索已装图标',icclear:'清空搜索',icstorage:'存储空间',icdownload:'下载图标',
  icupload:'上传图标',icuploadhelp:'从本地选择图片，GIF 将保留动画。',icdrop:'点击或拖拽文件至此 · GIF / PNG / JPG',ichub:'在 Hub 查找图标',ichubhelp:'浏览社区图标并发送到此时钟。',ichubopen:'适配本机的图标',iccreate:'绘制图标',iccreatehelp:'为时钟绘制静态或动态像素图标。',
  icown:'本机图标',icclash:'同名图标已存在',icadd:'添加',icnone:'暂无图标',icsend:'发布到 Hub',icshow:'在时钟显示',
  idbdone:'图标已发布到 Hub。',idbopen:'查看图标',
  idbdup:'该图标已在 Hub 存在：',
  close:'关闭',
  idbe_badFormat:'无法读取此图片，请换一个文件。',
  idbe_tooLarge:'图片不得超过 64 KB。',
  idbe_badName:'该名称不可用，请更换。',
  idbe_descriptiveNameRequired:'请使用含字母的名称，如“Sunny sky”。',
  idbe_tooBig:'图片尺寸超出 Hub 限制。',
  idbe_rateLimited:'操作过快，请稍候再试。',
  idbe_duplicate:'该图标已存在于 Hub。',
  idbe_notLoggedIn:'请先连接 Hub 账号再发布。',
  scriptsTab:'脚本',
  scrHubFind:'适配本机的脚本',
  capGamepad:'手柄',capBle:'蓝牙',capEffect:'多层音效',capSong:'合成器',capMic:'麦克风',capSpeech:'语音播报',capMp3:'MP3 播放',
  capRadio:'网络电台',capRtttl:'铃声',capTrack:'DFPlayer',capLight:'光敏传感器',capOauth:'服务登录',capCrypto:'加密函数',capTcp:'TCP 连接',capPanel:'{w}×{h} 面板',
  fitNeeds:'不适配本机：需 {w}。',reqNoFit:'需 {w}',suNoFit:'此版本需 {w}。',
  recNative:'1:1 原始像素尺寸，适用于上传 Hub。',
  scrnone:'未打开文件',
  scrkeys:'Ctrl-. API · Ctrl-S 保存 · Ctrl-/ 注释',
  newscr:'新建模板脚本',import:'导入',export:'导出',
  newmod:'新建模板模块',
  scrbadname:'名称仅限字母、数字、_、-，最多 32 字符',
  rename:'重命名',renamed:'已重命名',scrnolist:'暂无脚本',
  sharedHead:'共享值',shnone:'暂无数据',
  shhelp:'脚本通过 shared.set() 共享的值，重启清空。',
  scrclash:'同名脚本已存在',
  scrempty:'编辑器为空',
  scrok:'运行中',scrbroken:'已保存，但脚本有错误',
  scroffTitle:'脚本功能已关闭',
  scroffGo:'开启',
  appsscroff:'脚本功能已关闭。',
  scrimported:'已导入编辑器',
  scrpreview:'在时钟显示',scrpreviewed:'已在时钟显示',
  scrline:'行',scrreload:'已重载',
  scrcode:'代码',scrdata:'数据',dataobj:'数据须为 JSON 对象 { … }',datafix:'JSON 无效，请修正标记行。',
  scrinhook:'运行错误于',
  palhelp:'用于光效、文字、图表和进度条的渐变色。',
  paledit:'调色板编辑',name:'名称',tryit:'在时钟试看',newpal:'新建调色板',
  palsaved:'调色板已保存',palname:'仅限字母、数字、_、-',
  palbuiltin:'内置',palyours:'自定义',palnone:'暂无自定义调色板',
  paloverr:'已改',paldup:'复制',palreset:'恢复原版',
  palrestored:'已恢复原版',palstops:'色标',palstop:'色标',
  paladd:'添加色标',palrmstop:'移除色标',palfull:'最多支持 16 个色标。',
  palstopcol:'色标颜色',palstoppos:'位置',paleven:'均匀分布',
  palbad:'文件无法读取，时钟无法使用。',
  palblend:'平滑混合',palblendh:'仅供预览，实际混合由各应用决定。',
  palsaveas:'另存为新项',paloverride:'替换内置',
  palunsaved:'此调色板有未保存更改。',
  palwillover:'为内置调色板，保存将替换原配色。',
  palownhelp:'改名可另存副本并保留原项。',
  loghelp:'设备实时运行日志。',
  clear:'清空',copy:'复制',copied:'已复制',autoscroll:'自动滚动',
  deleted:'已删除',playing:'播放中',shown:'已在时钟显示',
  nofiles:'暂无文件',
  grpBright:'亮度',grpBrightH:'调节屏幕显示亮度与电源。',
  grpApps:'应用轮播',grpAppsH:'轮播列表在“应用”页中管理。',
  grpText:'文字',grpTextH:'文字外观与滚动方式。',
  grpOverlay:'天气特效',grpOverlayH:'全局叠加在应用上方的天气动画。',
  grpColor:'色彩',grpColorH:'整屏色彩与伽马校准。',
  grpWifi:'Wi-Fi 网络',grpWifiH:'修改后需重启生效。',
  grpWeb:'Web 服务',grpWebH:'网页端口与登录认证。',
  grpMqtt:'MQTT',grpMqttH:'MQTT 消息服务器连接。',
  mqStatus:'连接状态',mqStatusH:'当前连接情况。',
  mqoff:'关闭',mqdown:'未连接',mqbusy:'连接中…',mqup:'已连接',
  grpMirror:'画面镜像',grpMirrorH:'在同尺寸时钟间同步画面。',miStatus:'状态',miShared:'观看端',
  mioff:'关闭',mioffline:'无网络',miresolving:'查找中…',minotFound:'未找到时钟',
  miwaiting:'无响应',miidle:'暂无共享',mifiltered:'应用未勾选',
  misizeMismatch:'尺寸不符',minoMemory:'内存不足',mishowing:'镜像中',
  shSection:'脚本主机',shSectionH:'在局域网电脑上运行脚本，时钟仅负责显示。',
  shFound:'已发现',shAddr:'主机地址',shAddrH:'脚本主机的域名或 IP。',shCode:'配对码',
  shCodeH:'脚本主机状态页上的 6 位配对码。',shPair:'配对',shRepair:'重新配对',shUnpair:'解除配对',
  shState:'脚本主机',shUp:'已连接',shDown:'无响应',shResolving:'解析中…',shNotFound:'未找到',
  shAuth:'脚本主机不识别此时钟。',shNoAnswer:'脚本主机无响应。',
  shMove:'正在迁移 {s}…',shPaired:'已配对，时钟正在重启。',shWait:'等待时钟重启…',
  shBack:'迁回本机',shLeave:'留在主机',shBackAsk:'是否将脚本迁回时钟本机？',
  shBackDone:'脚本已迁回时钟。',shLeft:'仍留在脚本主机：{s}',
  shMoveTo:'迁移',shTake:'携带我的脚本',shTakeH:'设置与保存的数据一并迁移。',
  shGone:'原脚本主机无响应。是否不带脚本直接切换？（原脚本仍留在旧主机）',
  shWithout:'不带脚本继续',
  oaSection:'账号登录',oaStatus:'状态',oaId:'Client ID',oaSecret:'Client Secret',oaKeep:'已保存 – 输入可替换',
  oaSecretPkce:'部分服务商无需填写。',
  oaSignIn:'登录',oaSignOut:'退出登录',oaDone:'已登录',oaInvalid:'@oauth 声明无效',
  oasignedIn:'已登录',oasignedOut:'未登录',oapending:'登录中…',oaerror:'登录失败',
  seSection:'API 密钥',seSet:'已保存',seEmpty:'未设置',seRemove:'移除',seInvalid:'应用密钥声明有误',
  seHosts:'仅发往',
  seWarn:'仅为您信任的应用填写密钥。开启网页登录可防止其他页面访问。',
  //linux:begin
  gpNone:'未配对手柄',gpPair:'添加手柄',gpPairH:'将手柄设为配对模式后点击“配对”。',gpPairBtn:'配对',gpForget:'忽略',gpPhone:'手机',
  gpDevice:'手柄',gpPlayer:'玩家',gpFull:'请先忽略一个手柄再添加。',
  vcSection:'语音助手',vcSectionH:'向时钟提问并收听回答。',
  vcAssist:'助手来源',vcAssistH:'选择由 Home Assistant 或本地应用应答。',vcAssistHa:'Home Assistant',
  vcUnset:'未配置',vcUnsetH:'请填写地址和访问令牌。',vcLast:'上次尝试：',
  svSection:'时钟语音',svSectionH:'按对应语言朗读文本的语音包。',
  svActive:'当前语音',svNone:'无语音',svBuiltinTag:'内置',svBuiltin:'恢复内置',
  svPack:'语音包',svPackH:'.atts 文件，移除前将替代内置语音。',
  svUpload:'上传',svLine:'试听',svLineP:'你好，这是我的声音。',svSay:'朗读',
  capVoice:'语音录制',capSecret:'密钥存储',
  vcWake:'唤醒词',vcWakeH:'实验功能。麦克风常开，说“Hey AWTRIX”唤醒。',vcWakeWait:'等待语音助手就绪。',
  vcSens:'灵敏度',vcSensH:'越高越易唤醒，但也更易误触。',
  vcSenslow:'低',vcSensnormal:'标准',vcSenshigh:'高',vcSenscustom:'自定义',
  vcCut:'唤醒阈值',vcCutH:'越低拾音越远，但更易误触。',
  vcHaBox:'Home Assistant 设置',vcUrl:'地址',
  vcToken:'令牌',vcTokenH:'在 Home Assistant“个人资料 › 安全”中创建。',vcTokenAgain:'地址已改，请重新粘贴令牌',vcConnect:'连接',
  vcPipe:'HA 语音管道',vcPipeH:'选择应答的 Home Assistant 语音助手。',vcPipeDef:'默认',
  vcDev:'房间设备',vcDevH:'关联本房间设备后，说“开灯”即指本房间。',vcDevP:'可选',
  vcready:'就绪',vcstarting:'启动中…',vclistening:'聆听中',vcprocessing:'思考中…',vcspeaking:'播报中',
  vceconnectionLost:'连接断开',vcxconnectionLost:'请检查地址并确认 Home Assistant 正在运行。',
  vcetokenRejected:'令牌被拒',vcxtokenRejected:'请新建令牌并粘贴到下方。',
  vcehaError:'Home Assistant 错误',vcxhaError:'详情请查看 HA 日志。',
  vcepipelineIncomplete:'语音未配齐',vcxpipelineIncomplete:'请在 HA 语音助手中添加语音转文字和文字转语音。',
  vcenothingUnderstood:'未听清',vcxnothingUnderstood:'请在开始聆听后立即说话。',
  vceaudioTooSlow:'Wi-Fi 过慢',vcxaudioTooSlow:'请将时钟移近路由器。',
  vcetimeout:'响应超时',vcxtimeout:'请尝试更快的语音服务。',
  vcemicrophoneFailed:'麦克风故障',vcxmicrophoneFailed:'请重试或重启时钟。',
  vceplaybackFailed:'播放失败',vcxplaybackFailed:'请使用输出 MP3 或 WAV 的语音合成服务。',
  vcemicrophoneUpdate:'麦克风待更新',vcxmicrophoneUpdate:'请保持连接 USB 供电。',
  vceconfigUnavailable:'配置不可读',vcxconfigUnavailable:'请重新选择并配置助手。',
  vceappMissing:'应用不存在',vcxappMissing:'请先安装该应用或改选其他助手。',
  vceappOff:'应用已停用',vcxappOff:'请在“应用”页开启该应用。',
  vceappBroken:'应用有错误',vcxappBroken:'请在“脚本”页查看修复。',
  vcfurl:'请检查地址',vcftoken:'请重新粘贴令牌',vcfpipeline:'请另选一个',vcfdevice:'无效的设备链接',vcfassistant:'无效的应用名',vcfwakeCutoff:'请输入 0.30 至 0.99',
  ipOn:'iPhone 互联',ipOnH:'开启后在 iPhone“设置 › 蓝牙”中配对此时钟。',ipWait:'等待 iPhone 连接',
  ipForget:'忽略 iPhone',ipForgot:'也请在 iPhone 蓝牙中忽略此时钟。',
  acTitle:'支持 AWTRIX',
  acWhy:'统计运行 AWTRIX NG 的 TC002 数量有助于推进与 Ulanzi 的合作，按台数获得项目支持，让未来新款时钟继续支持 AWTRIX。',
  acWhat:'同意后，时钟会用芯片 ID 派生的匿名码向 Hub 一次性报备，不含姓名、位置或使用数据，且不发给厂商。无论选哪项功能完全一致，发送后无法撤回。',
  acState:'状态',acOff:'未统计',acOffH:'您此前选择了不参与，点击右侧即可支持项目。',acCount:'统计本机',acDone:'已统计，感谢支持',
  acYes:'好的，参与统计',acNo:'暂不参与',acMore:'具体发送什么？',acPrivacy:'隐私政策',
  //linux:end
  mqRetry:'重试于',
  mqeNoWifi:'无 Wi-Fi',mqeHost:'找不到主机',mqeRefused:'连接被拒',
  mqeAuth:'认证失败',mqeRejected:'服务器拒绝',mqeTimeout:'连接超时',mqeLost:'连接丢失',
  grpTime:'时间',grpTimeH:'授时服务器与时区。',
  tzDetect:'使用当前时区',tzDetectH:'采用当前浏览器的时区。',
  tzDstOn:'夏令时',tzDstOff:'标准时间',tzNoDst:'无夏令时',
  tzNext:'下次切换',tzUnknown:'时钟暂不支持浏览器报告的时区：',
  grpPanel:'灯板',grpPanelH:'LED 灯板走线方式，除总宽度外立即生效。',
  pnSize:'显示尺寸',pnSizeH:'由下方参数决定。',
  pnLeds:'颗 LED',pnPanelsOf:'块灯板 ×',pnOne:'单块灯板',
  pnBadWidth:'总宽度须在 32 至 128 之间。',
  grpHw:'亮度与传感器',grpHwH:'自动亮度范围与传感器校准。',
  grpGpio:'GPIO',grpGpioH:'引脚功能分配，重启后生效。',
  preset:'预设接线',presetH:'一键填入常见主板的引脚配置。',
  presetUlanzi:'Ulanzi TC001',presetAwtrix2:'AWTRIX 2 主板',
  presetApplied:'已填入预设，请核对后保存。',
  pinUsed:'已占用',optStored:'当前保存值',
  wakeNo:'此引脚无法从深睡唤醒，仅定时器可唤醒。',
  grpBtn:'按键',grpBtnH:'机身实体按键设置。',
  grpSndHw:'音频',grpSndHwH:'音频硬件与声音选项。',
  grpScript:'脚本引擎',grpScriptH:'管理设备上的 Berry 脚本。',
  grpMisc:'其他',grpMiscH:'其余杂项设置。',
};

const ZH_BRI_H='开启自动亮度时忽略手动值。';
const ZH_HHELP='使用全局文字颜色或自定义颜色。';

const ZH_FIELDS={
  brightness:'亮度|'+ZH_BRI_H,
  autoBrightness:'自动亮度|跟随环境光传感器调节。',
  power:'屏幕开关|仅熄灭灯板，不断开电源。',
  appDurationMs:'应用停留时长|单个应用展示的时间。',
  autoTransition:'自动轮播|自动切换到下一个应用。',
  transitionDurationMs:'切换动画时长|过渡耗时，0 为瞬间切换。',
  transitionEffect:'切换效果|应用切换时的过渡动画。',
  transitionDirection:['切换方向','反转方向性切换动画。',{normal:'正向',reverse:'反向'}],
  blockNavigation:'锁定实体键|禁止按键手动切换应用。',
  textColor:'文字颜色|应用于所有文字。',
  uppercase:'全部大写|英文字母显示为大写。',
  //linux:begin
  enlargeApps:'放大应用|将 8 行像素的推送和通知双倍放大填满屏幕。',
  //linux:end
  'scroll.mode':['滚动模式','超长文本的显示方式。',{
    static:'静止截断',wrap:'单次重头滚',loop:'首尾连续循环',bounce:'左右往返'}],
  'scroll.direction':['滚动方向','文字移动方向。',{left:'从右向左',right:'从左向右'}],
  'scroll.entry':['文本入场','首次出现的位置。',{inline:'直接显示',offscreen:'从边缘滑入'}],
  'scroll.whenFits':['短文本处理','宽度未超出屏幕时。',{static:'保持静止',scroll:'仍然滚动'}],
  'scroll.speed':'滚动速度|100% 为标准速度，0 停止。',
  'scroll.gap':'循环间距|重复文本间的像素间距。',
  'scroll.holdMs':'停顿时间|起滚前及折返处的停顿。',
  overlay:['天气叠加','纯视觉效果，不联动真实天气。',{
    '':'无',rain:'下雨',snow:'下雪',drizzle:'毛毛雨',storm:'暴风雨',thunder:'雷电',frost:'冰霜'}],
  overlaySpeed:'特效速度|100% 为标准速度。',
  saturation:'饱和度|0% 为黑白灰度。',
  gamma:'伽马值|越高中间调越暗。',
  colorCorrection:'色彩校正|修正偏色，纯白为关闭。',
  colorTint:'色调滤镜|整屏染色，纯白为关闭。',
};

const ZH_APPF={
  timeMode:['时钟布局','时间应用的绘制样式。',{
    0:'仅时间',1:'日历 + 底部星期条',2:'日历 + 顶部星期条',
    3:'螺旋日历 + 底部星期条',4:'螺旋日历 + 顶部星期条',5:'大字时钟',6:'二进制时钟'}],
  //linux:begin
  clockFace:['表盘样式','时间应用的表盘。',{
    sheet:'日历页',ring:'圆环日历',flap:'翻页钟',month:'月历页',big:'大字时钟'}],
  //linux:end
  time24h:'24 小时制|关闭则为 12 小时制。',
  timeLeadingZero:'前导补零|显示 07:05 而非 7:05。',
  timeShowSeconds:'显示秒数|仅在空间足够的布局下显示。',
  timeShowAmPm:'AM/PM 标识|仅 12 小时制且隐藏秒数时显示。',
  timeSeparatorMode:['时分冒号','闪烁可在无秒数时体现读秒。',{
    steady:'常亮',blink:'每秒闪烁',pulse:'呼吸渐变'}],
  dateOrder:['日期顺序','日月年的排列顺序。',{
    dayMonthYear:'日.月.年 (31.12.25)',monthDayYear:'月/日/年 (12/31/25)',yearMonthDay:'年-月-日 (25-12-31)'}],
  dateSeparator:['日期分隔符','月日间的分隔字符。',{
    dot:'点号 (31.12.)',slash:'斜杠 (31/12)',dash:'横线 (31-12)'}],
  dateYearMode:['显示年份','隐藏年份可留出更多空间。',{
    none:'隐藏',twoDigit:'两位 (25)',fourDigit:'四位 (2025)'}],
  dateShowWeekday:'星期前缀|日期前显示星期缩写（如 Wed 31.12.）。',
  dateMonthNames:'英文月份名|显示“31 Dec”而非“31.12”。',
  'weekdayBar.show':'显示星期条|用七个刻度代表一周七天。',
  'weekdayBar.startOnMonday':'周一起始|仅影响排列顺序。',
  'weekdayBar.weekendDays':'周末日期|使用周末配色的星期。',
  'weekdayBar.activeColor':'今天（工作日）|当日刻度颜色。',
  'weekdayBar.inactiveColor':'其他工作日|其余工作日刻度颜色。',
  'weekdayBar.weekendActiveColor':'今天（周末）|今日恰逢周末时的颜色。',
  'weekdayBar.weekendInactiveColor':'其他周末|其余周末刻度颜色。',
  timeColor:'时间颜色|'+ZH_HHELP,
  dateColor:'日期颜色|'+ZH_HHELP,
  calendarHeaderColor:'日历页眉色|日历顶部颜色，部分布局也用于周末。',
  calendarTextColor:'日历数字色|日期数字颜色。',
  calendarBodyColor:'日历底色|日历背景颜色。',
  //linux:begin
  calendarAnimation:'日历撕页动画|切到时钟及午夜时播放撕页效果。',
  //linux:end
  useCelsius:'摄氏度|关闭则使用华氏度。',
  temperatureColor:'温度颜色|'+ZH_HHELP,
  humidityColor:'湿度颜色|'+ZH_HHELP,
  batteryColor:'电量颜色|'+ZH_HHELP,
};

const ZH_SYSF={
  wifiSsid:'Wi-Fi 网络|选择或输入网络名称。',
  wifiPass:'Wi-Fi 密码|留空则保留原密码。',
  hostname:'主机名|局域网设备名，留空自动生成。',
  netStatic:'静态 IP|关闭则使用 DHCP（推荐）。',
  ip:'IP 地址|带掩码位数，如 192.168.1.50/24。',
  gateway:'默认网关|通常为路由器地址。',
  subnet:'子网掩码|',
  dns1:'首选 DNS|域名服务器，通常为路由器。',
  dns2:'备用 DNS|首选无响应时使用。',
  wifiConnectTimeout:'连接超时|开机等待连接时长，超时开启配网热点。',
  wifiRoamRssi:'漫游阈值|信号低于此值时切换 AP，0 为关闭。',
  webPort:'网页端口|默认 80。',
  authEnabled:'启用登录|访问网页与 API 需输入密码。',
  authUser:'用户名|启用登录后必填。',
  authPass:'密码|留空则保留原密码。',
  mqttEnabled:'启用 MQTT|连接下方配置的服务器。',
  mqttHost:'服务器地址|IP 或主机名。',
  mqttPort:'服务器端口|常规一般为 1883。',
  //linux:begin
  mqttTls:'TLS 加密|加密连接，通常端口 8883。',
  mqttTlsPin:'|',
  //linux:end
  mqttUser:'用户名|允许匿名连接时可留空。',
  mqttPass:'密码|留空则保留原密码。',
  mqttPrefix:'主题前缀|留空则使用设备 ID。',
  haDiscovery:'HA 自动发现|向 Home Assistant 自动注册设备。',
  haPrefix:'HA 发现前缀|留空默认为 homeassistant。',
  ntpServer:'NTP 服务器|授时源，默认 pool.ntp.org。',
  tzName:'时区|自动切换夏令时（国内选 Asia/Shanghai）。',
  tz:'时区规则|',
  panelWidth:'单板宽度|单块灯板的横向像素。',
  panels:'串联块数|级联的灯板数量。',
  panelStart:['首颗 LED','信号线接入的角落。',{
    topLeft:'左上',topRight:'右上',bottomLeft:'左下',bottomRight:'右下'}],
  panelWiring:['走线方向','灯珠排列方向。',{rows:'按行横向',columns:'按列纵向'}],
  panelColorOrder:'色彩顺序|颜色不对时调整此项。',
  panelSerpentine:'蛇形走线|隔行反向折返排列。',
  panelChainReverse:'反向级联|信号线从另一端进入。',
  panelChainSerpentine:'交替倒置|每隔一块灯板倒装。',
  mirror:'水平镜像|画面左右翻转。',
  rotate:'旋转 180°|画面上下颠倒并交换左右键。',
  minBrightness:'最低亮度|自动亮度下限。',
  maxBrightness:'最高亮度|自动亮度上限。',
  ldrFactor:'光敏系数|缩放光敏传感器读数。',
  ldrGamma:'光敏伽马|越高中等光线下越暗，1.0 关闭。',
  ldrOnGround:'光敏接 GND|光敏电阻接在地线侧时开启。',
  brightnessSmoothing:'亮度平滑|越高对光线变化响应越缓和。',
  batteryDividerRatio:'电池分压比|仅在电量百分比不准时修改。',
  tempOffset:'温度偏移|叠加到读数，-9 可抵消机壳发热。',
  humOffset:'湿度偏移|叠加到湿度读数。',
  tempDecimals:'温度小数位|小数点后保留位数。',
  lowBatteryThreshold:'低电告警|低于此电量告警，0 关闭。',
  swapButtons:'交换左右键|左右键方向相反时开启。',
  buttonCallback:'按键回调|按键时调用的 HTTP URL。',
  pinMatrix:'LED 数据脚|连接灯板的数据线。',
  pinBtnLeft:'左键引脚|切换上一应用。',
  pinBtnSelect:'中键引脚|关闭通知；双击开关屏幕。',
  pinBtnRight:'右键引脚|切换下一应用。',
  pinBattery:'电池引脚|电池电压采样输入。',
  pinLdr:'光敏引脚|光照传感器输入。',
  pinBuzzer:'蜂鸣器引脚|播放提示音和铃声。',
  pinI2cSda:'I2C SDA|传感器总线数据线。',
  pinI2cScl:'I2C SCL|传感器总线时钟线。',
  pinDfRx:'DFPlayer RX|连接 DFPlayer 模块。',
  pinDfTx:'DFPlayer TX|连接 DFPlayer 模块。',
  pinI2sBclk:'I2S BCLK|外置 DAC 位时钟。',
  pinI2sLrclk:'I2S LRCLK|外置 DAC 声道时钟。',
  pinI2sDout:'I2S DOUT|外置 DAC 数据输出。',
  pinI2sMclk:'I2S MCLK|仅部分 DAC 需要。',
  pinAmpEnable:'功放使能|控制功放芯片开关。',
  volume:'主音量|',
  radioVolume:'电台|',
  appVolume:'应用|',
  alertVolume:'提示音|',
  //linux:begin
  bootSound:'开机音效|启动时播放提示音。',
  musicSource:['律动音源','频谱响应来源；自动优先取播放音，否则取麦克风。',{
    auto:'自动',playback:'系统播放',microphone:'麦克风'}],
  //linux:end
  dfplayer:'DFPlayer|已连接 DFPlayer 模块时开启。',
  statsInterval:'上报间隔|MQTT 状态发送频率。',
  artnet:'Art-Net|在 UDP 6454 接收 DMX 数据。',
  mirrorShare:'共享画面|',
  mirrorShareApps:'共享应用|逗号分隔名称，* 为全部。',
  mirrorShareNotifications:'共享通知|',
  mirrorFrom:'镜像源时钟|源时钟 IP 或主机名。',
  mirrorFromApps:'镜像应用|逗号分隔名称，* 为全部。',
  mirrorFromNotifications:'镜像通知|',
  debugMode:'调试模式|在日志输出更多细节。',
  scriptingEnabled:'运行脚本|关闭可停用脚本释放内存（保留文件），需重启。',
  scriptHost:'|',
  scriptHostKey:'|',
};

const ZH_DAYS=['周日','周一','周二','周三','周四','周五','周六'];

const ZH_TRANS={
  Random:'随机',Slide:'滑动',Dim:'渐暗',Zoom:'缩放',Rotate:'旋转',Pixelate:'像素化',
  Curtain:'幕布',Ripple:'波纹',Blink:'闪烁',Reload:'重载',Fade:'淡入淡出',
  Cover:'覆盖',Uncover:'揭开',Split:'分割',Blinds:'百叶窗',Blocks:'方块',
  Flash:'闪光',Diamond:'菱形',Wave:'波浪',Rain:'落雨',Melt:'融化',Interlace:'交错',
};

const ZH_LIT={
  [BRI_H]:ZH_BRI_H,
  'Passwords do not match.':'两次输入的密码不一致。',
  //linux:begin
  'Gamepad':'游戏手柄',
  'Broker certificate':'服务器证书',
  'Not trusted. Compare the SHA-256 with your broker.':'尚未信任，请与服务器核对 SHA-256 指纹。',
  'Broker CA':'服务器 CA 证书',
  'Replaces public CAs and trusted certificates.':'替换公共 CA 与已信任证书。',
  //linux:end
};

const EN_STR={...STR};
const snapField=d=>({l:d.l,h:d.h,opt:Array.isArray(d.opt)?d.opt.map(o=>[...o]):null});
const EN_FIELDS=Object.fromEntries(Object.entries(FIELDS).map(([k,d])=>[k,snapField(d)]));
const EN_APPF=Object.fromEntries(Object.entries(APPF).map(([k,a])=>[k,[a[0],a[1],a[2]?a[2].map(o=>[...o]):undefined]]));
let EN_SYSF=null,EN_DAYS=null;
const unpack=z=>typeof z==='string'?z.split('|'):z;

function detectLang(){
  try{const s=localStorage.awtrixLang;if(s==='zh'||s==='en')return s;}catch(e){}
  return /\bjsdom\b/i.test(navigator.userAgent||'')?'en':'zh';
}
let curLang=detectLang();

function applyFieldDict(target,enSnap,zhDict,isZh){
  for(const[k,en]of Object.entries(enSnap)){
    const d=target[k],zh=isZh&&unpack(zhDict[k]);
    d.l=zh&&zh[0]!==undefined?zh[0]:en.l;
    d.h=zh&&zh[1]!==undefined?zh[1]:en.h;
    if(en.opt)d.opt=en.opt.map(([v,elbl])=>[v,zh&&zh[2]&&zh[2][v]!==undefined?zh[2][v]:elbl]);
  }
}

const langBtn=el('button',{class:'icon',id:'langbtn',type:'button',
  style:'font-size:12.5px;font-weight:650;min-width:36px;padding:7px 9px'});
const themeNode=$('#themebtn');
if(themeNode)themeNode.before(langBtn);

function applyLang(lang){
  curLang=lang==='zh'?'zh':'en';
  const isZh=curLang==='zh';
  document.documentElement.lang=isZh?'zh-CN':'en';
  for(const k of Object.keys(STR))delete STR[k];
  Object.assign(STR,EN_STR,isZh?ZH_STR:null);
  applyFieldDict(FIELDS,EN_FIELDS,ZH_FIELDS,isZh);
  if(EN_SYSF){
    applyFieldDict(SYSF,EN_SYSF,ZH_SYSF,isZh);
    if(S.gpio)applyGpioCaps(S.gpio);
  }
  for(const[k,en]of Object.entries(EN_APPF)){
    const a=APPF[k],zh=isZh&&unpack(ZH_APPF[k]);
    a[0]=zh&&zh[0]!==undefined?zh[0]:en[0];
    a[1]=zh&&zh[1]!==undefined?zh[1]:en[1];
    if(en[2])a[2]=en[2].map(([v,elbl])=>[v,zh&&zh[2]&&zh[2][v]!==undefined?zh[2][v]:elbl]);
  }
  if(EN_DAYS)WEEKDAYS.forEach((w,i)=>{w[1]=isZh?ZH_DAYS[i]:EN_DAYS[i];});
  const titles=isZh
    ?{kofibtn:'赞助原作者',hubbtn:'AWTRIX Hub',docsbtn:'官方文档',themebtn:'切换主题'}
    :{kofibtn:'Support me',hubbtn:'AWTRIX Hub',docsbtn:'Documentation',themebtn:'Theme'};
  for(const[id,txt]of Object.entries(titles)){
    const b=document.getElementById(id);
    if(b){b.title=txt;b.setAttribute('aria-label',txt);}
  }
  const tip=isZh?'Switch to English':'切换为简体中文';
  langBtn.textContent=isZh?'EN':'中';
  langBtn.title=tip;
  langBtn.setAttribute('aria-label',tip);
}

applyLang(curLang);

// Placed right after settings/fields.js so ZH_* keys share the 32 KB gzip window
// with STR/FIELDS/APPF/SYSF; wire remaining tables & widgets once the script body finishes.
queueMicrotask(()=>{
  EN_SYSF=Object.fromEntries(Object.entries(SYSF).map(([k,d])=>[k,snapField(d)]));
  EN_DAYS=WEEKDAYS.map(w=>w[1]);

  const _applyGpioCaps=applyGpioCaps;
  applyGpioCaps=c=>{
    _applyGpioCaps(c);
    if(curLang!=='zh')return;
    for(const k of PINKEYS){
      if(Array.isArray(SYSF[k]?.opt)){
        SYSF[k].opt=SYSF[k].opt.map(([v,l])=>[v,String(l)
          .replace(/^Not connected$/,'未连接')
          .replace(/ \(default\)$/,'（默认）')]);
      }
    }
  };

  const _actionRow=actionRow;
  actionRow=(label,help,ctls,key)=>_actionRow(
    curLang==='zh'&&typeof label==='string'?(ZH_LIT[label]||label):label,
    curLang==='zh'&&typeof help==='string'?(ZH_LIT[help]||help):help,
    ctls,key);

  const _sectionShell=sectionShell;
  sectionShell=view=>{
    const sh=_sectionShell(view),_sec=sh.section;
    sh.section=(id,title,help,nodes,pad)=>_sec(id,
      curLang==='zh'&&typeof title==='string'?(ZH_LIT[title]||title):title,
      curLang==='zh'&&typeof help==='string'?(ZH_LIT[help]||help):help,
      nodes,pad);
    return sh;
  };

  const _toast=toast;
  toast=(msg,ok=true,actions)=>_toast(
    curLang==='zh'&&typeof msg==='string'?(ZH_LIT[msg]||msg):msg,ok,actions);

  const _paintPanelSize=paintPanelSize;
  paintPanelSize=(fields,out)=>{
    _paintPanelSize(fields,out);
    if(curLang==='zh'&&out.lastElementChild){
      const s=out.lastElementChild.textContent||'';
      if(s.startsWith('Active: '))out.lastElementChild.textContent='当前生效：'+s.slice(8);
    }
  };

  const _secretWidget=WIDGETS.secret;
  WIDGETS.secret=(ctl,def,value,onInput)=>{
    const r=_secretWidget(ctl,def,value,onInput);
    if(curLang==='zh'){
      r.input.placeholder='（保持不变）';
      const eye=ctl.querySelector('.wificaret');
      if(eye)eye.setAttribute('aria-label','显示密码');
      const ins=ctl.querySelectorAll('input');
      if(ins[1]){ins[1].placeholder='再次输入密码';ins[1].setAttribute('aria-label','再次输入密码');}
    }
    return r;
  };

  const _selectWidget=WIDGETS.select;
  WIDGETS.select=(ctl,def,value,onInput)=>{
    const r=_selectWidget(ctl,def,value,onInput);
    if(curLang==='zh'&&def.opt==='transitions'){
      for(const o of r.input.options)if(ZH_TRANS[o.value])o.textContent=ZH_TRANS[o.value];
    }
    return r;
  };

  //linux:begin
  const ZH_CA={'Unusable':'不可用','Uploaded':'已上传','Public CAs':'公共 CA'};
  const _brokerTrustRows=brokerTrustRows;
  brokerTrustRows=page=>{
    _brokerTrustRows(page);
    if(curLang!=='zh')return;
    const rows=page.panel.querySelectorAll('#sec-mqtt .rows .frow');
    const cRow=rows[rows.length-1],mRow=rows[rows.length-2];
    if(mRow){const b=mRow.querySelector('button.pri');if(b&&b.textContent==='Trust')b.textContent='信任';}
    if(cRow){
      for(const b of cRow.querySelectorAll('button'))if(b.textContent==='Upload')b.textContent='上传';
      const ca=cRow.querySelector('.badge');
      if(ca){
        const tr=()=>{if(curLang==='zh'&&ZH_CA[ca.textContent])ca.textContent=ZH_CA[ca.textContent];};
        tr();
        if(typeof MutationObserver!=='undefined')new MutationObserver(tr).observe(ca,{childList:true});
      }
    }
  };
  //linux:end

  applyLang(curLang);
  langBtn.addEventListener('click',()=>{
    const next=curLang==='zh'?'en':'zh';
    try{localStorage.awtrixLang=next;}catch(e){}
    applyLang(next);
    render();
  });
});
})();
