import { useSelector } from 'react-redux'
import { Contatos } from '../../pages/Contatos'
import { ListaContainer } from './styles'
import { type RootState } from '../../store'

function ListaContato() {
  const { itens } = useSelector((state: RootState) => state.contatos)

  return (
    <>
      <ListaContainer>
        {itens.map((c) => (
          <Contatos key={c.id} contato={c} />
        ))}
      </ListaContainer>
    </>
  )
}

export default ListaContato
