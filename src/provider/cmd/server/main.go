package main

import (
	"log"
	"net/http"

	"github.com/quanttide/qtcloud-game-provider/internal/config"
)

func main() {
	cfg := config.Load()
	mux := buildRouter(cfg)
	log.Printf("qtcloud-game-provider starting on %s", cfg.Addr)
	if err := http.ListenAndServe(cfg.Addr, mux); err != nil {
		log.Fatalf("server error: %v", err)
	}
}

// buildRouter 组装路由。当前为服务骨架，仅健康检查；
// 项目档案与验收、发布状态的读取通道按需立项后在此挂载（Lite / Site / Studio 的数据源）。
func buildRouter(cfg *config.Config) *http.ServeMux {
	mux := http.NewServeMux()

	mux.HandleFunc("GET /healthz", func(w http.ResponseWriter, _ *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		w.Write([]byte(`{"status":"ok"}`))
	})

	return mux
}
