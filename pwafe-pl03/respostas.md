# Respostas PL03

## Exercício 2

`lista[0].concluido = true` altera diretamente o objeto que já está no estado. Depois, `setLista(lista)` recebe a mesma referência de array, por isso o React pode não detetar uma mudança e não voltar a renderizar. A correção é criar um novo array com `map` e um novo objeto com spread.

## Exercício 5

| # | Erro | Onde aparece | Correção |
|---|---|---|---|
| 1 | `lista.push(...)` altera diretamente o array do estado. | Lado nenhum | Criar um novo array com `setLista([...lista, novoProjeto])`. |
| 2 | `setLista(lista)` recebe a mesma referência depois da mutação. | Lado nenhum | Usar um novo array, por exemplo com spread ou `map`. |
| 3 | `onClick={setContador(contador + 1)}` executa durante o render. | Consola/build | Usar `onClick={() => setContador(contador + 1)}`. |
| 4 | O input tem `value={nome}` mas não tem `onChange`. | Build/consola | Adicionar `onChange={(evento) => setNome(evento.target.value)}`. |
