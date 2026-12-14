# CHANGELOG

所有显著变更都将记录在此文件中。

格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.0.0/)。

---

## [0.1.0-alpha.1] - 2026-12-14

### 新增

- 首个 `provider/v0.1.0-alpha.1`：基础设施（FC 容器 + HTTP 触发器）与部署流水线落地，健康检查 `GET /healthz`。

### 新增

- 初始化 `src/provider`：Go 标准库服务骨架（`/health` 健康检查、`LISTEN_ADDR` 环境变量配置、Dockerfile 多阶段构建）
