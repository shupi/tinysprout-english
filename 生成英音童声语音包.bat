@echo off
chcp 65001 >nul
echo ============================================
echo  小芽英语 · 英音童声 MP3 一键生成工具
echo  语音: en-GB-MaisieNeural (英国小女孩童声)
echo ============================================
echo.
where python >nul 2>nul
if errorlevel 1 (
    echo [错误] 未检测到 Python，请先安装 Python 3.8+ 并勾选 "Add Python to PATH"。
    pause
    exit /b 1
)
echo [1/2] 正在检查 / 安装 edge-tts ...
python -m pip install -q --upgrade edge-tts
if errorlevel 1 (
    echo [警告] 安装 edge-tts 失败，请检查网络连接。
    pause
    exit /b 1
)
echo [2/2] 正在批量生成 MP3 到 audio\ 目录 ...
python "%~dp0generate_audio.py"
echo.
pause
