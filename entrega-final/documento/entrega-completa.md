# Documentação final da v0.2 da AV2

**MOVE RECIFE** · Destrave o caminho, mova a cidade.

_Fundamentos de Programação • ADM Tech_

Documentação final do MOVE RECIFE para a apresentação de 01/12. Este documento parte da primeira entrega (definições da v0.1) e da segunda (o que entrou e o que ficou fora da v0.1, proposta da v0.2 e testes). Aqui registramos o que mudou na v0.2, por que mudou e como cada mudança foi verificada.

_Os patinetes da Jet e da Whoosh e as bicicletas do Bike Itaú continuam com dados de exemplo, porque as operadoras não têm API pública. Paradas, metrô e táxi seguem as fontes oficiais, com coordenadas aproximadas._

### Identificação do grupo

| Campo | Preenchimento |
|---|---|
| Projeto e equipe | MOVE RECIFE, Equipe Ciclo Rede Recife (grupo 3) |
| Lente ou caso de referência | Lente 3: micromobilidade no Recife integrada ao transporte público, sem bloquear as calçadas |
| Turma e docente | ADM Tech, José Adeilmo Nunes Barbosa Junior |
| Versão e data | v0.2, 30/11/2026 |
| Repositório | https://github.com/madupedrosa06/CICLO-REDE-RECIFE |
| Aplicação publicada | https://madupedrosa06.github.io/CICLO-REDE-RECIFE/ |
| Links diretos dos testes | seção 9 deste documento |

## 1 Visão geral e o que mudou

**Usuário.** Quem usa ônibus ou metrô e faz a última milha a pé ou de patinete, e o turista no Recife Antigo.

**Problema.** Patinetes largados nas calçadas do Recife Antigo e de Boa Viagem, e falta de informação sobre o caminho mais seguro no último trecho até a parada ou o destino.

**Objetivo.** A partir de uma estação MOVE RECIFE, mostrar no celular os patinetes, as paradas próximas e o melhor caminho seguro, abrir o app da Jet ou da Whoosh e, na v0.2, dizer onde devolver o patinete perto do destino.

**Resumo da v0.2.** A v0.1 mostrava como sair da estação, mas não dizia onde deixar o patinete na chegada. Sem isso, o patinete volta para a calçada, que é o problema do projeto. A v0.2 mostra a estação MOVE RECIFE mais próxima do destino (até 800 m), com a distância e o tempo a pé, e trata a exceção de quando não há estação perto. Também corrigimos no app o erro que apareceu no T05 (o tempo a pé não batia com a conta feita à mão) e acrescentamos um roteiro de testes dentro do próprio app.

## 2 Requisitos atualizados

### Requisitos funcionais

_Em negrito, o que é novo ou mudou na v0.2. Os demais seguem iguais à v0.1._

| ID | Comportamento esperado | Entrada e saída | Regras | Situação na v0.2 |
|---|---|---|---|---|
| RF01 | Mostrar a tela inicial com a escolha da área ou o uso da localização. | **Entrada** Toque em Recife Antigo, Boa Viagem ou Usar minha localização<br>**Saída** Mapa da área escolhida | RN01 | Sem mudança |
| RF02 | Exibir o mapa da área com estações, paradas, patinetes e Bike Itaú, com filtros. | **Entrada** Área e filtros<br>**Saída** Pontos da área com ícone e cor | RN01 a RN03 | Sem mudança |
| RF03 | Abrir a página da estação pelo QR code. | **Entrada** /estacao/:id<br>**Saída** Nome, vagas, patinetes e paradas próximas, ou aviso | RN04, RN05, RN12 | Sem mudança |
| RF04 | Abrir o app da Jet ou da Whoosh a partir da estação. | **Entrada** Toque no botão<br>**Saída** App da operadora ou loja | RN06 | Sem mudança |
| RF05 | Calcular o melhor caminho seguro até uma parada ou endereço. | **Entrada** Origem e destino<br>**Saída** Mais curto e Mais seguro, com distância e tempo, **e uma linha dizendo quanto o Mais seguro é mais longo** | RN07 a RN09 | **Mudou** |
| RF06 | Mostrar os avisos de segurança do caminho. | **Entrada** Rota<br>**Saída** Lista de avisos | RN07 | Sem mudança |
| RF07 | Mostrar um caminho mesmo sem internet. | **Entrada** Falha na API de rotas<br>**Saída** Rota de reserva ou linha reta, com aviso | RN10 | Sem mudança |
| RF08 | Registrar corridas iniciadas e leituras de QR e mostrar no painel. | **Entrada** Toques e leituras<br>**Saída** Corridas, leituras e comissão estimada | RN06, RN11, RN12 | Sem mudança |
| **RF09** | **Mostrar a estação MOVE RECIFE mais próxima do destino, para devolver o patinete.** | **Entrada** Destino escolhido<br>**Saída** Nome da estação e referência, ou o aviso de que não há estação perto | RN13, RN14 | **Novo** |
| **RF10** | **Mostrar a distância e o tempo a pé da estação indicada até o destino.** | **Entrada** Estação indicada e destino<br>**Saída** Distância e minutos a pé | RN09, RN15 | **Novo** |

### Requisitos não funcionais

| ID | Condição exigida | Como conferir | Situação na v0.2 |
|---|---|---|---|
| RNF01 | Textos em português do Brasil. | Percorrer o fluxo. | Sem mudança |
| RNF02 | Funciona no navegador do celular, sem instalar nada, com botões de pelo menos 44 px. | Abrir o link num celular. | Sem mudança (corrigido o botão Buscar, que saía da tela em celular estreito) |
| RNF03 | Visual recifense: casarios, azulejo e estações em forma de sobrado. | Abrir a tela inicial e o mapa. | Sem mudança |
| RNF04 | Distância abaixo de 1 km em metros (de 10 em 10 m) e acima em km com uma casa decimal. Tempos em minutos. | Conferir 490 m, 1,2 km, 7 min. | Sem mudança |
| RNF05 | Informação simulada com o selo "dados de exemplo". | Abrir uma estação. | Sem mudança |
| RNF06 | Fluxo principal de graça, sem login e sem chave paga. | Abrir o link publicado. | Sem mudança |
| **RNF07** | **Qualquer pessoa da equipe consegue executar qualquer caso de teste sozinha, sem ajuda.** | **Abrir o link direto do caso (seção 9) e comparar com o resultado esperado.** | **Novo** |

## 3 Regras de negócio atualizadas

| ID | Regra | Origem | Situação na v0.2 |
|---|---|---|---|
| RN01 a RN07 | Iguais à v0.1 (área, fontes, selo de exemplo, paradas próximas, estação não encontrada, link da operadora e nota de segurança). Na RN07, o raio para a rota usar um trecho passou de 45 m para 60 m (seção 6, mudança 8). | Primeira entrega | Sem mudança |
| RN08 | O Mais curto é a rota de menor distância. O Mais seguro, entre as rotas com até 60% a mais que a curta (inclusive), é a que passa **menos metros por trechos perigosos**; empatando, a que passa **mais metros por trechos seguros**; empatando de novo, a de menor nota (RN07). | Decisão da equipe | **Mudou:** antes era só a menor nota |
| RN09 | Tempo = **distância mostrada na tela** dividida pela velocidade (12 km/h de patinete, 4,5 km/h a pé), arredondado em minutos, mínimo de 1 min. | Cálculo da rota | **Mudou:** antes usava os metros exatos |
| RN10 a RN12 | Iguais à v0.1 (rota de reserva, comissão de 10% sobre R$ 9,10, leitura de QR). | Primeira entrega | Sem mudança |
| **RN13** | A estação indicada para devolver é a de menor distância em linha reta até o destino, entre todas as estações cadastradas. | Decisão da equipe | **Nova** |
| **RN14** | Só indica a estação se ela estiver a até 800 m do destino, inclusive. Acima disso, mostra "Nenhuma estação MOVE RECIFE perto do destino" e não indica nenhuma. A rota normal continua na tela. | Decisão da equipe | **Nova (caso de exceção)** |
| **RN15** | O tempo a pé da estação até o destino segue a RN09. | Decisão da equipe | **Nova** |

**Por que 800 m.** É cerca de 11 min a pé (800 m a 4,5 km/h dá 10,7 min). Acima disso, a estação deixa de ajudar quem só quer chegar ao destino, e a pessoa tende a largar o patinete na calçada mesmo.

## 4 Critérios de aceitação atualizados

| ID | Dado | Quando | Então | RF e RN | Situação |
|---|---|---|---|---|---|
| CA01 | A tela inicial. | A pessoa toca em Recife Antigo. | Abre o mapa com as 5 estações da área. | RF01, RF02, RN01 | Sem mudança |
| CA02 | O mapa de Boa Viagem com todos os filtros. | Desmarca Patinetes. | Patinetes somem; estações e paradas continuam. | RF02, RN03 | Sem mudança |
| CA03 | A placa da Estação Joana Bezerra. | Lê o QR code. | Nome, 16 vagas, patinetes e até 6 paradas com distância; 1 leitura a mais. | RF03, RN04, RN12 | Sem mudança |
| CA04 | A Marco Zero num Android sem o app da Jet. | Toca em Abrir na Jet. | Abre o Google Play e registra 1 corrida Jet. | RF04, RF08, RN06 | Sem mudança (sem teste, a equipe não tem Android) |
| CA05 | A Joana Bezerra com internet. | Escolhe a Parada Rua Imperial. | Rota, Mais curto e Mais seguro com distância, tempo e avisos. | RF05, RF06, RN07 a RN09 | Sem mudança |
| CA06 | Curta de 1,0 km e outra de 1,6 km com nota melhor. | O app escolhe o Mais seguro. | A de 1,6 km aparece, porque está no limite de 60%. | RF05, RN08 | Sem mudança |
| CA07 | Uma rota mostrada como 1,2 km. | O app calcula os tempos. | 6 min de patinete e 16 min a pé, **iguais à conta feita com a distância da tela**. | RF05, RN09 | **Mudou** (ver seção 6) |
| CA08 | Sem internet na Joana Bezerra. | Pede o caminho até a Rua Imperial. | Rota de reserva com o aviso de caminho aproximado. | RF07, RN10 | Sem mudança |
| CA09 | 3 corridas Jet e 2 Whoosh na Marco Zero. | Abre o painel. | 5 corridas e R$ 4,55 de comissão estimada. | RF08, RN11 | Sem mudança |
| CA10 | Um QR com id inexistente. | Abre /estacao/xyz. | "Estação não encontrada" e caminho de volta. | RF03, RN05 | Sem mudança |
| **CA11** | O caminho saindo da Shopping Recife. | Escolhe a Parada Conselheiro Aguiar. | Indica a Av. Domingos Ferreira, a 490 m do destino, 7 min a pé. | RF09, RF10, RN13, RN15 | **Novo** |
| **CA12** | O caminho saindo da Marco Zero. | Escolhe o Terminal Dantas Barreto. | Indica a Estação Recife (metrô), a 510 m, 7 min a pé. | RF09, RF10, RN13, RN15 | **Novo** |
| **CA13** | Um destino a exatamente 800 m do Parque Dona Lindu. | Abre o caminho até esse destino. | Indica o Parque Dona Lindu, 800 m, 11 min a pé, porque o limite é inclusivo. | RF09, RN14 | **Novo** |
| **CA14** | A Joana Bezerra até a Parada Rua Imperial (estação mais próxima a 860 m), ou um destino a 801 m do Parque Dona Lindu. | Abre o caminho. | Mostra "Nenhuma estação MOVE RECIFE perto do destino" e mantém a rota normal. | RF09, RN14 | **Novo (exceção)** |
| **CA15** | A v0.2 publicada. | O grupo reexecuta os testes da v0.1. | Os resultados continuam iguais aos da v0.1, com o T05 agora sem observação. | RF01 a RF08 | **Novo** |

**Conferência à mão.** 490 m ÷ 4,5 km/h = 6,5 min, arredondado para 7. 510 m dá 6,8 min, também 7. 800 m dá 10,7 min, 11. A Estação Recife (metrô) fica a 862 m da Parada Rua Imperial, acima do limite. 1,2 km ÷ 12 km/h = 6 min e 1,2 km ÷ 4,5 km/h = 16 min.

## 5 Escopo da v0.2

| Incluído na v0.2 | Continua fora |
|---|---|
| Tudo da v0.1: início, mapas, estação pelo QR, Jet e Whoosh, caminho seguro, avisos, rota sem internet e painel. | Construção das estações físicas e autorização da Prefeitura. |
| Onde devolver o patinete: estação mais próxima do destino, distância e tempo a pé, marcada no mapa (RF09, RF10). | Login, cadastro e histórico de viagens. |
| Exceção: aviso quando não há estação a até 800 m, sem travar a rota (RN14). | API real da Jet e da Whoosh, desbloqueio e pagamento. |
| Correção do tempo (RN09), correção do Mais seguro que repetia o Mais curto e linha no caminho dizendo quanto o Mais seguro é mais longo. | Horários de ônibus em tempo real (GTFS). |
| Links diretos para cada caso de teste (RNF07). | Cobrança real da comissão e back-end. |
| | Outras áreas da cidade e reserva de vaga na estação de devolução. |

## 6 Quadro das mudanças entre v0.1 e v0.2

| # | Onde | Antes (v0.1) | Depois (v0.2) | Justificativa | Como verificamos |
|---|---|---|---|---|---|
| 1 | Tela do caminho (RF09, RF10, RN13, RN15) | Mostrava só a rota até o destino. Não dizia onde deixar o patinete. | Cartão "Onde devolver o patinete" com a estação mais próxima do destino, distância e tempo a pé, e a estação marcada no mapa. | Sem essa informação o patinete volta para a calçada, que é o problema do projeto. | T09, T10 e T11 |
| 2 | Tela do caminho (RN14) | Não existia. | Se nenhuma estação está a até 800 m, mostra "Nenhuma estação MOVE RECIFE perto do destino" e a rota continua. | Caso de exceção: não indicar uma estação longe demais e não deixar a tela vazia. | T12 e T13 |
| 3 | Cálculo do tempo (RN09, CA07) | O tempo usava os metros exatos. Uma rota mostrada como 1,2 km aparecia com 15 min a pé, e o CA07 pedia 16. O T05 ficou "aprovado com observação". | O tempo usa a mesma distância mostrada na tela. 1,2 km aparece com 16 min a pé e 6 min de patinete. | Quem testa só vê a distância da tela. A conta feita à mão precisa bater com o app, senão o critério não é verificável. | T05 reexecutado |
| 4 | Tela do caminho (RN08) | Não dizia quanto o Mais seguro era mais longo. | Linha "O mais seguro é X% mais longo, mas evita os trechos de mais risco." | O usuário entende o desvio, e quem testa confere o limite de 60% da RN08. | T05 |
| 5 | Links diretos dos testes (RNF07) | Alguns casos (T11 e T13) só davam para montar à mão. | Um link para cada caso, na seção 9. Textos de desenvolvimento (nome de arquivo de dados) saíram da tela. | Qualquer integrante sorteado executa o caso sozinho, e o app aparece como o cliente veria. | Todos os links abertos |
| 6 | Campo de endereço (RNF02) | Em celular estreito, o botão Buscar saía da borda do cartão. | O campo encolhe e o botão fica dentro do cartão. | Botão precisa estar inteiro na tela. | Tela do caminho no celular |
| 7 | Versão | 0.1.0 | 0.2.0, com "Versão 0.2" na página Sobre. | Identificar a versão publicada. | Página Sobre |
| 8 | Cálculo do Mais seguro (RF05, RN07, RN08) | Com internet, o Mais seguro saía sempre igual ao Mais curto. O app só pedia alternativas passando por trechos seguros que estivessem muito perto das duas pontas, e quase nenhum passava nesse filtro (no T04, nenhum). Sem alternativa, sobrava uma rota só. | O app escolhe até 3 trechos seguros com o menor desvio (até a distância em linha reta mais 500 m) e pede uma rota que passa pelos pontos do trecho inteiro. O raio para a rota "usar" um trecho passou de 45 m para 60 m. | O Mais seguro é o diferencial do app. Se ele sempre repete o Mais curto, a comparação não serve para nada. | T04 no link publicado e teste com o serviço de rotas simulado (Joana Bezerra até a Rua Imperial: Mais seguro 1,2 km pelo Fórum, Mais curto 990 m, 17% a mais) |
| 9 | Escolha do Mais seguro (RN08) e telas no computador | A escolha era só pela nota. Como rua sem informação vale 1, um desvio por trecho seguro quase sempre tinha nota pior, e o Mais seguro saía igual ao Mais curto. No computador, a tela do caminho ficava numa coluna estreita e os sobrados da tela inicial ficavam esticados. | O Mais seguro prioriza passar menos por trecho perigoso e mais por trecho seguro, dentro do limite de 60%. Sem o serviço de rotas, também testa um caminho pelo trecho seguro mais próximo. No computador, mapa à esquerda e cartões à direita; sobrados na largura toda, com a ponte visível. | Atender o objetivo do app (caminho mais seguro) e deixar a tela usável no computador da apresentação. | Rodamos 43 pares estação/parada sem o serviço de rotas: as rotas diferentes passaram de 5 para 14. T04, T05, T09 e T12 com o mesmo resultado. |
| 10 | Arredondamento do tempo e do % (RN09, RN08) | No T04 do link publicado, o Mais curto de 3,3 km mostrou 16 min de patinete, mas a conta à mão dá 3,3 ÷ 12 × 60 = 16,5, ou 17. O computador fazia a conta com decimais e chegava a 16,4999. O % a mais também usava os metros exatos (16% em vez de 15%). | O tempo é calculado com números inteiros (metros × 60 ÷ metros por hora) e o % usa as distâncias mostradas na tela. | A conta à mão de quem testa tem que bater com a tela, como no CA07. | T04 e T05 refeitos à mão: 17 min e 15%. |

**Arquivos alterados no código.** src/services/transporte.ts (função estacaoParaDevolver e limite de 800 m), src/pages/Caminho.tsx (cartão de devolução, marcador, linha do % a mais e duas colunas no computador), src/components/Sobrados.tsx e src/components/Moldura.tsx (sobrados na largura toda, cabeçalho), src/lib/geo.ts (tempo com a distância mostrada, conta em números inteiros e % pelas distâncias da tela), src/services/rotas.ts (alternativas pelos trechos seguros), src/pages/Sobre.tsx e package.json (versão).

## 7 Histórico de alterações e referência da v0.1

| Data | Versão | O que aconteceu | Referência |
|---|---|---|---|
| 16/11/2026 | Planejamento da v0.1 | Requisitos, regras, critérios, escopo e backlog. | [entrega-1](https://github.com/madupedrosa06/CICLO-REDE-RECIFE/tree/main/entrega-1) |
| 24/11/2026 | v0.1 publicada | Código do app e publicação no GitHub Pages. | commit [817ebb8](https://github.com/madupedrosa06/CICLO-REDE-RECIFE/commit/817ebb8) |
| 23 e 24/11/2026 | Testes da v0.1 | T01 a T08 executados; T05 aprovado com observação; T04 no link publicado. | [entrega-2](https://github.com/madupedrosa06/CICLO-REDE-RECIFE/tree/main/entrega-2), commit [f4e0deb](https://github.com/madupedrosa06/CICLO-REDE-RECIFE/commit/f4e0deb) |
| 29/11/2026 | v0.2 | Onde devolver o patinete, exceção dos 800 m, correção do tempo e do Mais seguro, links diretos dos testes. | [6e9161a](https://github.com/madupedrosa06/CICLO-REDE-RECIFE/commit/6e9161a5d8d7819399de4c947a8cda06acaa4abc) |
| 29 e 30/11/2026 | Testes da v0.2 | Reexecução do T01 ao T08 e novos T09 a T13. | [entrega-final](https://github.com/madupedrosa06/CICLO-REDE-RECIFE/tree/main/entrega-final) |

**Referência preservada da v0.1.** A v0.1 continua no repositório: a documentação nas pastas entrega-1 e entrega-2 (não foram apagadas nem renomeadas) e o código na tag [v0.1](https://github.com/madupedrosa06/CICLO-REDE-RECIFE/tree/v0.1) (o mesmo que o commit [f4e0deb](https://github.com/madupedrosa06/CICLO-REDE-RECIFE/tree/f4e0deb)), que aponta para o commit f4e0deb, o último antes da v0.2. Para ver o código da v0.1: abrir o link da tag ou rodar git checkout v0.1.

## 8 Casos de teste

_Passos que outra pessoa consegue repetir. O link direto de cada caso está na seção 9. Os prints ficam em entrega-final/testes. Cada integrante reexecuta os seus testes no link publicado antes da apresentação e confirma o resultado observado._

| Teste | Passos | Resultado esperado | Resultado observado | Situação | Responsável |
|---|---|---|---|---|---|
| T01<br>CA01 | 1 Abrir o app.<br>2 Tocar em Recife Antigo. | Mapa do Recife Antigo com "5 estações MOVE RECIFE". | Abriu /mapa/recife-antigo com "5 estações MOVE RECIFE". | Aprovado | José Elton |
| T02<br>CA02 | 1 Abrir o mapa de Boa Viagem.<br>2 Desmarcar Patinetes. | Patinetes somem; estações e paradas continuam. | Os marcadores caíram de 21 para 15; estações e paradas continuaram. | Aprovado | José Elton |
| T03<br>CA03 | 1 Abrir /estacao/joana-bezerra?origem=qr.<br>2 Abrir o Painel. | Nome, 16 vagas, patinetes e até 6 paradas com distância. Painel com 1 leitura. | Nome, 16 vagas, 1 Jet, 2 Whoosh e 6 Bike Itaú perto, paradas com distância (metrô 50 m). Painel: 1 QR code aberto. | Aprovado | Yasmin Barbosa |
| T04<br>CA05 | 1 Com internet, abrir /caminho/joana-bezerra?para=onibus-rua-imperial. | Rota desenhada, Mais seguro e Mais curto com distância, tempo e avisos. | No link publicado (29/11): rota desenhada; Mais seguro 3,8 km, 19 min de patinete e 51 min a pé; Mais curto 3,3 km, 17 min e 44 min; linha "O mais seguro é 15% mais longo"; aviso de nenhuma estação perto do destino; 3 avisos no caminho. Na primeira execução o Mais curto mostrou 16 min de patinete, mas a conta à mão dá 3,3 ÷ 12 × 60 = 16,5, ou 17; o arredondamento foi corrigido no mesmo dia. | Aprovado | Maria Eduarda |
| T05<br>CA06 e CA07 | 1 Na tela do T04, ler a linha do % a mais.<br>2 Refazer o tempo à mão com a distância mostrada. | % a mais do Mais seguro até 60%. A conta à mão dá os mesmos minutos da tela. | Mais seguro 3,8 km: 19 min de patinete e 51 min a pé. Mais curto 3,3 km: 17 min e 44 min. Linha: "O mais seguro é 15% mais longo", abaixo do limite de 60%. Conta: 3,8 ÷ 12 × 60 = 19; 3,8 ÷ 4,5 × 60 = 50,7, ou 51; 3,3 ÷ 12 × 60 = 16,5, ou 17; 3,3 ÷ 4,5 × 60 = 44; (3,8 − 3,3) ÷ 3,3 = 15%. A regra do CA07 (1,2 km dá 6 min e 16 min) continua valendo. | Aprovado (na v0.1 deu 15 min; corrigido) | João Pedro Barros |
| T06<br>CA08 | 1 Desligar a internet.<br>2 Repetir o T04. | Rota de reserva com o aviso de caminho aproximado. | No link publicado (29/11), sem internet: rota de reserva com o selo "rota aproximada (sem conexão com o serviço de rotas)"; Mais seguro 1,2 km, 6 min de patinete e 16 min a pé; Mais curto 1,0 km, 5 min e 13 min; "O mais seguro é 20% mais longo"; cartão "Nenhuma estação MOVE RECIFE perto do destino". | Aprovado | Maria Eduarda |
| T07<br>CA09 | 1 Na Marco Zero, 3 toques em Abrir na Jet e 2 em Abrir na Whoosh.<br>2 Abrir /painel. | 5 corridas e R$ 4,55. | 5 corridas (3 Jet e 2 Whoosh) e R$ 4,55. | Aprovado | João Perrelli |
| T08<br>CA10 | 1 Abrir /estacao/xyz. | "Estação não encontrada" e volta ao início. | "Estação não encontrada" e "Voltar ao início". | Aprovado | João Perrelli |
| T09<br>CA11 | 1 Abrir /caminho/shopping-recife?para=onibus-conselheiro-aguiar. | Av. Domingos Ferreira, 490 m, 7 min a pé. | "Deixe o patinete na estação Av. Domingos Ferreira. Da estação até Parada Conselheiro Aguiar: 490 m, 7 min a pé." | Aprovado | Yasmin Barbosa |
| T10<br>CA12 | 1 Abrir /caminho/marco-zero?para=onibus-dantas-barreto. | Estação Recife (metrô), 510 m, 7 min a pé. | "Estação Recife (metrô). Da estação até Terminal Dantas Barreto: 510 m, 7 min a pé." | Aprovado | João Pedro Barros |
| T11<br>CA13 | 1 Abrir o link do T11 (destino a 800 m do Parque Dona Lindu). | Parque Dona Lindu, 800 m, 11 min. | "Parque Dona Lindu. Da estação até Destino a 800 m: 800 m, 11 min a pé." | Aprovado | José Elton |
| T12<br>CA14 | 1 Abrir /caminho/joana-bezerra?para=onibus-rua-imperial. | Aviso "Nenhuma estação MOVE RECIFE perto do destino" e a rota continua. | Mostrou o aviso e "Não há estação a até 800 m"; Mais seguro e Mais curto continuaram na tela. | Aprovado | João Perrelli |
| T13<br>CA14 | 1 Abrir o link do T13 (destino a 801 m do Parque Dona Lindu). | Aviso "Nenhuma estação MOVE RECIFE perto do destino". | Mostrou o aviso. | Aprovado | João Perrelli |

_Testes executados com auxílio de ferramenta de IA em 29/11/2026, com a v0.2 rodando localmente no tamanho de tela de um celular. Sem acesso ao serviço de rotas nesse ambiente, o caminho usou a rota de reserva, por isso o T04 com internet fica para a Maria Eduarda no link publicado. O CA04 (Android) continua sem teste, porque a equipe não tem celular Android._

**CA15 (reexecução).** T01 a T08 foram reexecutados na v0.2. Os resultados ficaram iguais aos da v0.1, menos o T05, que agora passa sem observação por causa da correção da RN09.

## 9 Como acessar e executar

**Pelo link (sem instalar nada).** Abrir https://madupedrosa06.github.io/CICLO-REDE-RECIFE/ no celular ou no computador. Se o app parecer antigo, recarregar a página uma vez (o app guarda uma cópia para funcionar sem internet).

**No computador.** Precisa do Node.js 18 ou mais novo.

1. git clone https://github.com/madupedrosa06/CICLO-REDE-RECIFE.git
2. cd CICLO-REDE-RECIFE/app
3. npm install
4. npm run dev e abrir o endereço que aparecer (normalmente http://localhost:5173)

**Para zerar o painel antes do T07.** Limpar os dados do site no navegador ou abrir numa aba anônima.

## 10 Revisão, uso de IA e contribuições

### Registro da revisão

Revisando os testes depois da apresentação da v0.1, o grupo viu que o T05 tinha passado "com observação": a rota de 1,2 km mostrava 15 min a pé, e o CA07 pedia 16. O erro estava no app e não no critério, porque quem testa só enxerga a distância da tela. A RN09 foi reescrita para usar a distância mostrada, o app foi corrigido e o T05 foi reexecutado.

Na RN14, o limite de 800 m é inclusivo. Por isso existem dois testes de borda: 800 m (indica, T11) e 801 m (não indica, T13).

### Uso de IA

O grupo usou o Claude para gerar uma primeira versão do código da v0.2 a partir das regras RN13 a RN15 escritas pela equipe e para executar uma primeira rodada dos testes. O que revisamos nas sugestões: as distâncias dos CA11 a CA14 foram refeitas à mão com os dados de estacoes.json e paradas.json; a sugestão inicial mantinha o tempo com os metros exatos e foi trocada pela distância mostrada (RN09); conferimos que o aviso da exceção não apaga a rota; e o texto do aviso foi conferido palavra por palavra com a RN14.

### Contribuições individuais

| Integrante | O que fez na v0.2 | Requisitos e regras | Testes | Link do commit |
|---|---|---|---|---|
| Maria Eduarda<br>@madupedrosa06 | Implementação da v0.2 (devolução, exceção, correção do tempo, links dos testes), publicação e documento final. | RF09, RF10, RN09, RN13 a RN15, RNF07 | T04 e T06 | [6e9161a](https://github.com/madupedrosa06/CICLO-REDE-RECIFE/commit/6e9161a5d8d7819399de4c947a8cda06acaa4abc), testes [49b208f](https://github.com/madupedrosa06/CICLO-REDE-RECIFE/commit/49b208f0f386d2c9faaac5e217e6ff3221226eea) e [8310c56](https://github.com/madupedrosa06/CICLO-REDE-RECIFE/commit/8310c5676299da792fa088521a7fa9e7d3d59929), parte [ade66b9](https://github.com/madupedrosa06/CICLO-REDE-RECIFE/commit/ade66b95af00d33e7240f7acbe625159b0c97b40) |
| José Elton<br>@Elton2007 | Requisitos atualizados (seção 2) e reexecução dos testes de início, mapa e borda de 800 m. | RF01, RF02, RF09, RN14 | T01, T02 e T11 | testes [ef4e00f](https://github.com/madupedrosa06/CICLO-REDE-RECIFE/commit/ef4e00f4c94f2efbf127e51cff20a311df9c749e), parte [328118a](https://github.com/madupedrosa06/CICLO-REDE-RECIFE/commit/328118adc92854eab228685443fa55ebd9697857) |
| Yasmin Barbosa<br>@ybs2cesarschool | Regras RN13 a RN15 (seção 3) e testes da estação e da devolução. | RF03, RF09, RN04, RN12, RN13 | T03 e T09 | testes [8e6eac2](https://github.com/madupedrosa06/CICLO-REDE-RECIFE/commit/8e6eac218f23ca5283f89ed3b64d268dc781033a), parte [06786b2](https://github.com/madupedrosa06/CICLO-REDE-RECIFE/commit/06786b20fda34505084b31bfe692d4e4258419cf) |
| João Pedro Barros<br>@JPBarros27 | Critérios atualizados (seção 4) e reexecução do T05, que estava errado na v0.1, conferindo a correção à mão. | RF05, RF10, RN08, RN09, RN15 | T05 e T10 | testes [c59aec4](https://github.com/madupedrosa06/CICLO-REDE-RECIFE/commit/c59aec45ecbca2f2b7e505f4912b56a1fb1ced19), parte [04239cb](https://github.com/madupedrosa06/CICLO-REDE-RECIFE/commit/04239cb191f0495c9f6ac5ec31ca673130383a7e) |
| João Perrelli<br>@joaopptlc | Escopo da v0.2 (seção 5), testes do painel e da exceção. | RF08, RF09, RN05, RN11, RN14 | T07, T08, T12 e T13 | testes [641450c](https://github.com/madupedrosa06/CICLO-REDE-RECIFE/commit/641450cd8ef183ce782759b9966f279c04500c97), parte [924f832](https://github.com/madupedrosa06/CICLO-REDE-RECIFE/commit/924f8324dd0b8705b372dc271ddb3a95058f022a) |

_Cada integrante enviou, no próprio commit, o registro de teste e os prints em entrega-final/testes e a sua parte em entrega-final/partes-individuais/(nome).md._

### Links

**Repositório.** https://github.com/madupedrosa06/CICLO-REDE-RECIFE

**Aplicação.** https://madupedrosa06.github.io/CICLO-REDE-RECIFE/ (links dos testes na seção 9 do documento)

**Slides da apresentação.** https://docs.google.com/presentation/d/1k_7_K2UVBQ4tXsJxuMOCYxfWAuPAyvwKILFrPGN12Ps/edit
