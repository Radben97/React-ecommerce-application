import CartLineItem from "./CartLineItem"
import { useContext } from "react"
import CartContext from "../context/CartProvider"
import { UtilityContext } from "../context/UtilityProvider"

const Cart = () => {
  const {confirm, setConfirm} = useContext(UtilityContext)
  const { dispatch, REDUCER_ACTION, totalItems, totPrice, cart } = useContext(CartContext)
  const onSubmitOrder = () => {
    dispatch({ type: REDUCER_ACTION.SUBMIT })
    setConfirm(true)
    setTimeout(()=> setConfirm(false),5000)
  }

  const pageContent = confirm ? (
    <h2>Thanks for placing an order.</h2>
  ) : (
    <>
      <h2 className="offscreen">Cart</h2>
      <ul>
          {cart.map(item => {
            return (
              <CartLineItem dispatch = {dispatch} item={item} key={item.sku} REDUCER_ACTION={REDUCER_ACTION} />
            )
          }
        )}    
      </ul>
      <div className="cart__totals">
        <p>totalItems: {totalItems}</p>    
        <p>totalPrice: {totPrice}</p>
          <button className="cart__submit" onClick={onSubmitOrder} disabled={!totalItems}>Place Order</button>  
      </div>
        
    </>
  );
  const content = (
    <main className="main main--cart">
      {pageContent}
    </main>
  
  )
  return content
}

export default Cart