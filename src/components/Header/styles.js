import { Link } from "react-router-dom";
import styled from "styled-components";

export const Container = styled.div`
    background-color: ${props => props.theme.mainBlack};
    width: 100%;
    height: 72px;
`
export const Content = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;

    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
`

export const Navigation = styled.nav`
    display: flex;
    justify-content: center;
    align-items: center;
    height: 72px;

    div {
        margin-left: 56px;
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 20px;

        hr {
            height: 24px;
            border: 1px solid ${props => props.theme.black};
        }
    }

`

export const HeaderLink = styled(Link)`
    color: ${props => props.$isActive ? props => props.theme.purple : props => props.theme.white};
    text-decoration: none;
    font-size: 16px;
    font-weight: 600;
    transition: color 0.3s ease-in-out;

    &:hover {
        color: ${props => props.theme.purple};
    }
`

export const Options = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 48px;
`

export const Profile = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 12px;

    p {
        color: ${props => props.theme.white};
        font-weight: 300;
        line-height: 90%;

        span {
            font-weight: 600;
            color: ${props => props.theme.purple};
        }
    }
`

export const LinkContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 10px;
    margin-right: 56px;
`

export const Logout = styled.button`
    color: ${props => props.theme.darkRed};
    text-decoration: none;
    font-weight: 700;
    background: none;
    border: none;
    cursor: pointer;

`


// export const Container = styled.div``