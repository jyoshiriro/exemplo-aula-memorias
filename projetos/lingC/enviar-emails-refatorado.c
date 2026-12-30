#include <stdio.h>

#define TOTAL_CLIENTES 30000

int main(void) {
    for (int i = 1; i <= TOTAL_CLIENTES; i++) {
        char nome_cliente[32];
        char email_cliente[64];
        char mensagem[128];

        snprintf(nome_cliente, sizeof(nome_cliente), "cliente %d", i);
        snprintf(email_cliente, sizeof(email_cliente), "cliente%d@gmail.com", i);

        snprintf(mensagem, sizeof(mensagem),
                 "Olá, %s! Tem um simpático cupom pra você aqui! É o cupom DESCONTO_CLIENTE_%d. Válido até as 23:59 de hoje!",
                 nome_cliente, i);

        printf("Enviando e-mail para %s (%s): %s\n",
               nome_cliente, email_cliente, mensagem);
    }

    return 0;
}
