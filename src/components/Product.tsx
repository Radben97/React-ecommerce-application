import type { ReactElement } from "react";
import { memo } from "react";
import { REDUCER_ACTION_TYPE, type ReducerAction } from "../context/CartProvider"
import { type productType } from "../context/ProductsProvider";

type propsType = {
  product: productType;
  dispatch: React.ActionDispatch<[action: ReducerAction]>;
  REDUCER_ACTION: typeof REDUCER_ACTION_TYPE;
  inCart: boolean;
};
const Product = ({ product, dispatch, REDUCER_ACTION, inCart }: propsType): ReactElement => {
    const img: string = new URL(`../assets/${product.sku}.png`, import.meta.url).href
    const ItemexistsInCart: ReactElement | null = inCart ? <span>Item is in cart</span> : null
    const addButton = () => {
        dispatch({ type: REDUCER_ACTION.ADD, payload: { ...product, qty: 1 } })
        inCart = true
    } 
    
    const content = (
        <article className="product">
            <h3>{product.name}</h3>
            <img src={img} alt={product.name} />
            <p>{new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(product.price)}{ItemexistsInCart}</p>
            <button onClick={addButton}>Add to cart</button>
        </article>
    )
  return content
}

// optimization
function areItemsEqual({ product: prevProduct }: propsType, { product: nextProduct }: propsType) {
  return Object.keys(prevProduct).every(key => prevProduct[key as keyof productType] === nextProduct[key as keyof productType] )
}

const memoizedProduct = memo<typeof Product>(Product,areItemsEqual)
export default memoizedProduct