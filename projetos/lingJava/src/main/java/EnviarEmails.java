import java.util.ArrayList;
import java.util.List;

// java -Xmx2100k EnviarEmails

public class EnviarEmails {

    static int TOTAL_CLIENTES = 300;

    record Cliente(String nome, String email) {
    }

    static void main() {

        List<Cliente> clientes = new ArrayList<>();

        for (int i = 1; i <= TOTAL_CLIENTES; i++) {
            Cliente cliente = new Cliente("cliente " + i, "cliente" + i + "@gmail.com");
            String mensagem = String.format("Olá, %s! Tem um simpático cupom pra você aqui!", cliente.nome());
            System.out.printf("Enviando e-mail para %s (%s): %s%n", cliente.nome(), cliente.email(), mensagem);

            clientes.add(cliente);
        }
    }

}

