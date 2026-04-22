import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";

import { api } from "../../../services/api";

import {
    Container,
    Content,
    Form,
    InputGroup,
    Label,
    Input,
    Row,
    CheckboxContainer,
    SubmitButton,
    Title,
    Subtitle,
    BackButton,
} from "./styles";

function formatDateToInput(dateString) {
    if (!dateString) return "";

    const date = new Date(dateString);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");

    return `${year}-${month}-${day}T${hours}:${minutes}`;
}

export function EditCoupon() {
    const [formData, setFormData] = useState({
        code: "",
        discount_value: "",
        minimum_order_value: "",
        max_discount_value: "",
        max_uses: "",
        expires_at: "",
        is_active: true,
    });

    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(true);

    const navigate = useNavigate();
    const { id } = useParams();

    function handleChange(event) {
        const { name, value, type, checked } = event.target;

        setFormData((prevState) => ({
            ...prevState,
            [name]: type === "checkbox" ? checked : value,
        }));
    }

    async function loadCoupon() {
        try {
            setIsFetching(true);

            const { data } = await api.get("/coupons");

            const coupon = data.find((item) => String(item.id) === String(id));

            if (!coupon) {
                toast.error("Cupom não encontrado");
                navigate("/admin/cupons");
                return;
            }

            setFormData({
                code: coupon.code || "",
                discount_value: coupon.discount_value || "",
                minimum_order_value: ((coupon.minimum_order_value || 0) / 100).toFixed(2),
                max_discount_value: ((coupon.max_discount_value || 0) / 100).toFixed(2),
                max_uses: coupon.max_uses || "",
                expires_at: formatDateToInput(coupon.expires_at),
                is_active: coupon.is_active,
            });
        } catch (error) {
            toast.error("Erro ao carregar cupom");
        } finally {
            setIsFetching(false);
        }
    }

    useEffect(() => {
        loadCoupon();
    }, [id]);

    async function handleSubmit(event) {
        event.preventDefault();

        try {
            setIsLoading(true);

            await api.put(`/coupons/${id}`, {
                code: formData.code.trim().toUpperCase(),
                discount_value: Number(formData.discount_value),
                minimum_order_value: Math.round(Number(formData.minimum_order_value) * 100),
                max_discount_value: Math.round(Number(formData.max_discount_value) * 100),
                max_uses: Number(formData.max_uses),
                expires_at: formData.expires_at,
                is_active: formData.is_active,
            });

            toast.success("Cupom atualizado com sucesso");
            navigate("/admin/cupons");
        } catch (error) {
            toast.error(
                error?.response?.data?.error ||
                error?.response?.data?.message ||
                "Erro ao atualizar cupom"
            );
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <Container>
            <Content>
                <BackButton type="button" onClick={() => navigate("/admin/cupons")}>
                    Voltar
                </BackButton>

                <Title>Editar Cupom</Title>
                <Subtitle>Atualize as informações do cupom</Subtitle>

                {isFetching ? (
                    <p>Carregando cupom...</p>
                ) : (
                    <Form onSubmit={handleSubmit}>
                        <InputGroup>
                            <Label>Código do Cupom</Label>
                            <Input
                                type="text"
                                name="code"
                                placeholder="Ex: BEMVINDO10"
                                value={formData.code}
                                onChange={handleChange}
                            />
                        </InputGroup>

                        <Row>
                            <InputGroup>
                                <Label>Desconto (%)</Label>
                                <Input
                                    type="number"
                                    name="discount_value"
                                    placeholder="Ex: 10"
                                    value={formData.discount_value}
                                    onChange={handleChange}
                                />
                            </InputGroup>

                            <InputGroup>
                                <Label>Usos Máximos</Label>
                                <Input
                                    type="number"
                                    name="max_uses"
                                    placeholder="Ex: 100"
                                    value={formData.max_uses}
                                    onChange={handleChange}
                                />
                            </InputGroup>
                        </Row>

                        <Row>
                            <InputGroup>
                                <Label>Pedido Mínimo (R$)</Label>
                                <Input
                                    type="number"
                                    step="0.01"
                                    name="minimum_order_value"
                                    placeholder="Ex: 50.00"
                                    value={formData.minimum_order_value}
                                    onChange={handleChange}
                                />
                            </InputGroup>

                            <InputGroup>
                                <Label>Desconto Máximo (R$)</Label>
                                <Input
                                    type="number"
                                    step="0.01"
                                    name="max_discount_value"
                                    placeholder="Ex: 30.00"
                                    value={formData.max_discount_value}
                                    onChange={handleChange}
                                />
                            </InputGroup>
                        </Row>

                        <Row>
                            <InputGroup>
                                <Label>Data de Expiração</Label>
                                <Input
                                    type="datetime-local"
                                    name="expires_at"
                                    value={formData.expires_at}
                                    onChange={handleChange}
                                />
                            </InputGroup>

                            <CheckboxContainer>
                                <Label>Ativo</Label>
                                <input
                                    type="checkbox"
                                    name="is_active"
                                    checked={formData.is_active}
                                    onChange={handleChange}
                                />
                            </CheckboxContainer>
                        </Row>

                        <SubmitButton type="submit" disabled={isLoading}>
                            {isLoading ? "Salvando..." : "Salvar Alterações"}
                        </SubmitButton>
                    </Form>
                )}
            </Content>
        </Container>
    );
}