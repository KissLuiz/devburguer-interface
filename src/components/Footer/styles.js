import styled from "styled-components";

export const Container = styled.div`
    background-color: #${props => props.theme.darkPurple};;
    height: 50px;
    width: 100vw;

    p {
        color: ${props => props.theme.white};
        font-size: 14px;
        text-align: center;
        line-height: 50px;
    }
`
