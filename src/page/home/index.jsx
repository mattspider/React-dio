//import { Link } from 'react-router-dom'
import { Button } from '../../components/button'
import bannerImage from '../../assets/banner.png'
import { Header } from '../../components/header'
import { useNavigate  } from "react-router-dom";
import { HomeContainer, Title, TitleHighlight, TextContent } from './styles'


const Home = () => {

    const navigate = useNavigate();

    const handleClickSignIn = () => {
        navigate('/login')
    }

  return (<>
      <Header />
        <HomeContainer>
            <div>
                <Title>
                    <TitleHighlight>
                        Implemente <br />
                    </TitleHighlight>
                    o seu futuro global agora!
                </Title>
                <TextContent>Domine as tecnologias utilizadas pelas empresas mais inovadoras do mundo e encare seu novo
                     desafio profissional, evoluindo em comunidade com os melhores experts.</TextContent>
                <Button title="Começar agora" variant="secondary" onClick={handleClickSignIn}/>
            </div>
            <div>
                <img src={bannerImage} alt="Imagem principal do site." />
            </div>
        </HomeContainer>
    </>)
}

export { Home }