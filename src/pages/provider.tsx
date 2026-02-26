import Navbar from "../components/navbar";

interface props {
    children: React.ReactNode
}

const Provider = ({children}: props)=>{
    return (
        <div className=" flex flex-col gap-8 px-[150px] pb-4">
            <Navbar/>
            {children}
        </div>
    )
}

export default Provider;