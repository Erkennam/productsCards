import { Link } from "react-router-dom";
import { type MenuItem } from "../types/menuItem.types";

const menuItems: MenuItem[] = [
    {
        name: "Продукты", 
        path: "/products"
    },
    {
        name: 'Создание продукта',
        path: "/create-product"
    }
]

const Navbar = ()=>{
    return (
        <nav className="w-full border-b-2 py-2 border-[#f1f1f1] flex justify-between items-center">
            <p className="text-2xl font-semibold py-4">Product Cards App</p>
            <ul className="flex gap-6">{menuItems.map((el)=>{
                return (<li key={el.path} className="ml-8 text-lg font-medium">
                    <Link to={el.path}>{el.name}</Link>
                </li>) 
            })}</ul>
        </nav>
    )
}

export default Navbar;