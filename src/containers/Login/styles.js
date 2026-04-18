import styled from "styled-components";
import Background from '../../assets/background1.jpg'
import BackgroundLogin from '../../assets/background-login.svg'
import { Link as ReactLink} from "react-router-dom";

export const Container = styled.div `
    display: flex;
    height: 100vh;
    width: 100vw;
`

export const LeftContainer = styled.div `
    background: url('${Background}');
    background-size: cover;
    background-position: center;

    height: 100%;
    width: 100%;
    max-width: 50%;

    display: flex;
    align-items: center;
    justify-content: center;

    img {
        width: 80%;
    }
`

export const RightContainer = styled.div `
    max-width: 50%;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;

    background: url('${BackgroundLogin}');
    background-position: center;
    background-color: #1e1e1e;

    p {
        color: #fff;
        font-size: 18px;
        font-weight: 800px;

        a {
            cursor: pointer;
            text-decoration: underline;

        }
    }
`

export const Title = styled.h2 `
    color: #ffffff;
    font-family: 'Road Rage', sans-serif;
    font-weight: 400;
    font-size: 40px;
    line-height: 100%;
    text-align: center;

    span {
        font-family: 'Road Rage',sans-serif;
        color: ${props => props.theme.purple};;
    }
`

export const Form = styled.form `
    display:flex;
    flex-direction: column;
    gap: 20px;
    padding: 20px;
    width: 100%;
    max-width: 400px;


`

export const InputContainer = styled.div `
    display: flex;
    flex-direction: column;
    gap: 5px;
    width: 100%;

    input {
        width: 100%;
        border: none;
        height: 52px;
        border-radius: 5px;
        padding: 16px;
        font-size: 16px
    }

    label {
        font-size: 18px;
        font-weight: 600;
        color: #FFFFFF
    }

    p {
        font-size: 14px;
        line-height: 80%;
        color: #cf3457;
        font-weight: 600;
        height: 10px;
    }

`

export const Link = styled(ReactLink) `
    text-decoration: none;
    color: #fff;
`

// export const Container = styled.div ``

// export const Container = styled.div ``

// export const Container = styled.div ``

// export const Container = styled.div ``