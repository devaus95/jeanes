#!/bin/bash
set -e

SERVER="root@47.108.150.15"
REMOTE_DIR="/root/project/jeanes"
IMAGE_NAME="jeanes-blog"
NPM_CONTAINER="1Panel-nginx-proxy-manager-SbqY"

echo "=========================================="
echo "  Jeanes Blog 一键部署"
echo "=========================================="

# ---------- 1. 构建前端 ----------
echo ""
echo "[1/4] 构建 Astro 前端..."
pnpm install --frozen-lockfile --silent
pnpm build

# ---------- 2. 打包 ----------
echo ""
echo "[2/4] 打包部署文件..."
rm -f ../docs.tar.gz
tar -czf ../docs.tar.gz ../Dockerfile ../nginx.conf ../docs/

# ---------- 3. 上传 ----------
echo ""
echo "[3/4] 上传到服务器..."
ssh -o StrictHostKeyChecking=no $SERVER "mkdir -p $REMOTE_DIR"
scp -o StrictHostKeyChecking=no ../docs.tar.gz $SERVER:$REMOTE_DIR/

# ---------- 4. 服务器部署 ----------
echo ""
echo "[4/4] 服务器构建镜像并启动容器..."
ssh -o StrictHostKeyChecking=no $SERVER << 'REMOTE_SCRIPT'
set -e
cd /root/project/jeanes

# 解压
tar -xzf docs.tar.gz

# 构建镜像
echo "  构建 Docker 镜像..."
docker build -t jeanes-blog .

# 重建容器（端口映射到宿主机，NPM 通过 172.17.0.1:40080 固定IP代理）
echo "  重建容器..."
docker stop jeanes-blog 2>/dev/null || true
docker rm jeanes-blog 2>/dev/null || true
docker run -d \
  --name jeanes-blog \
  --network 1panel-network \
  -p 40080:80 \
  --restart unless-stopped \
  jeanes-blog

# 清理
rm -f docs.tar.gz
echo "  部署完成!"
REMOTE_SCRIPT

# ---------- 验证 ----------
echo ""
echo "=========================================="
echo "  验证部署结果"
echo "=========================================="
echo ""

check_url() {
  local code
  code=$(curl -s -o /dev/null -w "%{http_code}" "$1" 2>/dev/null || echo "000")
  if [ "$code" = "200" ]; then
    echo "  [OK] $code  $1"
  else
    echo "  [FAIL] $code  $1"
  fi
}

check_url "http://47.108.150.15/jeanes/"
check_url "http://dev.foolishandi.cn/jeanes/"

echo ""
echo "部署完成!"
