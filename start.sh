#!/bin/bash

echo "========================================"
echo "   WebGIS - Fazenda Rio Grande/PR"
echo "========================================"
echo ""
echo "Iniciando servidor web local..."
echo ""
echo "URL: http://localhost:8000"
echo "Pressione Ctrl+C para parar o servidor"
echo ""

# Verificar se Python está disponível
if command -v python3 &> /dev/null; then
    python3 -m http.server 8000
elif command -v python &> /dev/null; then
    python -m http.server 8000
else
    echo "Erro: Python não encontrado!"
    echo "Instale Python ou use outro servidor web."
    exit 1
fi 