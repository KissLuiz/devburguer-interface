import styled from "styled-components";
import BackgroundCardapio from '../../assets/background-cardapio.svg'
import Background from '../../assets/background-login.svg'
import { Link } from "react-router-dom";

export const Container = styled.div `
    width: 100%;
    min-height: 100vh;
    background-color: ${props => props.theme.black};
    background: linear-gradient(rgba(255,255,255, 0.6), rgba(255,255,255,0.6)),url('${Background}');
    height: 100%;
`

export const Banner = styled.div `
    display: flex;
    justify-content: center;
    align-items: center;
    height: 500px;
    position: relative;

    background: url('${BackgroundCardapio}') no-repeat;
    background-color: ${props => props.theme.mainBlack};
    background-position: center;
    background-size: cover;

    h1 {
        font-family: 'Road Rage', sans-serif;
        font-size: 80px;
        line-height: 65px;
        color: #fff;
        position: absolute;

        right: 20%;
        top: 30%;

        span {
            display: block;
            color: #fff;
            font-size: 20px;
        }
    }
`

export const CategoryMenu = styled.div `
    display: flex;
    justify-content: center;
    gap: 50px;
    margin-top: 50px;
`

export const CategoryButton = styled(Link) `
    text-decoration: none;
    color: ${props => props.$isActiveCategory ? props => props.theme.purple : '#8d8d8d'};
    cursor: pointer;
    background: none;
    font-size: 24px;
    font-weight: 500;
    padding-bottom: 5px;
    line-height: 20px;
    border: none;
    border-bottom: ${props => props.$isActiveCategory && `2px solid ${props => props.theme.purple}`};

`

export const ProductsContainer = styled.div `
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    padding: 40px;
    justify-content: center;
    gap: 60px;
    max-width: 1280px;
    margin: 50px auto 0;
`

export const BackButton = styled(Link) `
    text-decoration: none;
    color: #fff;
    background-color: ${props => props.theme.purple};;
    border-radius: 10px;
    height: 50px;
    width: 100px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    font-weight: bold;
`

// export const Container = styled. ``