# Testes de José Elton (v0.2)

[Voltar ao documento final](../documento/entrega-completa.md)

Testes da seção 8 sob minha responsabilidade: **T01, T02, T11**. O link direto de cada caso está na seção 9 do documento final.

| Teste | Passos | Resultado esperado | Resultado observado | Situação |
|---|---|---|---|---|
| T01<br>CA01 | 1 Abrir o app.<br>2 Tocar em Recife Antigo. | Mapa do Recife Antigo com "5 estações MOVE RECIFE". | Abriu /mapa/recife-antigo com "5 estações MOVE RECIFE". | Aprovado |
| T02<br>CA02 | 1 Abrir o mapa de Boa Viagem.<br>2 Desmarcar Patinetes. | Patinetes somem; estações e paradas continuam. | Os marcadores caíram de 21 para 15; estações e paradas continuaram. | Aprovado |
| T11<br>CA13 | 1 Abrir o link do T11 (destino a 800 m do Parque Dona Lindu). | Parque Dona Lindu, 800 m, 11 min. | "Parque Dona Lindu. Da estação até Destino a 800 m: 800 m, 11 min a pé." | Aprovado |

**Como foi executado.** Reexecutado por mim no link publicado da v0.2, em __/__/2026, no navegador do celular. (Antes, uma primeira rodada foi executada com auxílio de ferramenta de IA em 29/11/2026, com o app rodando localmente.)

**Evidência.** Prints em [entrega-final/testes](./): T01.png, T02.png, T11.png.

**Situação.** Se o resultado no link publicado for diferente do observado acima, troque a coluna Resultado observado pelo que apareceu e escreva a correção necessária.
