# Testes de João Perrelli (v0.2)

[Voltar ao documento final](../documento/entrega-completa.md)

Testes da seção 8 sob minha responsabilidade: **T07, T08, T12, T13**. O link direto de cada caso está na seção 9 do documento final.

| Teste | Passos | Resultado esperado | Resultado observado | Situação |
|---|---|---|---|---|
| T07<br>CA09 | 1 Na Marco Zero, 3 toques em Abrir na Jet e 2 em Abrir na Whoosh.<br>2 Abrir /painel. | 5 corridas e R$ 4,55. | 5 corridas (3 Jet e 2 Whoosh) e R$ 4,55. | Aprovado |
| T08<br>CA10 | 1 Abrir /estacao/xyz. | "Estação não encontrada" e volta ao início. | "Estação não encontrada" e "Voltar ao início". | Aprovado |
| T12<br>CA14 | 1 Abrir /caminho/joana-bezerra?para=onibus-rua-imperial. | Aviso "Nenhuma estação MOVE RECIFE perto do destino" e a rota continua. | Mostrou o aviso e "Não há estação a até 800 m"; Mais seguro e Mais curto continuaram na tela. | Aprovado |
| T13<br>CA14 | 1 Abrir o link do T13 (destino a 801 m do Parque Dona Lindu). | Aviso "Nenhuma estação MOVE RECIFE perto do destino". | Mostrou o aviso. | Aprovado |

**Como foi executado.** Reexecutado por mim no link publicado da v0.2, em 30/11/2026, no navegador do celular. (Antes, uma primeira rodada foi executada com auxílio de ferramenta de IA em 29/11/2026, com o app rodando localmente.)

**Evidência.** Prints em [entrega-final/testes](./): T07.png, T08.png, T04-T05-T12.png, T13.png.

**Situação.** Se o resultado no link publicado for diferente do observado acima, troque a coluna Resultado observado pelo que apareceu e escreva a correção necessária.
