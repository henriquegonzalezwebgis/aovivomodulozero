@echo off
echo ========================================
echo    WebGIS - Fazenda Rio Grande/PR
echo ========================================
echo.
echo Iniciando servidor web local...
echo.
echo URL: http://localhost:8000
echo Pressione Ctrl+C para parar o servidor
echo.
python -m http.server 8000
pause 