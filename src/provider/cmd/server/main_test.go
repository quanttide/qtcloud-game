package main

import (
	"net/http/httptest"
	"testing"

	"github.com/quanttide/qtcloud-game-provider/internal/config"
)

func TestBuildRouter_Health(t *testing.T) {
	mux := buildRouter(config.Load())

	w := httptest.NewRecorder()
	r := httptest.NewRequest("GET", "/healthz", nil)
	mux.ServeHTTP(w, r)

	if w.Code != 200 {
		t.Fatalf("status = %d", w.Code)
	}
	if w.Body.String() != `{"status":"ok"}` {
		t.Fatalf("body = %s", w.Body.String())
	}
}

func TestBuildRouter_UnknownPath(t *testing.T) {
	mux := buildRouter(config.Load())

	w := httptest.NewRecorder()
	r := httptest.NewRequest("GET", "/projects", nil)
	mux.ServeHTTP(w, r)

	if w.Code != 404 {
		t.Fatalf("status = %d, want 404", w.Code)
	}
}
