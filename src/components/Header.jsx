import {useNavigate} from "react-router-dom"
import { useCart } from "../context/CartContext"
import { ShoppingCart } from "lucide-react"

export default function Header() {

    const navigate = useNavigate()
    const {state} = useCart();

    const totalItems = state.cartItems.reduce((sum, item) => sum + item.quantity, 0)

    return (
        <header className="mx-auto my-2 flex items-center h-22 justify-between px-2 xl:w-5/6">
            <h2 className="text-2x1 font-bold xl:text-3x1">MegaStore </h2>
            <div>
                {totalItems > 0 && (
                    <span className="flex items-center sticky top-7 w-6 ml-2 h-6 p-1 text-[20px] rounded-2x1 bg-red-600 text-white">{totalItems}</span> 
                )}
                <ShoppingCart className="cursor-pointer text-3x1 transition-colors hover:text-amber-600 xl:text-4x1" onClick={() => navigate("/cart")}/>
                
            </div>
        </header>
    )
}