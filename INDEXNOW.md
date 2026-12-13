# IndexNow

SQLite Lens 通过 [IndexNow](https://www.indexnow.org/documentation) 协议向搜索引擎主动推送 URL。

## Key 验证

- Key：`3f4542551ae648ed67f615542a2b27b3`
- Key 文件：[`https://sqlite.omnikit.run/3f4542551ae648ed67f615542a2b27b3.txt`](https://sqlite.omnikit.run/3f4542551ae648ed67f615542a2b27b3.txt)（源文件 `public/3f4542551ae648ed67f615542a2b27b3.txt`）

## 提交端点

- `https://api.indexnow.org/indexnow`
- `https://www.bing.com/indexnow`
- `https://yandex.com/indexnow`
- `https://searchadvisor.naver.com/indexnow`
- `https://search.seznam.cz/indexnow`
- `https://indexnow.yep.com/indexnow`

## 使用方式

```bash
make index-dry   # 只构造请求体并写入本文档，不发送请求
make index       # 正式提交到全部端点
```

## 最近一次运行记录

> 本节由 `scripts/submit-indexnow.mjs` 每次运行自动覆写。

- 时间：2026-12-13T15:32:04.351Z
- 模式：正式提交
- URL 数量：3

### 各端点响应

| 端点 | 状态 |
| --- | --- |
| `https://api.indexnow.org/indexnow` | 202  |
| `https://www.bing.com/indexnow` | 200  |
| `https://yandex.com/indexnow` | 202 Accepted |
| `https://searchadvisor.naver.com/indexnow` | 200  |
| `https://search.seznam.cz/indexnow` | 200  |
| `https://indexnow.yep.com/indexnow` | 200  |

### 请求体

```json
{
  "host": "sqlite.omnikit.run",
  "key": "3f4542551ae648ed67f615542a2b27b3",
  "keyLocation": "https://sqlite.omnikit.run/3f4542551ae648ed67f615542a2b27b3.txt",
  "urlList": [
    "https://sqlite.omnikit.run/",
    "https://sqlite.omnikit.run/privacy",
    "https://sqlite.omnikit.run/terms"
  ]
}
```
