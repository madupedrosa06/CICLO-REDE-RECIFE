# Parte individual · José Elton (@Elton2007)

**O que fiz.** Atualizei os requisitos para a v0.2 (RF09, RF10 e RNF07) e reexecutei os testes da tela inicial, do mapa e da borda de 800 m.

**Requisitos e regras.** RF01, RF02, RF09, RN01, RN03 e RN14.

**Como testei.** T01 (Recife Antigo com 5 estações), T02 (filtro de patinetes: 21 para 15 marcadores) e T11 (destino a exatamente 800 m do Parque Dona Lindu: a estação aparece com 800 m e 11 min, porque o limite é inclusivo). Conta: 800 ÷ 1000 ÷ 4,5 × 60 = 10,7, arredondado para 11. O registro e os prints estão em [testes/jose-elton.md](../testes/jose-elton.md).

**Revisão da IA.** Conferi que o destino do T11 está mesmo a 800 m e que o de 801 m (T13) não indica a estação.

**Commits da v0.2.** Testes: [ef4e00f](https://github.com/madupedrosa06/CICLO-REDE-RECIFE/commit/ef4e00f4c94f2efbf127e51cff20a311df9c749e). Parte individual: [328118a](https://github.com/madupedrosa06/CICLO-REDE-RECIFE/commit/328118adc92854eab228685443fa55ebd9697857).

**Commits anteriores.** [f71a407](https://github.com/madupedrosa06/CICLO-REDE-RECIFE/commit/f71a40747c15f4a52e67394e532e3a3ecae755c9) (requisitos), [1812386](https://github.com/madupedrosa06/CICLO-REDE-RECIFE/commit/1812386fe6449e7694a3c178c252fba10c10e011) e [e01a731](https://github.com/madupedrosa06/CICLO-REDE-RECIFE/commit/e01a7318955ad53e795ac67fa4f20951089a8c59) (entrega 2).
