import styled from "styled-components";
import texture from "../../assets/background1.jpg";
import background from "../../assets/background-login.svg";

export const Container = styled.div`
    width: 100vw;
    background-color: ${props => props.theme.black};
    background: linear-gradient(rgba(255,255,255, 0.5), rgba(255,255,255, 0.5)), url(${background}) no-repeat;
    background-size: cover;
    background-position: center;
    min-height: 100vh;

`

export const Banner = styled.div`
    background: url(${texture}) no-repeat center;
    background-size: cover;
    background-position: center;
    background-color: ${props => props.theme.mainBlack};

    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    height: 180px;

    img {
        height: 130px;
    }
`

export const Title = styled.div`
    font-size: 32px;
    font-weight: 800;
    padding-bottom: 20px;
    color: ${props => props.theme.orange};
    text-align: center;
    position: relative;

    &::after {
        position: absolute;
        bottom: 0px;
        left: calc(50% - 28px);
        content: "";
        width: 56px;
        height: 4px;
        background-color: ${props => props.theme.orange};
    }
`

export const Content = styled.div`
    display: grid;
    grid-template-columns: 1fr 30%;

    width: 100%;
    max-width: 1200px;
    padding: 40px;
    gap: 40px;
    margin: 0 auto;
`

// export const CartResume = styled.div`
//     background: #fff;
//     border-radius: 16px;
//     padding: 24px;
//     box-shadow: 0 8px 24px rgba(0, 0, 0, 0.04);
// `

// export const Container = styled.div``