# Testes de Yasmin Barbosa (v0.2)

[Voltar ao documento final](../documento/entrega-completa.md)

Testes da seção 8 sob minha responsabilidade: **T03, T09**. O link direto de cada caso está na seção 9 do documento final.

| Teste | Passos | Resultado esperado | Resultado observado | Situação |
|---|---|---|---|---|
| T03<br>CA03 | 1 Abrir /estacao/joana-bezerra?origem=qr.<br>2 Abrir o Painel. | Nome, 16 vagas, patinetes e até 6 paradas com distância. Painel com 1 leitura. | Nome, 16 vagas, 1 Jet, 2 Whoosh e 6 Bike Itaú perto, paradas com distância (metrô 50 m). Painel: 1 QR code aberto. | Aprovado |
| T09<br>CA11 | 1 Abrir /caminho/shopping-recife?para=onibus-conselheiro-aguiar. | Av. Domingos Ferreira, 490 m, 7 min a pé. | "Deixe o patinete na estação Av. Domingos Ferreira. Da estação até Parada Conselheiro Aguiar: 490 m, 7 min a pé." | Aprovado |

**Como foi executado.** Reexecutado por mim no link publicado da v0.2, em 30/11/2026, no navegador do celular. (Antes, uma primeira rodada foi executada com auxílio de ferramenta de IA em 29/11/2026, com o app rodando localmente.)

**Evidência.** Prints em [entrega-final/testes](./): T03.png, T09.png.

**Situação.** Se o resultado no link publicado for diferente do observado acima, troque a coluna Resultado observado pelo que apareceu e escreva a correção necessária.
