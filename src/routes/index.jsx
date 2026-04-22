import { createBrowserRouter, Routes, Route} from "react-router-dom";

import { Register, Login, Home, Menu, Cart, CompletePayment, Checkout, Orders, NewProduct, EditProduct, Products, NewCoupon, EditCoupon, Coupons} from "../containers";
import { Header, Footer } from "../components";
import { UserLayout } from "../layouts/UserLayout";
import { AdminLayout } from "../layouts/AdminLayout";

export function Router() {
    return(
        <Routes>
            <Route path="/" element={<UserLayout />}>
                <Route path="/" element={<Home />}/>
                <Route path="/cardapio" element={<Menu />}/>
                <Route path="/carrinho" element={<Cart />}/>
                <Route path="/checkout" element={<Checkout />}/>
                <Route path="/complete" element={<CompletePayment />}/>
            </Route>

            <Route path="/admin" element={<AdminLayout />}>
                <Route path="/admin/pedidos" element={<Orders />}/>
                <Route path="/admin/novo-produto" element={<NewProduct />}/>
                <Route path="/admin/editar-produto" element={<EditProduct />}/>
                <Route path="/admin/produtos" element={<Products />}/>
                <Route path="/admin/novo-cupom" element={<NewCoupon />}/>
                <Route path="/admin/cupons" element={<Coupons />}/>
                <Route path="/admin/editar-cupom" element={<EditCoupon />}/>
            </Route>

            <Route path="/login" element={<Login />}/>
            <Route path="/cadastro" element={<Register />}/>
        </Routes>
    )
}
//     {
//         path: '/checkout',
//         element: <Checkout />
//     },
//     {
//         path: '/complete',
//         element:  <CompletePayment />
//     },

// ])