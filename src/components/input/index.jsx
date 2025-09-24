import React from 'react'
import {IconContainer, InputContainer, InputText} from './styles.js'

const Input = ({leftIcon, name, control, ...rest}) => {
 return (
    <InputContainer>
        {leftIcon ? (<IconContainer>{leftIcon}</IconContainer>) : null}
        <InputText {...rest} />
    </InputContainer>
 )
}

export { Input }
