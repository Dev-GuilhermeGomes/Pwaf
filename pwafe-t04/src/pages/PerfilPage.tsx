import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import CartaoProjecto from '../components/CartaoProjecto'
import type { FormEvent } from 'react'
import type { Perfil, Projecto } from '../types'

type PerfilPageProps = {
	perfil: Perfil
	dados: Projecto[]
	onDadosChange: (dados: Projecto[]) => void
	aCarregar: boolean
	erro: string | null
}

type Filtro = 'todos' | 'concluidos' | 'emCurso'

function PerfilPage({ perfil, dados, onDadosChange, aCarregar, erro }: PerfilPageProps) {
	const navigate = useNavigate()
	const [filtro, setFiltro] = useState<Filtro>('todos')
	const [pesquisa, setPesquisa] = useState('')
	const [nome, setNome] = useState('')
	const [descricao, setDescricao] = useState('')

	const lista = dados

	function alternar(id: number) {
		onDadosChange(lista.map((projecto) => (
			projecto.id === id ? { ...projecto, concluido: !projecto.concluido } : projecto
		)))
	}

	function remover(id: number) {
		onDadosChange(lista.filter((projecto) => projecto.id !== id))
	}

	function adicionar(evento: FormEvent) {
		evento.preventDefault()
		if (nome.trim() === '') return

		onDadosChange([
			...lista,
			{ id: Date.now(), titulo: nome.trim(), descricao, tecnologias: ['React'], concluido: false },
		])
		setNome('')
		setDescricao('')
	}

	const visiveis = lista
		.filter((projecto) => (
			filtro === 'concluidos' ? projecto.concluido : filtro === 'emCurso' ? !projecto.concluido : true
		))
		.filter((projecto) => projecto.titulo.toLowerCase().includes(pesquisa.toLowerCase()))
	const concluidos = lista.filter((projecto) => projecto.concluido).length

	return (
		<main className="min-h-screen bg-slate-100 p-6">
			<div className="mx-auto w-full max-w-xl rounded-3xl bg-white p-8 shadow-lg">
				<h1 className="text-3xl font-bold text-slate-800">{perfil.nome}</h1>
				<p className="mt-2 text-lg text-slate-500">
					{perfil.curso} · {perfil.ano}.º ano
				</p>

				<section className="mt-8">
					<h2 className="text-xl font-bold text-slate-700">Sobre mim</h2>
					<p className="mt-3 leading-7 text-slate-600">
						Sou estudante de Desenvolvimento de Software e tenho interesse em desenvolvimento Web, React e experiência de utilizador.
					</p>
				</section>

				<section className="mt-8">
					<h2 className="text-xl font-bold text-slate-700">Interesses</h2>
					<div className="mt-4 flex flex-wrap gap-3">
						{perfil.interesses.map((interesse, indice) => (
							<span key={`${interesse}-${indice}`} className="rounded-full bg-blue-100 px-4 py-2 text-blue-700">
								{interesse}
							</span>
						))}
					</div>
				</section>

				<section className="mt-8">
					<h2 className="text-xl font-bold text-slate-700">
						Projetos ({visiveis.length} visíveis de {lista.length}, {concluidos} concluídos)
					</h2>
					{aCarregar ? (
						<p role="status" className="mt-4 text-slate-600">A carregar projetos...</p>
					) : erro ? (
						<p role="alert" className="mt-4 text-red-700">Não foi possível carregar os projetos: {erro}</p>
					) : (
						<>
							<form onSubmit={adicionar} className="mt-4 flex flex-col gap-3">
								<input
									type="text"
									value={nome}
									onChange={(evento) => setNome(evento.target.value)}
									placeholder="Nome do projeto"
									className="rounded-lg border border-slate-300 px-3 py-2"
								/>
								<textarea
									value={descricao}
									onChange={(evento) => setDescricao(evento.target.value)}
									placeholder="Descrição"
									className="rounded-lg border border-slate-300 px-3 py-2"
								/>
								<button type="submit" className="rounded-lg bg-emerald-700 px-4 py-2 font-semibold text-white hover:bg-emerald-800">
									Adicionar projeto
								</button>
						</form>
							<input
								type="search"
								value={pesquisa}
								onChange={(evento) => setPesquisa(evento.target.value)}
								placeholder="Pesquisar por nome"
								className="mt-4 w-full rounded-lg border border-slate-300 px-3 py-2"
						/>
							<div className="mt-4 flex flex-wrap gap-2">
								{[
									{ valor: 'todos' as const, texto: 'Todos' },
									{ valor: 'concluidos' as const, texto: 'Concluídos' },
									{ valor: 'emCurso' as const, texto: 'Em curso' },
								].map((botao) => (
									<button
										key={botao.valor}
										type="button"
										onClick={() => setFiltro(botao.valor)}
										className={filtro === botao.valor
											? 'rounded-lg bg-slate-700 px-4 py-2 text-sm font-semibold text-white'
											: 'rounded-lg bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-300'}
									>
										{botao.texto}
									</button>
								))}
							</div>
							<div className="mt-4 grid gap-4">
								{visiveis.length > 0 ? visiveis.map((projecto) => (
									<CartaoProjecto key={projecto.id} projecto={projecto} alternar={alternar} remover={remover} />
								)) : <p className="text-slate-600">Não existem projetos para mostrar.</p>}
							</div>
						</>
					)}
				</section>

				<button
					type="button"
					onClick={() => navigate(-1)}
					className="mt-8 rounded-lg bg-slate-700 px-5 py-3 font-semibold text-white hover:bg-slate-800"
				>
					Voltar
				</button>
			</div>
		</main>
	)
}

export default PerfilPage