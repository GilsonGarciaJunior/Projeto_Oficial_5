import styled from 'styled-components'
import cores from '../../styles/variaveis'

export const PFP = styled.img`
  max-width: 120px;
  max-height: 120px;
  border-radius: 4px;
  padding-bottom: 4px;
`

export const BTNConfirm = styled.button`
  width: 100px;
  height: 20px;
  background-color: ${cores.verde};
  border: none;
  border-radius: 4px;
  color: ${cores.branco};
  cursor: pointer;
  font-weight: bold;
`

export const ContatsBody = styled.li`
  display: grid;
  background-color: ${cores.cinza};
  padding: 10px;
  place-items: center;
  border-radius: 14px;

  textarea {
    resize: none;
    border: none;
    background-color: rgba(0, 0, 0, 0);
    padding-left: 4px;
    font-size: inherit;
    font-weight: bold;
  }

  button {
    margin-top: 4px;
    margin-right: 4px;
  }
`

export const DivContats = styled.div`
  display: flex;
`

export const ContainerContats = styled.div`
  background-color: ${cores.cinzaEscuro};
  padding: 6px;
  border-radius: 8px;
`

export const BTNRemove = styled.button`
  width: 100px;
  height: 20px;
  background-color: ${cores.vermelho};
  border: none;
  border-radius: 4px;
  color: ${cores.branco};
  cursor: pointer;
  font-weight: bold;
`
