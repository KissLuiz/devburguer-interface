import styled from "styled-components";

export const Container = styled.main`
    background-color: ${props => props.theme.white};
    border-radius: 20px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    margin-bottom: 20px;

    * {
        color: ${props => props.theme.black};
        font-weight: 500;
    }

    .container-top {
        display: grid;
        grid-gap: 10px 20%;
        grid-template-areas: 
        'title title'
        'itens itens-price'
        'delivery-tax delivery-tax-price'
    }

    .title {
        grid-area: title;
        font-size: 20px;
        font-weight: 700;
        margin-bottom: 20px;

        background-color: ${props => props.theme.black};
        color: ${props => props.theme.white};
        width: 100%;
        padding: 15px;
        text-align: center;
        border-top-right-radius: 20px;
        border-top-left-radius: 20px;

    }

    .itens {
        grid-area: itens;
        padding-left: 20px;
    }

    .itens-price {
        grid-area: itens-price;
        padding-right: 20px;
    }

    .delivery-tax {
        grid-area: delivery-tax;
        padding-left: 20px;
    }

    .delivery-tax-price {
        grid-area: delivery-tax-price;
        padding-right: 20px;
    }

    .container-bottom {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 20px;
        font-weight: 700;
        margin-top: 24px;
        padding: 20px;

        * {
        font-weight: 700;
        }
    }

`