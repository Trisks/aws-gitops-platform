# Stage 1: Build static Go binary
FROM golang:1.24-alpine AS builder
WORKDIR /src

COPY go.mod ./
RUN go mod download

COPY . .
RUN go mod tidy && CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -trimpath -ldflags="-s -w" -o /out/server .

# Stage 2: Minimal non-root distroless runtime (~10MB, no shell, exec-form ENTRYPOINT for clean SIGTERM)
FROM gcr.io/distroless/static-debian12:nonroot
USER nonroot:nonroot
COPY --from=builder /out/server /server

EXPOSE 8080
ENTRYPOINT ["/server"]
