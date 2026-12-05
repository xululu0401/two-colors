# 两种颜色

本地打开 `index.html` 即可使用。应用计算不透明 sRGB HEX（`#RGB`/`#RRGGBB`）的 WCAG 2.2 对比度，并提供 AA/AAA 检查、可编辑预览、JSON 导入、localStorage 恢复与 CSV/Markdown/JSON/PNG 导出。

## 构建

```bash
node build.cjs
```

## 测试

```bash
node --test tests/core.test.cjs
```

PNG 导出为 1080×1350，超长文本会截断并标记。工具不检测整站、透明渐变图片，也不声称最小色差。
