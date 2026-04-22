import { useState } from "react";
import { toast } from "react-toastify";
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
} from "./styles";

export function NewCoupon() {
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

    function handleChange(event) {
        const { name, value, type, checked } = event.target;

        setFormData((prevState) => ({
            ...prevState,
            [name]: type === "checkbox" ? checked : value,
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();

        try {
            setIsLoading(true);

            await api.post("/coupons", {
                code: formData.code.trim().toUpperCase(),
                discount_value: Number(formData.discount_value),
                minimum_order_value: Math.round(Number(formData.minimum_order_value) * 100),
                max_discount_value: Math.round(Number(formData.max_discount_value) * 100),
                max_uses: Number(formData.max_uses),
                expires_at: formData.expires_at,
                is_active: formData.is_active,
            });

            toast.success("Cupom criado com sucesso");

            setFormData({
                code: "",
                discount_value: "",
                minimum_order_value: "",
                max_discount_value: "",
                max_uses: "",
                expires_at: "",
                is_active: true,
            });
        } catch (error) {
            toast.error(
                error?.response?.data?.error ||
                error?.response?.data?.message ||
                "Erro ao criar cupom"
            );
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <Container>
            <Content>
                <Title>Novo Cupom</Title>
                <Subtitle>Crie cupons percentuais para aplicar no checkout</Subtitle>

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
                        {isLoading ? "Criando cupom..." : "Criar Cupom"}
                    </SubmitButton>
                </Form>
            </Content>
        </Container>
    );
}