import styled from "styled-components";

export const Container = styled.main`
  background-color: ${(props) => props.theme.white};
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  margin-bottom: 20px;
  overflow: hidden;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);

  * {
    box-sizing: border-box;
  }

  .container-top {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 14px 20px;
    grid-template-areas:
      "title title"
      "itens itens-price"
      "delivery-tax delivery-tax-price"
      "discount discount-price"
      "coupon coupon";
    padding-bottom: 8px;
  }

  .title {
    grid-area: title;
    font-size: 20px;
    font-weight: 700;
    background-color: ${(props) => props.theme.black};
    color: ${(props) => props.theme.white};
    width: 100%;
    padding: 15px;
    text-align: center;
    margin: 0 0 8px 0;
  }

  .itens,
  .delivery-tax,
  .discount {
    padding-left: 20px;
    font-size: 18px;
    font-weight: 500;
    color: ${(props) => props.theme.black};
    margin: 0;
  }

  .itens-price,
  .delivery-tax-price,
  .discount-price {
    padding-right: 20px;
    text-align: right;
    font-size: 18px;
    font-weight: 500;
    color: ${(props) => props.theme.black};
    margin: 0;
  }

  .itens {
    grid-area: itens;
  }

  .itens-price {
    grid-area: itens-price;
  }

  .delivery-tax {
    grid-area: delivery-tax;
  }

  .delivery-tax-price {
    grid-area: delivery-tax-price;
  }

  .discount {
    grid-area: discount;
    color: #14833b;
    font-weight: 700;
  }

  .discount-price {
    grid-area: discount-price;
    color: #14833b;
    font-weight: 700;
  }

  .coupon-container {
    grid-area: coupon;
    padding: 8px 20px 0 20px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .coupon-label {
    font-size: 18px;
    font-weight: 700;
    color: ${(props) => props.theme.black};
    margin: 0;
  }

  .coupon-actions {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .coupon-input {
    flex: 1;
    height: 40px;
    border: 1px solid #d7d7d7;
    border-radius: 10px;
    padding: 0 12px;
    font-size: 15px;
    outline: none;
    color: ${(props) => props.theme.black};
    background: #fff;

    &:focus {
      border-color: ${(props) => props.theme.blue};
      box-shadow: 0 0 0 3px rgba(151, 88, 166, 0.12);
    }

    &::placeholder {
      color: #999;
    }
  }

  .coupon-button {
    height: 40px;
    min-width: 96px;
    border: none;
    border-radius: 10px;
    padding: 0 16px;
    cursor: pointer;
    font-size: 15px;
    font-weight: 700;
    background-color: ${(props) => props.theme.blue};
    color: ${(props) => props.theme.white};
    transition: 0.2s;

    &:hover {
      filter: brightness(0.95);
    }

    &:disabled {
      opacity: 0.7;
      cursor: not-allowed;
    }
  }

  .coupon-applied {
    margin: 0;
    font-size: 15px;
    font-weight: 600;
    color: #14833b;

    strong {
      color: #14833b;
    }
  }

  .container-bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 18px 20px 20px 20px;
    margin-top: 18px;
    border-top: 1px solid #ececec;

    p {
      margin: 0;
      font-size: 20px;
      font-weight: 700;
      color: ${(props) => props.theme.black};
    }
  }

  @media (max-width: 768px) {
    .container-top {
      gap: 12px;
    }

    .itens,
    .delivery-tax,
    .discount,
    .itens-price,
    .delivery-tax-price,
    .discount-price,
    .coupon-label {
      font-size: 16px;
    }

    .coupon-actions {
      flex-direction: column;
      align-items: stretch;
    }

    .coupon-button {
      width: 100%;
    }

    .container-bottom p {
      font-size: 18px;
    }
  }
`;