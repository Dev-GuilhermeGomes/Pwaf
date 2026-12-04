import type { Projecto } from '../types'

type TarefaApi = {
	id: number
	title: string
	completed: boolean
}

const API_URL = 'https://jsonplaceholder.typicode.com/todos?_limit=8'

export async function obterProjectos(sinal: AbortSignal): Promise<Projecto[]> {
	const resposta = await fetch(API_URL, { signal: sinal })

	if (!resposta.ok) {
		throw new Error(`Erro ao carregar projetos: ${resposta.status} ${resposta.statusText}`)
	}

	const tarefas: TarefaApi[] = await resposta.json()

	return tarefas.map((tarefa) => ({
		id: tarefa.id,
		titulo: tarefa.title,
		descricao: 'Tarefa carregada da API JSONPlaceholder.',
		tecnologias: ['JSONPlaceholder'],
		concluido: tarefa.completed,
	}))
}
