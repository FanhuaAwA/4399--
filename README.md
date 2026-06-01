# 4399游戏反调试绕过脚本

## 项目介绍

这是一个Tampermonkey用户脚本，专门用于绕过4399游戏网站的反调试机制和登录弹窗限制。通过该脚本，用户可以：

- 正常使用F12和Ctrl+Shift+I打开浏览器开发者工具
- 绕过无限debugger检测循环
- 移除"先登录再游戏"的弹窗和黑灰色遮罩
- 直接进入游戏，无需登录
- 保留右键菜单功能

该脚本适用于所有4399旗下网站，包括：
- www.4399.com
- h.4399.com
- zuopin.4399.com
- h.api.4399.com
- zxwyouxi.com

## 功能特性

### 核心功能
- ✅ **绕过无限debugger检测**：拦截所有debugger语句和相关的定时器
- ✅ **移除登录弹窗**：自动移除防沉迷系统的登录弹窗
- ✅ **移除遮罩层**：移除黑灰色背景遮罩
- ✅ **允许开发者工具**：解除F12和Ctrl+Shift+I的按键限制
- ✅ **保留右键菜单**：解除右键菜单的禁用限制
- ✅ **自动清理**：定期检查并移除动态加载的弹窗

### 技术实现
- 重写`setInterval`和`setTimeout`，过滤debugger相关回调
- 覆盖防沉迷系统的全局函数（如`consoleOpenCallback`、`check`等）
- 拦截事件监听器，阻止禁用F12和右键菜单
- 使用`Object.defineProperty`防止关键函数被覆盖
- 定期清理DOM中的弹窗元素

## 安装步骤

### 前提条件
1. 安装Tampermonkey浏览器扩展
   - [Chrome版](https://chrome.google.com/webstore/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo)
   - [Firefox版](https://addons.mozilla.org/firefox/addon/tampermonkey/)
   - [Edge版](https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd)

### 安装脚本

#### 方法一：直接安装（推荐）
1. 下载本仓库中的`4399_anti_debug.user.js`文件
2. 打开Tampermonkey管理面板
3. 点击"实用工具"标签页
4. 在"从文件导入"部分，点击"选择文件"按钮
5. 选择下载的`4399_anti_debug.user.js`文件
6. 点击"打开"按钮完成导入

#### 方法二：手动安装
1. 点击浏览器工具栏中的Tampermonkey图标
2. 选择"添加新脚本"
3. 删除编辑器中的所有默认内容
4. 复制`4399_anti_debug.user.js`文件中的全部代码
5. 粘贴到编辑器中
6. 按`Ctrl + S`保存脚本

## 使用方法

1. **访问游戏页面**：打开任意4399游戏页面，例如：
   ```
   https://www.4399.com/flash/205551_4.htm
   ```

2. **验证脚本工作**：
   - 页面应直接显示游戏，没有登录弹窗
   - 没有黑灰色遮罩层
   - 按F12可以正常打开开发者工具
   - 右键点击可以显示右键菜单
   - 不会弹出"关闭调试器"的警告对话框
   - 不会进入无限debugger循环

3. **检查脚本状态**：
   - Tampermonkey图标上应显示数字（表示脚本正在运行）
   - 打开浏览器控制台（F12 → Console），应看到"4399 Anti-Debug Bypass脚本已加载"的日志

## 注意事项

1. **脚本兼容性**：本脚本基于当前4399网站的反调试机制编写，如果网站更新反调试代码，脚本可能需要相应更新。

2. **安全提示**：本脚本仅用于学习和研究目的，请勿用于非法用途。使用脚本可能违反网站的使用条款。

3. **性能影响**：脚本会定期检查并移除弹窗，可能会对页面性能有轻微影响，但通常可以忽略不计。

4. **更新脚本**：如果脚本失效，可以尝试：
   - 检查Tampermonkey控制台是否有错误信息
   - 更新脚本中的匹配规则（@match）
   - 调整拦截逻辑以适应新的反调试机制

5. **浏览器支持**：脚本在Chrome、Firefox、Edge等主流浏览器上测试通过。

## 文件说明

```
4399-/
├── README.md                    # 本说明文件
└── 4399_anti_debug.user.js      # Tampermonkey脚本文件
```

## 版本历史

- **v1.0** (2024-06-01): 初始版本，实现基本的反调试绕过
- **v1.1** (2024-06-01): 增强事件监听器拦截
- **v1.2** (2024-06-01): 添加onkeydown属性拦截
- **v1.3** (2024-06-01): 移除登录弹窗和遮罩层

## 许可证

本项目采用MIT许可证。详情请参阅[LICENSE](LICENSE)文件。

## 反馈与支持

如果遇到问题或有改进建议，欢迎在GitHub上提交Issue或Pull Request。

---

<span style="color: #ff6b6b; font-weight: bold; font-size: 16px;">这是成年后拥有AI的我 送给小时候的礼物</span>