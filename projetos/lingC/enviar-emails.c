#include <stdio.h>
#include <stdlib.h>

#define TOTAL_CLIENTES 300

int main(void) {

    for (int i = 1; i <= TOTAL_CLIENTES; i++) {
        char *nome_cliente = malloc(32);
        char *email_cliente = malloc(64);
        char *mensagem = malloc(128);

        snprintf(nome_cliente, 32, "cliente %d", i);
        snprintf(email_cliente, 64, "cliente%d@gmail.com", i);

        snprintf(mensagem, 128,
                 "Olá, %s! Tem um simpático cupom pra você aqui! É o cupom DESCONTO_CLIENTE_%d. Válido até as 23:59 de hoje!",
                 nome_cliente, i);

        printf("Enviando e-mail para %s (%s): %s\n",
               nome_cliente, email_cliente, mensagem);

    }

    return 0;
}
