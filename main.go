package main

import (
	"net/http"
	"net/http/httputil"
	"net/url"
)

func proxy(target string) http.Handler {
	url, _ := url.Parse(target)
	return httputil.NewSingleHostReverseProxy(url)
}

func main() {
	http.Handle("/service1/", proxy("http://localhost:8081"))
	http.Handle("/service2/", proxy("http://localhost:8082"))

	http.ListenAndServe(":8080", nil)
}
