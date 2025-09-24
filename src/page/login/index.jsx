import { Button } from '../../components/button'
import { Header } from '../../components/header'
import { Input } from '../../components/input'
import { useNavigate  } from "react-router-dom";
import { Column, LoginContainer, CriarText, EsqueciText, Row, Title, 
    TitleLogin, Wrapper,
    SubTitleLogin
 } from './styles'
import {MdEmail, MdLock} from 'react-icons/md'


const Login = () => {

    const navigate = useNavigate()

    const HandleClickSignIn = () => {
        navigate(`/feed`)
    }

  return (<>
      <Header />
        <LoginContainer>
            <Column>
                <Title>
                   A plataforma para você aprender com experts, dominar as principais tecnologias
                   e entrar mais rápido nas empresas mais desejadas.
                </Title>
            </Column>
            <Column>
            <Wrapper>   
                <TitleLogin>Faça seu cadastro</TitleLogin>
                <SubTitleLogin>Faça seu login e make the change._</SubTitleLogin>
                <form>
                    <Input placeholder="E-mail" leftIcon={<MdEmail />} name="email"/>
                    <Input type="password" placeholder="Senha" leftIcon={<MdLock />} name="senha"/>
                    <Button title="entrar" variant="secondary" type="submit" onClick={HandleClickSignIn}></Button>
                </form>
                <Row>
                    <EsqueciText>Esqueci minha senha</EsqueciText>
                    <CriarText>Criar conta</CriarText>
                </Row>
            </Wrapper>
                <Input placeholder="email"/>
            </Column>
        </LoginContainer>
    </>)
}

export { Login }