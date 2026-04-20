import { useContext } from "react";
import CartContext from "../context/CartProvider";

type viewCartType = {
  viewCart: boolean;
  setViewCart: React.Dispatch<React.SetStateAction<boolean>>;
};


const Header = ({ viewCart, setViewCart }: viewCartType) => {
    const {totalItems, totPrice} = useContext(CartContext)
    const button = viewCart ? <button onClick={() => setViewCart(false)}>View Products</button> :
        <button onClick={() => setViewCart(true)}>View Cart</button> 
    const content = (
      <>
        <header className="header">
          <div className="header__title-bar">
            <h1>Acme Co.</h1>
            <div className="header__price-box">
                <p>Total price: {totPrice}</p>
                <p>Total items: {totalItems}</p>
            </div>
          </div>
          <nav className="nav">{button}</nav>
        </header>
      </>
    );
  return content
}

export default Header