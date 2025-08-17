import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from '../pages/Home';
import NotFound from '../pages/NotFound';
import ProductDetails from '../pages/ProductDetails';
import Images from '../pages/Images';
import Products from '../pages/Products';
import Layout from '../layout/Layout';
import ScrollToTop from '../component/ScrollToTop';
import SiteComponents from '../pages/SiteComponents';
import Visitors from '../pages/Visitors';
import Subscribers from '../pages/Subscribers';
import Orders from '../pages/Orders';
import OrderDetails from '../pages/OrderDetails';





const AppRoutes = () => (
    <Router>
        <ScrollToTop/>
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="home" element={<Home />} />
                <Route path="/products/:id" element={<ProductDetails />} />
                <Route path="images" element={<Images />} />
                <Route path="products" element={<Products />} />
                <Route path="visitors" element={<Visitors />} />
                <Route path="subscribers" element={<Subscribers />} />
                <Route path="orders" element={<Orders />} />
                <Route path="orders/:id" element={<OrderDetails />} />

                <Route path='components' element= {<SiteComponents/>} />
            </Route>
            <Route path="*" element={<NotFound />} />
        </Routes>
    </Router>
);

export default AppRoutes;
