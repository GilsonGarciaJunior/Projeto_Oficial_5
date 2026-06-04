import { useState } from 'react'
import { useDispatch } from 'react-redux'
import {
  BTNConfirm,
  BTNRemove,
  ContainerContats,
  ContatsBody,
  DivContats,
  PFP
} from './styles'
import { editarContato, removerContato } from '../../store/reducers/Contatos'

interface Contato {
  id: string
  nome: string
  tel: string
  email: string
}

interface ContatoProps {
  contato: Contato
}

export const Contatos: React.FC<ContatoProps> = ({ contato }) => {
  const dispatch = useDispatch()

  const [estaEditando, setEstaEditando] = useState(false)

  const [nomeEditado, setNomeEditado] = useState(contato.nome)
  const [telEditado, setTelEditado] = useState(contato.tel)
  const [emailEditado, setEmailEditado] = useState(contato.email)

  const abrirEdicao = () => {
    setNomeEditado(contato.nome)
    setTelEditado(contato.tel)
    setEmailEditado(contato.email)
    setEstaEditando(true)
  }

  const salvaEdicao = () => {
    dispatch(
      editarContato({
        id: contato.id,
        nome: nomeEditado,
        tel: telEditado,
        email: emailEditado
      })
    )

    setEstaEditando(false)
  }

  const cancelaEdicao = () => {
    setNomeEditado(contato.nome)
    setEmailEditado(contato.email)
    setTelEditado(contato.tel)
    setEstaEditando(false)
  }

  const removeContato = () => {
    if (window.confirm('Deseja realmente excluir este contato?')) {
      dispatch(removerContato(contato.id))
    }
  }

  return (
    <ContatsBody>
      <PFP src="https://png.pngtree.com/png-vector/20250512/ourmid/pngtree-default-avatar-profile-icon-gray-placeholder-vector-png-image_16213764.png" />
      <ContainerContats>
        <DivContats>
          <label>Nome Completo:</label>
          <textarea
            disabled={!estaEditando}
            value={estaEditando ? nomeEditado : contato.nome}
            onChange={(e) => setNomeEditado(e.target.value)}
          />
        </DivContats>
        <DivContats>
          <label>Telefone:</label>
          <textarea
            disabled={!estaEditando}
            value={estaEditando ? telEditado : contato.tel}
            onChange={(e) => setTelEditado(e.target.value)}
          />
        </DivContats>
        <DivContats>
          <label>Email:</label>
          <textarea
            disabled={!estaEditando}
            value={estaEditando ? emailEditado : contato.email}
            onChange={(e) => setEmailEditado(e.target.value)}
          />
        </DivContats>
      </ContainerContats>
      <DivContats>
        {estaEditando ? (
          <>
            <BTNConfirm onClick={salvaEdicao}>Salvar</BTNConfirm>
            <BTNRemove onClick={cancelaEdicao}>Cancelar</BTNRemove>
          </>
        ) : (
          <>
            <BTNConfirm onClick={abrirEdicao}>Editar</BTNConfirm>
            <BTNRemove onClick={removeContato}>Remover</BTNRemove>
          </>
        )}
      </DivContats>
    </ContatsBody>
  )
}
