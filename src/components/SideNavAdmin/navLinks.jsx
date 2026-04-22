import { ListIcon, ListPlusIcon, ReceiptIcon } from "@phosphor-icons/react";


export const navLinks = [

    {
        id: 1,
        label: 'Pedidos',
        path: '/admin/pedidos',
        icon: <ReceiptIcon />
    },
    {
        id: 2,
        label: 'Produtos',
        path: '/admin/produtos',
        icon: <ListIcon />
    },
    {
        id: 3,
        label: 'Adicionar Produto',
        path: '/admin/novo-produto',
        icon: <ListPlusIcon />
    },
    {
        id: 4,
        label: 'Cupons',
        path: '/admin/cupons',
        icon: <ListPlusIcon />
    },
    {
        id: 5,
        label: 'Adicionar Cupom',
        path: '/admin/novo-cupom',
        icon: <ListPlusIcon />
    },

]