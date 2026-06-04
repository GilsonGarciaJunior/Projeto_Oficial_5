import { type ReactNode } from 'react'
import { BTNAdd } from './styles'

interface Props {
  children: ReactNode
  to: string
}

const BotaoAdicionar = ({ children, to }: Props) => {
  return <BTNAdd to={to}>{children}</BTNAdd>
}

export default BotaoAdicionar
