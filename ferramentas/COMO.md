# Como acrescentar um pacote de conteúdo

O jogo lê `app/pacotes.json` direto do GitHub. Cada pacote tem uma data (`de`) e só aparece no celular a partir dela.
Não precisa mudar versão, nem `versao.json`, nem nenhum outro arquivo.

## Regras
- Acrescente **sempre no fim** da lista `p`. Nunca apague, reordene ou edite um pacote cuja data já passou: a posição de cada item é usada para lembrar o que cada pessoa já viu.
- Datas em ordem, uma a cada 15 dias, mais ou menos.
- Cada pacote: `nome` (até 30 letras), `de` (AAAA-MM-DD), 18 `quiz`, 6 `blefe`, 18 `desenha`, 3 `caca`, 2 `impostor`.
- Nada de `< > & " | ;` dentro dos textos.

## Formatos
- `quiz`: `[tema, pergunta, certa, errada, errada, errada]`. Temas aceitos: Futebol, Filmes e séries, Música, Games, Brasil, Ciência, História, Mundo, Animais, Comida, Dia a dia. Pergunta até 110 letras, resposta até 45.
- `blefe`: `[frase com ____, verdade, mentira, mentira, mentira]`. Fato curioso e verdadeiro, com mentiras que pareçam possíveis. Até 50 letras cada.
- `desenha`: coisas fáceis de desenhar, até 24 letras.
- `caca`: `[tema, [palavras]]`, 9 palavras minúsculas de 3 a 10 letras, sem espaço nem hífen, e nenhuma dentro de outra.
- `impostor`: `["🎪 Tema", [[palavra, dica], ...]]`, 14 palavras. A dica ajuda o impostor sem entregar.

## Antes de enviar
`node ferramentas/confere.cjs` precisa dizer `TUDO CERTO`. Com `--lista` ele mostra tudo que já existe, para não repetir.
