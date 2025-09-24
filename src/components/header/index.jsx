import React from 'react'
import { HeaderContainer } from './styles'
import logo from '../../assets/logo-dio.png'
import { Button } from '../button'
import { UserPicture } from './styles.js'
import {
    BuscarInputContainer,
    Menu,
    MenuRight,
    Row,
    Wrapper,
    Input, 
} from './styles'

const Header = ({autenticado}) =>{
  return (
    <Wrapper>
        <HeaderContainer>
            <Row>
                <img src={logo} alt="Logo da dio" />
                {autenticado ? (
                    <>
                        <BuscarInputContainer>
                            <Input placeholder='Buscar...'/>
                        </BuscarInputContainer>
                        <Menu>Live code</Menu>
                        <Menu>Global</Menu>
                    </>
                ): null}
            </Row>
            <Row>
                {autenticado ? (
                    <UserPicture src="https://avatars.githubusercontent.com/u/88692946?=v4"/>
                ) : (
                    <>
                        <MenuRight href="#">Home</MenuRight>
                        <Button title="Entrar"></Button>
                        <Button title="Cadastrar"></Button>
                    </>
                )
                }
            </Row>
        </HeaderContainer>
    </Wrapper>
  )
}

export { Header }