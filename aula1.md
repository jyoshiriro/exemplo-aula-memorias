gere pra alguns slides em html, css e svg com a logo da Faculdade Sebrae (assets/logo-faculdade.png) e os números bem pequenos mas em negrito no canto inferior direito no formato atual/total.

Use branco como cor padrão de fundo e letras nas cores #0042d9, rgb(52, 67, 245), #ff435b,rgb(64, 187, 255),  rgb(64, 64, 64). Para desenhos e infográficos, pode usar, além dessas, a cor #f7f183 também. Sempre com bom contraste. Fontes: Inter, "Helvetica Neue", "Segoe UI", "Droid Sans", Roboto, Helvetica, Arial, sans-serif

Toda transição deve ser disparada com clique ou seta para direita no teclado. 
Seta para esquerda sempre volta para o slide anterior.


Slide 1 - Apresentação da Aula

Logo da Faculdade SEBRAE maior
Tema da aula: Programação Orientada a Objetos
Curso (informação mais discreta): Bacharelado em Sistemas de Informação
E algum desenho em SVG com imagem simples abstrata que represente o paradigma POO e computação com estilo quadrinhos realistas
Em algum local por a logo do método booq (assets/booq.png mas convertida em SVG com a palavra "Download" como se fosse um carimbo a uns -40º carimbado no canto superior direito) 


Slide 2 - Como programar um Jogo como esse?

Aqui apenas o video assets/jogo.mp4 com controles visiveis e iniciando logo de cara e executando em loop. ele deve ocupar quase toda a tela, mas a numeração deve estar visível


Slide 3 - POO - Sigla e breve histórico

Necessário ação (clique ou seta para ir mostrando os itens)
* POO: Programação Orientada a Objetos
* OOP: Object-Oriented Programming
* 1ª linguagem: Simula 67 (1967) 
* 1ª linguagem *mainstream*: C++ (1985).


Slide 4 - O que temos nos objetos

* As **características** chamamos de **atributos**
* Os **comportamentos** (ou **habilidades**) chamamos de **métodos**


Slide 5 - Exemplos de Atributos

* (imagem de uma planta comum do jogo "plants x zombies", se possível em SVG com animação discreta)
* Atributos da planta
  (Necessário ação - clique ou seta para ir mostrando os itens)
  - Formato
  - Preço
  - Força do tiro
  - Resistência


Slide 6 - Exemplos de Métodos

* (imagem de uma zumbi comum do jogo "plants x zombies", se possível em SVG, do mesmo tamanho da planta do slide 5, com animação discreta)
* Métodos do zumbi
  (Necessário ação - clique ou seta para ir mostrando os itens)
  - Caminhar
  - Fazer barulho
  - Morder
  - Morrer


Slide 7 - Onde definimos Métodos e Atributos?

* São definidos numa **Classe**
* É como se fosse um _contrato_ ou definição para objetos


Slide 8 - Exemplo de Classe

```java
class Planta {
  String formato;
  Double preco;
  Integer forcaTiro;
  Integer resistencia;

  void atacar() {
    // código da ação de atacar
  }

  void morrer() {
    // código da ação de morrer
  }
}
```


Slide 9 - Como modelar uma classe sem código?

* **Diagrama de Classes** da **UML** 
  (_spoiler_ da disciplina Engenharia de Software, do 3º período) 

(Imagem de como seria o diagrama de classes da classe Planta do slide 8, mas considerando os atributos privados e os métodos públicos. use todas as cores da paleta ou mais se achar necessário. crie em SVG sem animação. ela só aparece mediante ação de clique ou teclado)



Slide 10 - Entenderam mesmo? 🤓

(exibir o bullet apenas após ação)
* Vamos para um _quiz_ no **Kahoot**!



Slide 11 - Exemplo de POO 

* [Exemplo](http://localhost:9999/) com barras de progresso
  (Código disponível no portal do aluno)



Slide 12 - Instâncias

(exibir cada bullet apenas após ação)
* Um objeto de uma classe pode ser chamado de **Instância**
   (exibir cada sub bullet apenas após ação)
  - cada _planta_ no jogo é uma instância da classe `Planta`
  - cada _barra de progresso_ no site é uma instância da classe `BarraProgresso`
(exibir o próximo bullet apenas após ação e só após todos os subitens acima)  
* Podem ser **instanciadas** quantas **instâncias** de uma classe forem necessárias
  (várias plantas, vários zumbis, várias barras de progresso...)



Slide 13 - Interação entre Objetos

(exibir o bullet apenas após ação)
* Os objetos se comunicam por meio de **troca de mensagens**
  (na prática é quando os objetos invocam métodos uns dos outros)  



Slide 14 - Entenderam mesmo? 🤓

* Continuando o _quiz_ no **Kahoot**



Slide 15 - Podcast com o criador da C

* Corte da entrevista 🎤 com _Dennis Ritchie_ no **Café com teu Python**

(após ação, sumir o bullet e exibir o video em assets/entrevista-completa.mp4 com auto start)



Slide 16 - Linguagens POO
* Linguagens relevantes no mercado atual que implementam POO
(começar a exibir os sub bullet apenas após ação, uma após o outro com intervalo de 0.25 segundos entre eles)
(ao lado direito de cada linguagem, exiba sua logo oficial em SVG)
  - Java
  - Python
  - C++
  - TypeScript
  - JavaScript
  - C#
  - Kotlin
  - Swift



Slide 17 - Recomendações de livros
  
  * Lista completa no portal do aluno



Slide 18 - Atividade prática de POO

  * Projeto para as próximas aulas (backlog no portal do aluno)
  - 2 sprints com sprint review ao final de cada
  - Grupos de 3 ou 4 pessoas



Slide 19 - E o quiz?
  
  * Resultado do quiz



Slide 20 - A seguir
  
  * Na próxima aula...
    - Os 4 pilares da **POO**
    - Exemplos práticos com `Java`



Slide 21 - Podcast com o criador da C

* Pergunta off-topic 🎤 para o _Dennis Ritchie_ no **Café com teu Python**

(após ação, sumir o bullet e exibir o video em assets/com2.0-linguagemC-com-legendas-v2.mp4 com auto start)  



