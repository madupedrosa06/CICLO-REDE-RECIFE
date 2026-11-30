# Parte individual · João Perrelli (@joaopptlc)

**O que fiz.** Atualizei o escopo da v0.2 (o que entrou e o que continua fora) e executei os testes do painel, da estação inexistente e da exceção da devolução.

**Requisitos e regras.** RF08, RF09, RN05, RN11 e RN14.

**Como testei.** T07 (3 Jet e 2 Whoosh na Marco Zero: 5 corridas e R$ 4,55; 5 × 9,10 × 10% = 4,55), T08 (/estacao/xyz mostra "Estação não encontrada"), T12 (Joana Bezerra até a Rua Imperial: aviso "Nenhuma estação MOVE RECIFE perto do destino" e a rota continua) e T13 (destino a 801 m: aviso). O registro e os prints estão em [testes/joao-perrelli.md](../testes/joao-perrelli.md).

**Revisão da IA.** Conferi que, na exceção, o app não indica estação nenhuma e não some com a rota, como pede a RN14.

**Commits da v0.2.** Testes: [641450c](https://github.com/madupedrosa06/CICLO-REDE-RECIFE/commit/641450cd8ef183ce782759b9966f279c04500c97). Parte individual: [924f832](https://github.com/madupedrosa06/CICLO-REDE-RECIFE/commit/924f8324dd0b8705b372dc271ddb3a95058f022a).

**Commits anteriores.** [94f15e5](https://github.com/madupedrosa06/CICLO-REDE-RECIFE/commit/94f15e5fa106175f64a4d5a2fba54aece5900b11) (escopo), [a17d66e](https://github.com/madupedrosa06/CICLO-REDE-RECIFE/commit/a17d66e295985c339b51c5da14dbac57d772e982) e [81cefe2](https://github.com/madupedrosa06/CICLO-REDE-RECIFE/commit/81cefe214b631237bb7c3b1a7b0993d37f37a762) (testes).
