# Gopeed Extension Liangyou（良友圣经学院）

适用于 [Gopeed 2.0](https://gopeed.com/) 的良友圣经学院课程下载扩展。

## 安装与使用

1. 在 Gopeed 扩展页面输入 `https://github.com/sincerefly/gopeed-extension-liangyou` 安装。
2. 粘贴良友圣经学院课程列表页面链接，选择需要的音频后创建下载任务。

示例：`https://lts33.net/elearn/servlet/elearn.Awcour?coref=CO000000534`

扩展仅解析页面明确提供的 MP3 链接，不将普通课程详情页或导航链接当成音频。请遵守网站的使用和下载条款。

## Gopeed 2.0 兼容

- 保持原来的扩展标识与 User-Agent 设置。
- 课程名称作为资源名称，文件按原顺序返回，交给 Gopeed 进行目录及任务组管理。
- 自动处理相对链接、重复下载地址、重名文件与缺失的课程条目；使用请求标签标识课程。
- 不需要 WebView 或 FFmpeg，也不会为未提供大小的音频伪造估算值。

## 开发

需要 Node.js 22 或更高版本。

```bash
npm ci
npm run check
npm run dev
```

测试使用离线 HTML fixtures 和模拟 Gopeed 宿主的完整 bundle，不下载实际音频。提交源码时请同步提交 `dist/`，安装扩展不需要 Node.js。真实网站以及 Gopeed GUI 的端到端下载需在本地另行验收。

- [Gopeed 扩展开发文档](https://docs.gopeed.com/dev-extension.html)
- [Gopeed 2.0.0](https://github.com/GopeedLab/gopeed/releases/tag/v2.0.0)
