# Parte individual · José Elton (@Elton2007)

**O que fiz.** Atualizei os requisitos para a v0.2 (RF09, RF10 e RNF07) e reexecutei os testes da tela inicial, do mapa e da borda de 800 m.

**Requisitos e regras.** RF01, RF02, RF09, RN01, RN03 e RN14.

**Como testei.** T01 (Recife Antigo com 5 estações), T02 (filtro de patinetes: 21 para 15 marcadores) e T11 (destino a exatamente 800 m do Parque Dona Lindu: a estação aparece com 800 m e 11 min, porque o limite é inclusivo). Conta: 800 ÷ 1000 ÷ 4,5 × 60 = 10,7, arredondado para 11. O registro e os prints estão em [testes/jose-elton.md](../testes/jose-elton.md).

**Revisão da IA.** Conferi que o destino do T11 está mesmo a 800 m e que o de 801 m (T13) não indica a estação.

**Commits anteriores.** f71a407 (requisitos), 1812386 e e01a731 (entrega 2).
