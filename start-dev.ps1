$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location -LiteralPath $projectRoot

if (Get-Command pnpm -ErrorAction SilentlyContinue) {
    pnpm install
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
    pnpm run dev
    exit $LASTEXITCODE
}

if (Get-Command corepack -ErrorAction SilentlyContinue) {
    corepack pnpm install
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
    corepack pnpm run dev
    exit $LASTEXITCODE
}

if (Get-Command npm -ErrorAction SilentlyContinue) {
    Write-Host "未检测到 pnpm，改用 npm 启动。" -ForegroundColor Yellow
    npm install
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
    npm run dev
    exit $LASTEXITCODE
}

Write-Host "未检测到 Node.js。请先安装 Node.js 20 或更高版本：https://nodejs.org/" -ForegroundColor Red
exit 1
