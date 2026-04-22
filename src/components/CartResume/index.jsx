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

    const [productsPrice, setProductsPrice] = useState(0);
    const [deliveryTax] = useState(500);

    const [couponCode, setCouponCode] = useState("");
    const [appliedCoupon, setAppliedCoupon] = useState(null);
    const [discount, setDiscount] = useState(0);
    const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);

    const { cartProducts } = useCart();

    useEffect(() => {
        const total = cartProducts.reduce((acc, current) => {
            return acc + current.price * current.quantity;
        }, 0);

        setProductsPrice(total);
        setAppliedCoupon(null);
        setDiscount(0);
    }, [cartProducts]);

    const subtotal = productsPrice + deliveryTax;
    const totalWithDiscount = Math.max(subtotal - discount, 0);

    const handleApplyCoupon = async () => {
        if (!couponCode.trim()) {
            toast.error("Digite um cupom");
            return;
        }

        try {
            setIsApplyingCoupon(true);

            const { data } = await api.post("/coupons/validate", {
                code: couponCode.trim().toUpperCase(),
                subtotal,
            });

            setAppliedCoupon(data.coupon);
            setDiscount(data.discount);

            toast.success("Cupom aplicado com sucesso");
        } catch (err) {
            setAppliedCoupon(null);
            setDiscount(0);

            toast.error(
                err?.response?.data?.error || "Erro ao validar cupom"
            );
        } finally {
            setIsApplyingCoupon(false);
        }
    };

    const submitOrder = async () => {
        const products = cartProducts.map((product) => {
            return {
                id: product.id,
                quantity: product.quantity,
                price: product.price,
            };
        });

        try {
            const { data } = await api.post("/create-payment-intent", {
                products,
                deliveryTax,
                coupon_code: appliedCoupon?.code || null,
            });

            navigate("/checkout", {
                state: {
                    ...data,
                    coupon: appliedCoupon,
                    discount,
                    subtotal,
                    total: totalWithDiscount,
                    deliveryTax,
                },
            });
        } catch (err) {
            toast.error("Erro, tente novamente mais tarde", {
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
    };

    return (
        <div>
            <Container>
                <div className="container-top">
                    <h2 className="title">Resumo do Pedido</h2>

                    <p className="itens">Itens</p>
                    <p className="itens-price">{formatPrice(productsPrice)}</p>

                    <p className="delivery-tax">Taxa de Entrega</p>
                    <p className="delivery-tax-price">{formatPrice(deliveryTax)}</p>

                    {discount > 0 && (
                        <>
                            <p className="discount">Desconto</p>
                            <p className="discount-price">- {formatPrice(discount)}</p>
                        </>
                    )}

                    <div className="coupon-container">
                        <p className="coupon-label">Cupom</p>

                        <div className="coupon-actions">
                            <input
                                type="text"
                                value={couponCode}
                                onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                                placeholder="Digite seu cupom"
                                className="coupon-input"
                            />

                            <button
                                type="button"
                                onClick={handleApplyCoupon}
                                disabled={isApplyingCoupon}
                                className="coupon-button"
                            >
                                {isApplyingCoupon ? "Aplicando..." : "Aplicar"}
                            </button>
                        </div>

                        {appliedCoupon && (
                            <p className="coupon-applied">
                                Cupom aplicado: <strong>{appliedCoupon.code}</strong>
                            </p>
                        )}
                    </div>
                </div>

                <div className="container-bottom">
                    <p>Total</p>
                    <p>{formatPrice(totalWithDiscount)}</p>
                </div>
            </Container>

            <Button onClick={submitOrder}>Finalizar Pedido</Button>
        </div>
    );
}