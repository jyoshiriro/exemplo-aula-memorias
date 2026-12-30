gere pra alguns slides em html, css e svg com a logo da Faculdade Sebrae (assets/logo-faculdade.png) e os números bem pequenos mas em negrito no canto inferior direito no formato atual/total.

Use branco como cor padrão de fundo e letras nas cores #0042d9, rgb(52, 67, 245), #ff435b,rgb(64, 187, 255),  rgb(64, 64, 64). Para desenhos e infográficos, pode usar, além dessas, a cor #f7f183 também. Sempre com bom contraste. Fontes: Inter, "Helvetica Neue", "Segoe UI", "Droid Sans", Roboto, Helvetica, Arial, sans-serif

Toda transição deve ser disparada com clique ou seta para direita no teclado. 
Seta para esquerda sempre volta para o slide anterior. Quando eu mencionar algo como "é ncessário uma ação", é isso de clique ou setas do teclado.

já existe um arquivo que você pode usar de modelo, o index-old.html. é uim conjunto de slides para a mesma instituição, então pode usar o mesmo padrão visual.

Sempre que possível, reaproveite os arquivos styles.css e deck.js.

Imagens, fontes e videos estão no diteorio assets.

Só coloque infográficos e ilustrações onde for pedido explicitamente!


Slide 1 - Apresentação da Aula

Logo da Faculdade SEBRAE maior
Tema da aula: Introdução aos tipos de memórias
Curso (informação mais discreta): Bacharelado em Sistemas de Informação
E algum desenho em SVG com imagem simples abstrata que represente as memórias principais e secundárias do computador com estilo quadrinhos realistas



Slide 2 - Quanta memória?

* Quanta memória 🧠 o seu computador tem? 



Slide 3 - Componentes x memória

(ação necessária para exibir cada bullet a seguir)
* Seu computador tem um disco (SSD/HD)? (aqui um pequeno svg que representa um SSD)
* Seu computador tem um processador? (aqui um pequeno svg que representa um processador)
* Seu computador tem uma placa de vídeo dedicada? (aqui um pequeno svg que representa uma placa de video/gpu, como do slide 6)


Slide 4 - Erro comum

(exibir logo de cara)
* um SVG no estilo das anteriores com uma tela parecida com a do windows 11 onde vemos as configurações do hardware do computador (usar a config-windows.png como base). nela deve contar 32GB de memória e o device name deve ser Zé Buduia
(após ação, a parte onde consta a memória deve ser destacada com um zoom de sombra e o resto fica mais escuro e após 1 segundo, aparece um balão como de fala de HQ onde é dito: "Aí sim, mano! Meu computador tem 32GB de memória!")

(ação necessária para exibir cada bullet a seguir)
* A memória RAM, na verdade, NÃO é a única memória do computador 
* E nem a mais importante! 🤯



Slide 5 - Categorias de memórias

(ação necessária para exibir cada bullet a seguir)
* Memórias **primárias**
  - CPU a acessa diretamente
  - Para trabalho e acesso rápido
  - Voláteis (exceção da _ROM_)
* Memórias **secundárias**
  - CPU a acessa por meio de controladores de E/S
  - Para armazenamento
  - Não Voláteis


Slide 6 - Memórias Primárias

(ação necessária para exibir cada bullet a seguir)
* Registradores (do lado exibir um SVG pequeno que represente um processador, como o do slide "Custo x Velocidade")
  - Embutida na CPU para operações imediatas
* Cache (L1, L2, L3) (do lado exibir um SVG pequeno que represente cache, como o do slide "Custo x Velocidade")
  - Usada para evitar que o processador espere pela RAM
* RAM (do lado exibir um SVG pequeno que represente RAM, como o do slide "Custo x Velocidade")
  - Onde os programas em execução ficam
* ROM (ou *Flash de firmware*)  (do lado exibir um SVG pequeno que represente ROM/firmware)
  - Guarda rotinas básicas de inicialização (BIOS) e não é volátil  
(após ação, sumir os bullets anteriores e mostrar apenas o próximo)
* VRAM (GDDR) - *menção honrosa* (do lado exibir um SVG pequeno que represente uma GPU de video)
  - Memória de **placas de vídeo dedicadas** para texturas, buffers e renderização gráfica



Slide 7 - Memórias Secundárias

(ação necessária para exibir cada bullet a seguir)
* SSD/HD (do lado exibir um SVG pequeno que represente um SSD, como o do slide "Custo x Velocidade")
  - São os chamados "discos", onde os arquivos usados pelo SO ficam
* Mídias removíveis e externas (do lado exibir um SVG pequeno que represente flash drive / pendrive)
  - Pendrives, cartões SD/microSD e discos externos



Slide 8 - Estão entendendo? 🤓

(exibir o bullet apenas após ação)
* Vamos para um _quiz_ no **Kahoot**!



Slide 9 - Custo x Velocidade

Infográfico SVG com animações discretas com base na memorias-exemplo.jpeg para agrupar os tipos de memórias em hierarquias. Ele pode aparecer imediatamente



Slide 10 - Cuidado na programação

(mostrar imediatamente)
* Com qual(is) memória(s) temos que nos preocupar mais nos nossos códigos?



Slide 11 - Cuidado na programação (disco)
* Se o programa persiste muitos dados não voláteis
  - Criação de arquivos, de logs e inserção de dados em bancos de dados
  - Memória: **SSD/HD**
(ação necessária prosseguir)  
(Logo abaixo do bullet, um infográfico que ilusta um programa escrevendo muito dados em disco e deixando ele lotado até exibir uma mensagem de alerta com o texto "No space left on device")  



Slide 12 - Cuidado na programação (RAM)

* Se o programa não gerencia bem a criação de variáveis
  - Memória: **RAM**
(ação necessária prosseguir)
(Logo abaixo, um infográfico que ilusta um programa escrevendo muito dados na RAM e deixando ela lotada até exibir uma mensagem de alerta com o texto "Out of memory error")  



Slide 13 - Estão entendendo? 🤓

* Continuando o _quiz_ no **Kahoot**



Slide 14 - Podcast com John von Neumann

* Corte da entrevista 🎤 com _von Neumann_ no **Café com teu Python**

(após ação, sumir o bullet e exibir o video em assets/entrevista-completa-com-legendas.mp4 com auto start)



Slide 15 - Demonstração de uso de memória

* Demonstrações de uso exagerado de memória em **C** e em **Java**
* Códigos completos no portal



Slide 16 - Atividade prática

  * Projeto para as próximas aulas (detalhes e backlog no portal)
    - Mini banco chave-valor híbrido: índice na memória, dados no disco
    - 2 sprints com sprint review ao final de cada
    - Grupos de 3 ou 4 pessoas



Slide 17 - E o quiz?
  
  * Resultado do quiz



Slide 18 - A seguir
  
  * Na próxima aula...
    - Detalhes de funcionamento de cada tipo de memória



Slide 19 - Podcast com John von Neumann

* Pergunta off-topic 🎤 para o _von Neumann_ no **Café com teu Python**

(após ação, sumir o bullet e exibir o video em assets/entrevista-piadinha-com-legendas.mp4 com auto start)