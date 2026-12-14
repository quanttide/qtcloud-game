# qtcloud-game provider

量潮游戏云的服务端骨架：为 Lite / Site / Studio 预留统一数据通道。当前仅健康检查，项目档案与验收、发布状态的读取通道按需立项后在此挂载。

## 运行

```bash
LISTEN_ADDR=:8080 go run ./cmd/server
```

## 接口

| 方法 | 路径 | 说明 |
|:-----|:-----|:-----|
| GET | `/healthz` | 健康检查，响应 `{"status":"ok"}` |

技术栈：Go 标准库 + `net/http`，无第三方依赖；配置经环境变量注入（`LISTEN_ADDR`，默认 `:8080`）。

## 验证

```bash
go build ./... && go vet ./... && go test ./...
```
