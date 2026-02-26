import ProductCard from "./productCard";
import { useState } from "react";
import { useDebounce } from "../../hooks/useDebounce";
import { useProductsStore } from "../../store/products.store";

const ProductsPage = ()=>{
    const [search,setSearch] = useState<string>('');
    const [favoritesOnly, setFavoritesOnly] = useState<boolean>(false);
    const debouncedSearch = useDebounce(search, 300);
    const { products, loading, error} = useProductsStore();
    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>)=>{
        setSearch(e.currentTarget.value);
    }
    const handleFavoritesToggle = ()=>{
        setFavoritesOnly(prev=>!prev);
    }
    const filteredProducts = products?.filter(el=>el.title.toLowerCase().includes(debouncedSearch.toLowerCase()));
    const favorteProducts = filteredProducts?.filter(el=>useProductsStore.getState().includeInFavorites(el.id));
    if(loading) return <div>Loading...</div>
    if(error) return <div>Error loading products</div>
    return (
        <div className=" w-full flex flex-col gap-8 items-center">
            <div className=" w-full flex justify-between">
                <input
                    className=" border-[1px] outline-none rounded-md border-[#474a4c] py-2 px-4" 
                    placeholder="поиск товаров" 
                    type="text" 
                    onChange={handleSearchChange} 
                    value={search} 
                />
                <button 
                    onClick={handleFavoritesToggle} 
                    className={`${favoritesOnly ? 'bg-red-500 text-white' : 'bg-gray-200 text-black'} px-4 py-2 rounded-md transition duration-200`}>
                        только избранное
                </button>
            </div>
            <div className="flex gap-12 flex-wrap">
                {(favoritesOnly ? favorteProducts : filteredProducts)?.map(el=>(
                    <ProductCard key={el.id} {...el}/>
                ))}
            </div>
        </div>
    )
}

export default ProductsPage;