import { useContext, type ReactElement } from "react"
import { ProductContext } from "../context/ProductsProvider"
import CartContext from "../context/CartProvider"
import Product from "./Product"

const ProductList = () => {
    const { dispatch, REDUCER_ACTION, cart } = useContext(CartContext)
    const { products } = useContext(ProductContext)
    
    let pageContent: ReactElement | ReactElement[] = <p>Loading...</p>
    if (products?.length) {
        pageContent = products.map(product => {
            const inCart: boolean = cart.some(item => item.sku === product.sku)// some returns a bool while find returns the object

            return (
                <Product
                  key={product.sku}      
                  product={product}
                  dispatch={dispatch}
                  REDUCER_ACTION={REDUCER_ACTION}
                  inCart={inCart}
                />
            );
        })
    }

  const content = (
    <main className="main main--products">
      {pageContent}
    </main>
  )

  return content
}

export default ProductList