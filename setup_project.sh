#!/usr/bin/env bash
# setup_project.sh — Configura y prepara el entorno React Native (Expo)
# Uso: bash setup_project.sh

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

echo "📂 Verificando carpeta de assets..."
mkdir -p assets

echo "📦 Instalando dependencias de Node..."
if ! command -v npm &> /dev/null; then
    echo "❌ Node.js / npm no está instalado en tu sistema. Por favor, instálalo con: sudo pacman -S nodejs npm"
    exit 1
fi

npm install

echo ""
echo "🎉 ¡Configuración completada con éxito!"
echo "--------------------------------------------------"
echo "Para probar en Arch Linux (Navegador Web):"
echo "  npm run web"
echo ""
echo "Para compilar y correr en tu dispositivo Android:"
echo "  npm run android"
echo "--------------------------------------------------"
