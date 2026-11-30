# Parte individual · Maria Eduarda (@madupedrosa06)

**O que fiz.** Implementei a v0.2: o cartão "Onde devolver o patinete" na tela do caminho, com a estação mais próxima do destino, a distância e o tempo a pé, e o aviso quando não há estação a até 800 m. Corrigi o cálculo do tempo, que usava os metros exatos e dava 15 min a pé numa rota mostrada como 1,2 km, e montei o link direto de cada caso de teste. Também tirei da tela os textos de desenvolvimento, para o app aparecer como o cliente vê. Publiquei no GitHub Pages e montei o documento final.

**Requisitos e regras.** RF09, RF10, RN09 (mudou), RN13, RN14 (exceção), RN15 e RNF07.

**Como testei.** Executei o T04 com internet no link publicado e o T06 sem internet. Conferi à mão que 490 m a 4,5 km/h dá 7 min e que a Parada Rua Imperial fica a 862 m da estação mais próxima, acima de 800 m. O registro e os prints estão em [testes/maria-eduarda.md](../testes/maria-eduarda.md).

**Revisão da IA.** A primeira versão sugerida mantinha o tempo com os metros exatos; troquei para a distância mostrada na tela, para a conta à mão bater com o app. Também conferi que o aviso da exceção não apaga a rota e que o texto do aviso é igual ao da RN14.

**Commits.** v0.2 do app: [6e9161a](https://github.com/madupedrosa06/CICLO-REDE-RECIFE/commit/6e9161a5d8d7819399de4c947a8cda06acaa4abc). Testes T04 e T06: [49b208f](https://github.com/madupedrosa06/CICLO-REDE-RECIFE/commit/49b208f0f386d2c9faaac5e217e6ff3221226eea) e [8310c56](https://github.com/madupedrosa06/CICLO-REDE-RECIFE/commit/8310c56).
