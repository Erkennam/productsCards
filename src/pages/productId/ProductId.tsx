import { useParams } from "react-router-dom";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Link } from "react-router-dom";
import { useProductsStore } from "../../store/products.store";
import { useEffect, useState } from "react";
import type { Product } from "../../types/product.types";

const ProductId = ()=>{
    const { fetchProductById, error, loading } = useProductsStore();
    const [product, setProduct] = useState<Product | null>(null);
    const {id} = useParams();
    const image = product?.images[0];
    const fetchProduct = async ()=>{
        if(id){
            const data = await fetchProductById(id);
            if(data) setProduct(data);
        }
    }
    useEffect(()=>{
        fetchProduct();
    },[id])
    if(loading) return <div>Loading...</div>
    if(error) return <div>Error loading product</div>
    return (
        <div className="w-full flex flex-col gap-12">
            <Link to={'/products'} className="flex text-xl items-center gap-4 relative p-2">
                <ArrowBackIcon />
                <span>Назад</span>
            </Link>
            <div className="w-full flex gap-28">
                <img className=" w-[500px] h-[400px] object-contain" src={image} alt={product?.title}></img>
                <div className="flex flex-col gap-2">
                    <p className=" text-2xl font-semibold">{product?.title}</p>
                    <p>{product?.description}</p>
                    <p>категория: {product?.category}</p>
                    <p>бренд: {product?.brand}</p>
                    <p>цена: {product?.price} ₽</p>
                </div>
            </div>
        </div>
    )
}

export default ProductId;