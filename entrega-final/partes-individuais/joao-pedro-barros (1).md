# Parte individual · João Pedro Barros (@JPBarros27)

**O que fiz.** Atualizei os critérios de aceitação (CA07 e CA11 a CA15). O meu T05 da v0.1 tinha ficado "aprovado com observação", porque o app mostrava 15 min a pé numa rota de 1,2 km e o CA07 pedia 16. Isso foi corrigido no app e eu reexecutei o teste.

**Requisitos e regras.** RF05, RF10, RN08, RN09 e RN15.

**Como testei.** T05: no link publicado, Mais seguro 3,8 km e Mais curto 3,3 km. 3,8 ÷ 12 × 60 = 19 min e 3,8 ÷ 4,5 × 60 = 51 min; 3,3 ÷ 12 × 60 = 16,5, ou 17 min, e 3,3 ÷ 4,5 × 60 = 44 min, iguais à tela; o Mais seguro é 15% mais longo, abaixo de 60%. T10: Marco Zero até o Terminal Dantas Barreto indica a Estação Recife (metrô), 510 m, 7 min a pé. O registro e os prints estão em [testes/joao-pedro-barros.md](../testes/joao-pedro-barros.md).

**Revisão da IA.** Conferi a conta dos tempos à mão e as distâncias dos CA11 e CA12 com as coordenadas dos arquivos de dados.

**Commits anteriores.** e9c438b (critérios), 270898c (critérios da v0.2), f881436 (T05).
