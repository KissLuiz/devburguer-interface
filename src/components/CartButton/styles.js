import styled from "styled-components";

export const ContainerButton = styled.button `
    background-color: ${props => props.theme.blue};;
    width: 100%;
    height: 52px;
    border: 0;
    border-radius: 5px;
    font-size: 30px;
    color: ${props => props.theme.w};

    &:hover {
        background-color: ${props => props.theme.secondDarkblue};;
    }
`

// export const ContainerButton = styled.section ``

// export const ContainerButton = styled.section ``