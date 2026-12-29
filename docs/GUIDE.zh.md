# 从 VS Code 工作区文件打开多根工作区

`dsh-open-code-workspace` 会在 DeepSeek Harness 侧栏的 **工作区** 标题栏添加一个
文件夹按钮。选择一个 VS Code 的 `.code-workspace` 文件，插件会把其中的所有目录
转换成一个多根工作区，并在那里打开一个空白会话。

## 环境要求

- 带 Web 界面（含桌面版）的 DeepSeek Harness，并且内置插件管理器可用。
- 系统对话框：Windows 使用 PowerShell，macOS 使用 `osascript`，Linux 使用
  `zenity` 或 `kdialog`。

## 安装

1. 打开 DeepSeek Harness 的 **插件** 页面。
2. 安装 bundle `dsh-open-code-workspace@0.2.0`。
3. 安装后**刷新一次 Web 页面**，让客户端部分加载。

本地开发时，把本目录的绝对路径交给安装器，不要写 npm 包名。

## 使用

1. 在侧栏找到 **工作区**，点击标题和放大镜之间的文件夹图标。
2. 选择一个 `.code-workspace` 文件。
3. 文件列出的目录会出现在同一个工作区里，并自动打开一个新的空白会话。

所有编辑仍然落在真实的仓库目录中：聚合目录里只有链接（Windows 上是
**junction**，macOS 和 Linux 上是**软链接**）。侧栏搜索框展开时，按钮会自动隐藏。

## 文件放在哪里

聚合目录位于 `$DSH_HOME/multiroot/<文件标题>-<目录列表哈希>/`。可以设置
`DSH_OPEN_CODE_WORKSPACE_ROOT` 更换根目录。修改文件里的目录列表后会生成新的
聚合目录。不再需要这些链接时，可以删除 `$DSH_HOME/multiroot`。

## 遇到问题

- **看不到按钮：** 刷新页面，收起侧栏搜索框，并把侧栏拉宽，让标题栏按钮显示出来。
- **`picker-unavailable`：** 确认对应平台的系统对话框工具已安装且可用。
- **`farm-failed` / `EPERM`：** 目标磁盘不支持 junction 或软链接。

实现原理与安全说明见
[技术说明](https://github.com/SLZ2025/dsh-open-code-workspace/blob/main/docs/DETAIL.md)
和 [中文 README](https://github.com/SLZ2025/dsh-open-code-workspace/blob/main/README.zh.md)。
