#!/bin/bash
# Recompile le moteur (clang avec cible wasm32 + wasm-ld)
cd "$(dirname "$0")" && clang --target=wasm32 -nostdlib -O3 -ffast-math -msimd128 -Wl,--no-entry -Wl,--export=render,--export=setn,--export=p_prims,--export=p_poly,--export=p_param,--export=p_out -Wl,-z,stack-size=65536 sdf.c -o sdf.wasm && ls -la sdf.wasm
