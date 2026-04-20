import Header from "./components/Header"
import Footer from "./components/Footer"
import ProductList from "./components/ProductList"
import Cart from "./components/Cart"
import { useContext } from "react"
import { UtilityContext } from "./context/UtilityProvider"

function App() {
  const {viewCart, setViewCart} = useContext(UtilityContext)
  const page = viewCart ? <Cart /> : <ProductList />
  const content = (
    <>
      <Header viewCart={viewCart} setViewCart={setViewCart} />
      {page}
      <Footer viewCart={viewCart} /> 
    </>
  )

  return content
}

export default App
