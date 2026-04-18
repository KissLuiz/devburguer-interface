import { toast } from "react-toastify";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useCart } from "../../hooks/CartContext";
import { api } from "../../services/api";
import { formatPrice } from "../../utils/formatPrice.js";

import { Button } from "../Button";
import { Container } from "./styles";

export function CartResume() {
    const navigate = useNavigate();
    const [finalPrice, setFinalPrice] = useState(0);
    const [deliveryTax] = useState(500);

    const { cartProducts, clearCart } = useCart();

    useEffect(() => {
        const total = cartProducts.reduce((acc, current) => {
            return acc + current.price * current.quantity;
        }, 0);
        setFinalPrice(total);
    }, [cartProducts]);

    const submitOrder = async () => {
        const products = cartProducts.map((product) => {
            return {id: product.id, quantity: product.quantity, price: product.price, deliveryTax: deliveryTax}
        });

        try {
            const {data} = await api.post('/create-payment-intent', {products})

            navigate('/checkout', {
                state: data,
            })
        } catch(err) {
            toast.error('Erro, tente novamente mais tarde', {
            position: "top-left",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
            });
        }
    }

    return (
        <div>
            <Container>
                <div className="container-top">
                    <h2 className="title">Resumo do Pedido</h2>
                    <p className="itens">Itens</p>
                    <p className="itens-price">{formatPrice(finalPrice)}</p>
                    <p className="delivery-tax">Taxa de Entrega</p>
                    <p className="delivery-tax-price">{formatPrice(deliveryTax)}</p>
                </div>
                <div className="container-bottom">
                    <p>Total</p>
                    <p>{formatPrice(finalPrice + deliveryTax)}</p>
                </div>

            </Container>
            <Button onClick={submitOrder}>Finalizar Pedido</Button>
        </div>
    )
}