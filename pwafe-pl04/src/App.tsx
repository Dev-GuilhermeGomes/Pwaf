import CartaoPerfil from './components/cartaoperfil'
import CartaoProjecto from './components/CartaoProjecto'
import PerfilPage from './pages/PerfilPage'
import { Route, Routes } from 'react-router-dom'
import type { Perfil, Projecto } from './types'
import ProjectoPage from './pages/Projetospage'
import { obterProjectos } from './services/api'
import { useEffect, useState } from 'react'

const perfil: Perfil = {
  nome: 'Guilherme Gomes',
  curso: 'Desenvolvimento de Software',
  ano: 2,
  cidade: 'Porto',
  interesses: ['React', 'React', 'React', 'React'],
  procuraEstagio: false
}

function App() {
  const [contador, setContador] = useState(0)
  const [dados, setDados] = useState<Projecto[]>([])
  const [aCarregar, setACarregar] = useState(true)
  const [erro, setErro] = useState<string | null>(null)

  useEffect(() => {
    const controlador = new AbortController()

    async function carregarProjectos() {
      try {
        const projectos = await obterProjectos(controlador.signal)
        setDados(projectos)
      } catch (erroApi) {
        if (controlador.signal.aborted) return
        setErro(erroApi instanceof Error ? erroApi.message : 'Erro inesperado ao carregar projetos.')
      } finally {
        if (!controlador.signal.aborted) setACarregar(false)
      }
    }

    void carregarProjectos()

    return () => {
      controlador.abort()
    }
  }, [])

  return (
    <Routes>
      <Route path="/" element={
        <main className="min-h-screen bg-slate-100 px-4 py-8 text-left">
          <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
            <section className="flex flex-col gap-3">
              <h1 className="text-xl font-bold text-slate-900">Perfil</h1>
              <div className="flex items-center gap-3">
                <span className="text-sm text-slate-700">Contador: {contador}</span>
                <button
                  type="button"
                  onClick={() => setContador(contador + 1)}
                  className="rounded-lg bg-slate-700 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
                >
                  Incrementar
                </button>
              </div>
              <div className="flex flex-row">
                <CartaoPerfil perfil={perfil} />
              </div>
            </section>

            <section className="flex flex-col gap-3">
              <h2 className="text-xl font-bold text-slate-900">Projetos</h2>
              {aCarregar ? (
                <p role="status" className="text-slate-600">A carregar projetos...</p>
              ) : erro ? (
                <p role="alert" className="text-red-700">Não foi possível carregar os projetos: {erro}</p>
              ) : (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {dados.map((projecto) => (
                    <CartaoProjecto key={projecto.id} projecto={projecto} />
                  ))}
                </div>
              )}
            </section>

          </div>
        </main>
      } />
      <Route path="/perfil" element={
        <PerfilPage perfil={perfil} dados={dados} onDadosChange={setDados} aCarregar={aCarregar} erro={erro} />
      } />
      <Route path="/projeto/:id" element={
        <ProjectoPage projectos={dados} aCarregar={aCarregar} erro={erro} />
      } />
    </Routes>
  )
}
export default App
