# Testes de Maria Eduarda (v0.2)

[Voltar ao documento final](../documento/entrega-completa.md)

Testes da seção 8 sob minha responsabilidade: **T04, T06**. O link direto de cada caso está na seção 9 do documento final.

| Teste | Passos | Resultado esperado | Resultado observado | Situação |
|---|---|---|---|---|
| T04<br>CA05 | 1 Com internet, abrir /caminho/joana-bezerra?para=onibus-rua-imperial. | Rota desenhada, Mais seguro e Mais curto com distância, tempo e avisos. | No link publicado (29/11): rota desenhada; Mais seguro 3,8 km, 19 min de patinete e 51 min a pé; Mais curto 3,3 km, 17 min e 44 min; linha "O mais seguro é 15% mais longo"; aviso de nenhuma estação perto do destino; 3 avisos no caminho. Na primeira execução o Mais curto mostrou 16 min de patinete, mas a conta à mão dá 3,3 ÷ 12 × 60 = 16,5, ou 17; o arredondamento foi corrigido no mesmo dia. | Aprovado |
| T06<br>CA08 | 1 Desligar a internet.<br>2 Repetir o T04. | Rota de reserva com o aviso de caminho aproximado. | No link publicado (29/11), sem internet: rota de reserva com o selo "rota aproximada (sem conexão com o serviço de rotas)"; Mais seguro 1,2 km, 6 min de patinete e 16 min a pé; Mais curto 1,0 km, 5 min e 13 min; "O mais seguro é 20% mais longo"; cartão "Nenhuma estação MOVE RECIFE perto do destino". | Aprovado |

**Como foi executado.** Executado por mim no link publicado da v0.2, em 29/11/2026, no navegador do computador. (Antes, uma primeira rodada foi executada com auxílio de ferramenta de IA em 29/11/2026, com o app rodando localmente.)

**Evidência.** Prints em [entrega-final/testes](./): T04-publicado.png e T06-publicado.png (link publicado).
