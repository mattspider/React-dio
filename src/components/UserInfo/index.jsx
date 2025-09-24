import React from 'react'

import { UserContainer, NameText, Progress, UserPicture} from './styles.js';

const UserInfo = ({nome,image, percentual}) => {
  return (
    <UserContainer>
        <UserPicture src={image} />
        <div>
            <NameText>{nome}</NameText>
            <Progress percentual={percentual} />
        </div>
    </UserContainer>
  )
}

export { UserInfo }