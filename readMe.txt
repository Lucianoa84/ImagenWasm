# Procesamiento de Imágenes con WebAssembly (C)

Este proyecto demuestra cómo utilizar WebAssembly para procesar una imagen en escala de grises utilizando código C compilado con Emscripten.

# Estructura del Proyecto

ImagenWasm/
│
├── foto.jpg
├── grayscale.c
├── grayscale.js
├── grayscale.wasm
├── index.html
├── script.js
└── README.md

# Configuración de Emscripten

Abrir una consola y ejecutar:

cd C:\emsdk
emsdk_env.bat

Verificar la instalación:

emcc --version

# Compilación

Ubicarse en la carpeta del proyecto:

cd C:\Users\myNet\OneDrive\Desktop\Ingenieria2\ImagenWasm

Compilar el archivo C:

emcc grayscale.c ^
-s EXPORTED_FUNCTIONS="['_apply_grayscale','_malloc','_free']" ^
-s EXPORTED_RUNTIME_METHODS="['HEAPU8']" ^
-o grayscale.js

Archivos generados:

grayscale.js
grayscale.wasm

# Ejecución

Iniciar un servidor web local:

python -m http.server 8000

Abrir en el navegador:

http://localhost:8000

# Funcionamiento

1. Se carga la imagen `foto.jpg`.
2. La imagen se dibuja en un canvas HTML.
3. JavaScript obtiene los píxeles RGBA.
4. Los píxeles se copian a la memoria de WebAssembly.
5. El código C aplica el filtro de escala de grises.
6. Los píxeles modificados regresan a JavaScript.
7. El canvas se actualiza mostrando la imagen procesada.

# Flujo General

foto.jpg
    ↓
Canvas HTML
    ↓
JavaScript
    ↓
WebAssembly (C)
    ↓
Escala de grises
    ↓
Canvas actualizado