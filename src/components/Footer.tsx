import { useContext } from "react"
import CartContext from "../context/CartProvider"

type cartType = {
    viewCart: boolean
}

const Footer = ({ viewCart }: cartType) => {
    const { totalItems, totPrice } = useContext(CartContext)
    const Year = new Date().getFullYear()
    
    const content = viewCart ? (
        <footer className="footer">
            <p>Shopping List &copy; {Year}</p>
        </footer>
    ) : (
        <footer className="footer">
            <p>Total price: {totPrice}</p>
            <p>Total items: {totalItems}</p>
            <p>Shopping List &copy; {Year}</p>
        </footer>
    );
    return content
}

export default Footer