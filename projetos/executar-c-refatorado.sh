#!/usr/bin/env bash
# Uso: ./executar.sh [arquivo.c] [limite_rss_mb]
set -euo pipefail

fonte="${1:-./lingC/enviar-emails-refatorado.c}"
limite_mb="${2:-7}"

if [[ "$fonte" != *.c || ! -f "$fonte" ]]; then
    echo "Erro: informe um arquivo .c existente."
    exit 1
fi

bin="${fonte%.c}"

echo ">> Compilando $fonte com ASan/UBSan..."
gcc -g -O0 -Wall -Wextra -fsanitize=address,undefined "$fonte" -o "$bin"

log_err="$(mktemp)"
cleanup() {
    rm -f "$log_err"
}
trap cleanup EXIT

echo ">> Executando (limite RSS ASan: ${limite_mb} MB, sem limite de tempo)..."
set +e
ASAN_OPTIONS="hard_rss_limit_mb=${limite_mb}:detect_leaks=0:log_path=${log_err}" \
    "./$bin"
status=$?
set -e

# O ASan com log_path cria arquivos no formato <prefixo>.<pid>
asan_logs=("${log_err}".*)
asan_conteudo=""
if [[ -e "${asan_logs[0]}" ]]; then
    asan_conteudo="$(cat "${asan_logs[@]}")"
    rm -f "${asan_logs[@]}"
fi

echo -e "\n"

if grep -q "AddressSanitizer: hard RSS limit exhausted" <<<"$asan_conteudo"; then
    echo -e "\nEstouro de memória (excedeu ${limite_mb} MB)."
elif grep -q "LeakSanitizer: detected memory leaks" <<<"$asan_conteudo"; then
    echo -e "\nEstouro de memória (excedeu ${limite_mb} MB)."
elif grep -q "AddressSanitizer:" <<<"$asan_conteudo"; then
    echo -e "\nEstouro de memória (excedeu ${limite_mb} MB)."
elif [[ $status -eq 0 ]]; then
    echo -e "\nExecução concluída normalmente :)"
else
    echo -e "\nEncerramento com erro (código $status)."
fi

# if [[ -n "$asan_conteudo" ]]; then
    # echo "--- Detalhes ASan ---"
    # printf '%s\n' "$asan_conteudo"
# fi

echo -e "\n"

exit "$status"