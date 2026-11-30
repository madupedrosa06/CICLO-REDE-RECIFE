# Testes de João Pedro Barros (v0.2)

[Voltar ao documento final](../documento/entrega-completa.md)

Testes da seção 8 sob minha responsabilidade: **T05, T10**. O link direto de cada caso está na seção 9 do documento final.

| Teste | Passos | Resultado esperado | Resultado observado | Situação |
|---|---|---|---|---|
| T05<br>CA06 e CA07 | 1 Na tela do T04, ler a linha do % a mais.<br>2 Refazer o tempo à mão com a distância mostrada. | % a mais do Mais seguro até 60%. A conta à mão dá os mesmos minutos da tela. | Mais seguro 3,8 km: 19 min de patinete e 51 min a pé. Mais curto 3,3 km: 17 min e 44 min. Linha: "O mais seguro é 15% mais longo", abaixo do limite de 60%. Conta: 3,8 ÷ 12 × 60 = 19; 3,8 ÷ 4,5 × 60 = 50,7, ou 51; 3,3 ÷ 12 × 60 = 16,5, ou 17; 3,3 ÷ 4,5 × 60 = 44; (3,8 − 3,3) ÷ 3,3 = 15%. A regra do CA07 (1,2 km dá 6 min e 16 min) continua valendo. | Aprovado (na v0.1 deu 15 min; corrigido) |
| T10<br>CA12 | 1 Abrir /caminho/marco-zero?para=onibus-dantas-barreto. | Estação Recife (metrô), 510 m, 7 min a pé. | "Estação Recife (metrô). Da estação até Terminal Dantas Barreto: 510 m, 7 min a pé." | Aprovado |

**Como foi executado.** Reexecutado por mim no link publicado da v0.2, em 30/11/2026, no navegador do celular. (Antes, uma primeira rodada foi executada com auxílio de ferramenta de IA em 29/11/2026, com o app rodando localmente.)

**Evidência.** Prints em [entrega-final/testes](./): T04-T05-T12.png, T10.png.

**Situação.** Se o resultado no link publicado for diferente do observado acima, troque a coluna Resultado observado pelo que apareceu e escreva a correção necessária.
