@echo off
setlocal EnableExtensions EnableDelayedExpansion
chcp 65001 >nul
title CLB ^& Doi nhom UED - Cai dat ^& Khoi chay tu dong

:: Luon di chuyen ve thu muc goc chua file .bat nay
cd /d "%~dp0"

echo ============================================================================
echo   CLB ^& DOI NHOM UED (Next.js 15 + TypeScript + Tailwind v4)
echo   Cong cu kiem tra moi truong, tu dong cai dat ^& khoi chay tren Windows
echo ============================================================================
echo.

:: Kiem tra winget co san khong
set "HAS_WINGET=0"
where winget >nul 2>&1
if %errorlevel%==0 set "HAS_WINGET=1"

:: ----------------------------------------------------------------------------
:: 1. KIEM TRA & CAI DAT GIT
:: ----------------------------------------------------------------------------
echo [1/4] Kiem tra Git...
where git >nul 2>&1
if %errorlevel%==0 (
    for /f "delims=" %%v in ('git --version 2^>nul') do echo   [OK] Da cai dat: %%v
) else (
    echo   [CHUA CAI] Khong tim thay Git. Dang tien hanh cai dat tu dong...
    if "!HAS_WINGET!"=="1" (
        winget install --id Git.Git -e --source winget --accept-package-agreements --accept-source-agreements
        if !errorlevel! neq 0 (
            echo   [CANH BAO] Khong the tu dong cai Git qua winget.
            echo   Vui long tai tai: https://git-scm.com/download/win
        ) else (
            call :RefreshPath
            if exist "C:\Program Files\Git\cmd" set "PATH=C:\Program Files\Git\cmd;!PATH!"
            echo   [OK] Da cai dat Git thanh cong.
        )
    ) else (
        echo   [CANH BAO] May chua co winget. Vui long tai Git tai: https://git-scm.com/download/win
    )
)
echo.

:: ----------------------------------------------------------------------------
:: 2. KIEM TRA & CAI DAT NODE.JS (YEU CAU >= 18 LTS)
:: ----------------------------------------------------------------------------
echo [2/4] Kiem tra Node.js ^& npm...
set "NEED_NODE=0"
where node >nul 2>&1
if %errorlevel% neq 0 (
    set "NEED_NODE=1"
    echo   [CHUA CAI] Khong tim thay Node.js tren may.
) else (
    for /f "delims=" %%v in ('node -v 2^>nul') do set "NODE_VER=%%v"
    for /f "tokens=1 delims=." %%m in ("!NODE_VER:v=!") do set "NODE_MAJOR=%%m"
    if !NODE_MAJOR! LSS 18 (
        set "NEED_NODE=1"
        echo   [CU] Node.js hien tai la !NODE_VER! ^(can tu v18 tro len^). Dang nang cap...
    ) else (
        for /f "delims=" %%n in ('npm -v 2^>nul') do set "NPM_VER=%%n"
        echo   [OK] Da cai dat: Node.js !NODE_VER! / npm v!NPM_VER!
    )
)

if "!NEED_NODE!"=="1" (
    if "!HAS_WINGET!"=="1" (
        echo   Dang cai dat Node.js LTS qua winget ^(vui long doi 1-2 phut^)...
        winget install --id OpenJS.NodeJS.LTS -e --source winget --accept-package-agreements --accept-source-agreements
        if !errorlevel! neq 0 (
            echo   [LOI] Cai dat Node.js qua winget that bai.
            echo   Vui long tai ban LTS tai: https://nodejs.org/
            pause
            exit /b 1
        )
        call :RefreshPath
        if exist "C:\Program Files\nodejs" set "PATH=C:\Program Files\nodejs;!PATH!"
        where node >nul 2>&1
        if !errorlevel! neq 0 (
            echo   [THONG BAO] Da cai Node.js xong. Vui long dong cua so nay va mo lai setup-and-run.bat.
            pause
            exit /b 0
        )
        for /f "delims=" %%v in ('node -v 2^>nul') do echo   [OK] Da cai dat Node.js %%v thanh cong.
    ) else (
        echo   [LOI] May chua co winget de tu dong cai Node.js.
        echo   Vui long tai va cai Node.js LTS tai: https://nodejs.org/
        echo   Sau khi cai xong, chay lai file setup-and-run.bat nay.
        pause
        exit /b 1
    )
)
echo.

:: ----------------------------------------------------------------------------
:: 3. KIEM TRA & CAI DAT PACKAGES DU AN (node_modules)
:: ----------------------------------------------------------------------------
echo [3/4] Kiem tra cac package cua du an ^(node_modules^)...
if not exist "package.json" (
    echo   [LOI] Khong tim thay package.json tai "%cd%".
    echo   Hay dat file setup-and-run.bat nay trong thu muc goc cua du an.
    pause
    exit /b 1
)

set "NEED_INSTALL=0"
if not exist "node_modules" set "NEED_INSTALL=1"
if not exist "node_modules\next" set "NEED_INSTALL=1"
if not exist "node_modules\react" set "NEED_INSTALL=1"
if not exist "node_modules\zod" set "NEED_INSTALL=1"
if not exist "node_modules\tailwindcss" set "NEED_INSTALL=1"

if "!NEED_INSTALL!"=="1" (
    echo   [CHUA CAI] Dang cai dat cac thu vien du an ^(Next.js, React, Tailwind, Zod...^)...
    if exist "package-lock.json" (
        call npm ci
        if !errorlevel! neq 0 (
            echo   npm ci gap loi, thu lai bang npm install...
            call npm install
        )
    ) else (
        call npm install
    )
    if !errorlevel! neq 0 (
        echo   [LOI] Khong the cai dat packages. Kiem tra ket noi mang va thu lai.
        pause
        exit /b 1
    )
    echo   [OK] Da cai dat day du thu vien trong node_modules.
) else (
    echo   [OK] Cac thu vien du an da co san trong node_modules.
)
echo.

:: ----------------------------------------------------------------------------
:: 4. KIEM TRA DU LIEU CLB & CHON CHE DO KHOI CHAY
:: ----------------------------------------------------------------------------
echo [4/4] Kiem tra du lieu 30 cau lac bo...
call npm run verify:clubs
if %errorlevel% neq 0 (
    echo   [CANH BAO] Kiem tra du lieu CLB bao loi, vui long xem log phia tren.
)
echo.

echo ============================================================================
echo   MOI THU DA SAN SANG. Chon che do chay du an:
echo     [1] Chay Dev Server        ^(npm run dev - khuyen dung, http://localhost:3000^)
echo     [2] Build ^& Chay Production ^(npm run build ^&^& npm run start^)
echo     [3] Chi cai dat xong, khong chay server
echo ============================================================================
set "CHOICE=1"
if /i "%~1"=="--check-only" (
    set "CHOICE=3"
) else (
    set /p "CHOICE=Nhap lua chon cua ban (1/2/3, mac dinh 1): "
)

if "%CHOICE%"=="3" (
    echo.
    echo Hoan tat cai dat. Ban co the chay "npm run dev" bat cu luc nao.
    if /i not "%~1"=="--check-only" pause
    exit /b 0
)

if "%CHOICE%"=="2" (
    echo.
    echo Dang build ban Production...
    call npm run build
    if !errorlevel! neq 0 (
        echo [LOI] Build Production that bai.
        pause
        exit /b 1
    )
    echo Dang mo http://localhost:3000 tren trinh duyet...
    start "" "http://localhost:3000"
    call npm run start
    goto :EndScript
)

echo.
echo Dang khoi dong Next.js Dev Server tai http://localhost:3000 ...
echo (Nhan Ctrl + C de dung server)
start "" cmd /c "timeout /t 4 /nobreak >nul && start http://localhost:3000"
call npm run dev

:EndScript
echo.
pause
exit /b 0

:: ----------------------------------------------------------------------------
:: HAM NAP LAI BIEN MOI TRUONG PATH TU REGISTRY WINDOWS
:: ----------------------------------------------------------------------------
:RefreshPath
for /f "tokens=2*" %%A in ('reg query "HKLM\SYSTEM\CurrentControlSet\Control\Session Manager\Environment" /v Path 2^>nul') do set "SYS_PATH=%%B"
for /f "tokens=2*" %%A in ('reg query "HKCU\Environment" /v Path 2^>nul') do set "USR_PATH=%%B"
if defined SYS_PATH if defined USR_PATH (
    set "PATH=!SYS_PATH!;!USR_PATH!"
) else if defined SYS_PATH (
    set "PATH=!SYS_PATH!"
)
exit /b 0
