import { BrowserRouter, Route, Routes } from 'react-router-dom'
import BotaoAdicionar from './components/BotaoAdicionar'
import ListaContatos from './components/ListaContatos'
import { Container, EstiloGlobal } from './styles'
import NovoContato from './pages/NovoContato'

function App() {
  return (
    <BrowserRouter>
      <EstiloGlobal />
      <Container>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <h1>Lista de Contatos</h1>
                <ListaContatos />
                <BotaoAdicionar to="/novo">+</BotaoAdicionar>
              </>
            }
          />
          <Route path="/novo" element={<NovoContato />} />
        </Routes>
      </Container>
    </BrowserRouter>
  )
}

export default App
