import java.util.ArrayList;
import java.util.List;

// java -Xmx2100k EnviarEmailsRefatorada

public class EnviarEmailsRefatorada {

    static int TOTAL_CLIENTES = 30000;

    record Cliente(String nome, String email) {
    }

    static void main() {

        List<Cliente> clientes = new ArrayList<>();

        for (int i = 1; i <= TOTAL_CLIENTES; i++) {
            Cliente cliente = new Cliente("cliente " + i, "cliente" + i + "@gmail.com");
            String mensagem = String.format("Olá, %s! Tem um simpático cupom pra você aqui!", cliente.nome());
            System.out.printf("Enviando e-mail para %s (%s): %s%n", cliente.nome(), cliente.email(), mensagem);

            clientes.add(cliente);

            if (clientes.size() >= 500) {
                clientes.removeAll(clientes.subList(0, 499));
            }
        }
    }
}


