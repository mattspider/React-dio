import React from 'react'
import { Card } from '../../components/card';
import { UserInfo } from '../../components/UserInfo';

import { Header } from '../../components/header';

import { FeedContainer, Column, Title, TitleHighlight } from './styles';

const Feed = () => {
  return (
    <>
        <Header autenticado={true}/>
        <FeedContainer>
            <Column flex={3}>
                <Title>Feed</Title>
                <Card />
                <Card />
                <Card />
                <Card />
                <Card />
                <Card />
                <Card />
                <Card />
                <Card />
                <Card />
            </Column>
            <Column flex={1}>
              <TitleHighlight> # RANKING 5 TOP DA SEMANA </TitleHighlight>
                <UserInfo nome="Matheus de Oliveira Soares" image="https://avatars.githubusercontent.com/u/88692946" percentual={25}/>
                <UserInfo nome="Matheus de Oliveira Soares" image="https://avatars.githubusercontent.com/u/88692946" percentual={65}/>
                <UserInfo nome="Matheus de Oliveira Soares" image="https://avatars.githubusercontent.com/u/88692946" percentual={45}/>
                <UserInfo nome="Matheus de Oliveira Soares" image="https://avatars.githubusercontent.com/u/88692946" percentual={72}/>
            </Column>
        </FeedContainer>
    </>
  )
}

export { Feed }; 