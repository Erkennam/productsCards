import { useEffect } from 'react';
import { useProductsStore } from './store/products.store';
import {Routes, Route, Navigate} from 'react-router-dom';
import Provider from './pages/provider';
import ProductsPage from './pages/productsPage/ProductsPage';
import ProductId from './pages/productId/ProductId';
import CreateProduct from './pages/createProduct/createProduct';

const App = ()=>{
    useEffect(()=>{
        useProductsStore.getState().fetchProducts();
    },[]);
    return(
       <Routes>
        <Route path="/" element={<Navigate to="/products" replace/>}/>
        <Route path="/products" element={<Provider><ProductsPage/></Provider>}/>
        <Route path="/products/:id" element={<Provider><ProductId/></Provider>}/>
        <Route path="/create-product" element={<Provider><CreateProduct/></Provider>}/>
       </Routes>
    )
}

export default App;