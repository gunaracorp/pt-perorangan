#!/bin/bash

set -euo pipefail

PROJECT_DIR="${PROJECT_DIR:-/home/z/my-project}"
BUILD_DIR="${BUILD_DIR:?BUILD_DIR is required}"
SOURCE_DB_DIR="$PROJECT_DIR/db"
SOURCE_DB_PATH="$SOURCE_DB_DIR/custom.db"
TARGET_DB_DIR="$BUILD_DIR/db"
TARGET_DB_PATH="$TARGET_DB_DIR/custom.db"

# V13 — deteksi provider datasource di prisma/schema.prisma.
# Jika provider BUKAN sqlite (mis. postgresql untuk Prisma Postgres/Neon/Supabase),
# bootstrap database SQLite lokal dilewati: struktur tabel disinkronkan ke DB
# managed lewat `npm run db:push` dengan DATABASE_URL remote (sekali setelah
# membuat database), dan build tidak lagi menyiapkan file custom.db.
SCHEMA_FILE="$PROJECT_DIR/prisma/schema.prisma"
if [ -f "$SCHEMA_FILE" ]; then
    # Ambil provider di dalam blok `datasource db { ... }` (bukan blok generator).
    PROVIDER="$(awk '
        /^datasource[[:space:]]/ { in_ds = 1 }
        in_ds && /^[[:space:]]*provider[[:space:]]*=/ {
            if (match($0, /"[^"]+"/)) print substr($0, RSTART + 1, RLENGTH - 2)
            exit
        }
        in_ds && /^[[:space:]]*}/ { exit }
    ' "$SCHEMA_FILE")"
    if [ -n "$PROVIDER" ] && [ "$PROVIDER" != "sqlite" ]; then
        echo "ℹ️  Prisma datasource provider = $PROVIDER (bukan sqlite)."
        echo "    Lewati bootstrap database lokal — tabel dibuat via 'db:push' ke DATABASE_URL managed."
        exit 0
    fi
fi

mkdir -p "$TARGET_DB_DIR"

if [ -f "$SOURCE_DB_PATH" ]; then
    echo "🗄️  复制 Preview 数据库到构建产物..."
    cp -a "$SOURCE_DB_DIR/." "$TARGET_DB_DIR/"
else
    echo "ℹ️  未找到 Preview 数据库 db/custom.db，将初始化空的生产数据库"
fi

echo "🗄️  同步构建产物中的数据库结构..."
(
    cd "$PROJECT_DIR"
    DATABASE_URL="file:$TARGET_DB_PATH" bun run db:push
)

if [ ! -f "$TARGET_DB_PATH" ]; then
    echo "❌ 数据库初始化命令执行成功，但未生成 $TARGET_DB_PATH"
    exit 1
fi

echo "✅ 构建产物数据库已准备完成"
ls -lah "$TARGET_DB_DIR"
