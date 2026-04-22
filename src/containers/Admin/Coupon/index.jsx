import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { api } from "../../../services/api";

import {
    Container,
    Content,
    Header,
    Title,
    Subtitle,
    NewCouponButton,
    TableContainer,
    Table,
    StatusBadge,
    Actions,
    DeleteButton,
    EmptyMessage,
} from "./styles";

function formatMoney(value) {
    return `R$ ${(Number(value || 0) / 100).toFixed(2).replace(".", ",")}`;
}

function formatDate(date) {
    if (!date) return "-";

    return new Date(date).toLocaleString("pt-BR");
}

export function Coupons() {
    const [coupons, setCoupons] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const navigate = useNavigate();

    async function loadCoupons() {
        try {
            setIsLoading(true);

            const { data } = await api.get("/coupons");
            setCoupons(data);
        } catch (error) {
            toast.error("Erro ao carregar cupons");
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        loadCoupons();
    }, []);

    async function handleDeleteCoupon(id) {
        const confirmDelete = window.confirm(
            "Tem certeza que deseja excluir ou desativar este cupom?"
        );

        if (!confirmDelete) return;

        try {
            await api.delete(`/coupons/${id}`);

            toast.success("Cupom removido com sucesso");
            loadCoupons();
        } catch (error) {
            toast.error(
                error?.response?.data?.error ||
                error?.response?.data?.message ||
                "Erro ao remover cupom"
            );
        }
    }

    return (
        <Container>
            <Content>
                <Header>
                    <div>
                        <Title>Cupons</Title>
                        <Subtitle>Gerencie os cupons cadastrados no sistema</Subtitle>
                    </div>

                    <NewCouponButton onClick={() => navigate("/admin/novo-cupom")}>
                        Novo Cupom
                    </NewCouponButton>
                </Header>

                <TableContainer>
                    {isLoading ? (
                        <EmptyMessage>Carregando cupons...</EmptyMessage>
                    ) : coupons.length === 0 ? (
                        <EmptyMessage>Nenhum cupom cadastrado.</EmptyMessage>
                    ) : (
                        <Table>
                            <thead>
                                <tr>
                                    <th>Código</th>
                                    <th>Desconto</th>
                                    <th>Pedido mínimo</th>
                                    <th>Desconto máximo</th>
                                    <th>Usos</th>
                                    <th>Expira em</th>
                                    <th>Status</th>
                                    <th>Ações</th>
                                </tr>
                            </thead>

                            <tbody>
                                {coupons.map((coupon) => (
                                    <tr key={coupon.id}>
                                        <td>{coupon.code}</td>
                                        <td>{coupon.discount_value}%</td>
                                        <td>{formatMoney(coupon.minimum_order_value)}</td>
                                        <td>{formatMoney(coupon.max_discount_value)}</td>
                                        <td>
                                            {coupon.used_count} / {coupon.max_uses}
                                        </td>
                                        <td>{formatDate(coupon.expires_at)}</td>
                                        <td>
                                            <StatusBadge $active={coupon.is_active}>
                                                {coupon.is_active ? "Ativo" : "Inativo"}
                                            </StatusBadge>
                                        </td>
                                        <td>
                                            <Actions>
                                                <DeleteButton
                                                    type="button"
                                                    onClick={() => handleDeleteCoupon(coupon.id)}
                                                >
                                                    Excluir
                                                </DeleteButton>
                                            </Actions>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    )}
                </TableContainer>
            </Content>
        </Container>
    );
}