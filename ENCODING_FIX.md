# 编码问题诊断 - 2026-04-19

## 问题
Next.js 构建时中文乱码，导致页面显示 `ȫ������` 而非 `全部工具`。

## 根因
Windows 系统默认编码为 GBK，Next.js 构建时读取 UTF-8 源文件使用了错误编码。

## 验证
- 源文件 `src/app/tools/page.tsx`：UTF-8 编码，中文正常 ✅
- 构建产物 `.next/server/chunks/ssr/*.js`：中文已乱码 ❌
- HTTP 响应：继承构建产物的乱码 ❌

## 解决方案

### 方案1：重建前设置 UTF-8 编码（推荐）
```powershell
# 1. 设置 UTF-8 代码页
chcp 65001

# 2. 设置 Node.js 使用 UTF-8
$env:NODE_OPTIONS="--experimental-specifier-resolution=node"

# 3. 重新构建
cd D:\projects\qio-ai-top
rm -rf .next
npx next build

# 4. 重启服务
npx next start -p 3000
```

### 方案2：给源文件加 BOM
```powershell
# 给所有 tsx 文件添加 UTF-8 BOM
Get-ChildItem src -Recurse -Filter *.tsx | ForEach-Object {
    $content = Get-Content $_.FullName -Raw
    $utf8Bom = New-Object System.Text.UTF8Encoding $true
    [System.IO.File]::WriteAllText($_.FullName, $content, $utf8Bom)
}
```

### 方案3：修改 next.config.ts
添加 webpack 配置强制 UTF-8：
```typescript
const nextConfig = {
  webpack: (config) => {
    config.module.rules.push({
      test: /\.(tsx|ts)$/,
      use: 'raw-loader',
    });
    return config;
  },
};
```

## 建议
先尝试 **方案1**，如果不行再试 **方案2**（加 BOM 最稳妥但文件会被修改）。
