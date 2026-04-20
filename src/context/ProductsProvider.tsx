import { createContext, type ReactElement } from "react"

export type productType = {
    sku: string,
    name: string,
    price: number
}

const initState: productType[] = [
  {
    sku: "item0001",
    name: "apple",
    price: 5,
  },
  {
    sku: "item0002",
    name: "banana",
    price: 8,
  },
  {
    sku: "item0003",
    name: "avocado",
    price: 13,
  },
];

type useContextProductType = {
    products: productType[]        
}

const initStateProduct: useContextProductType = { products: [] }

type childrenType = {
    children?: ReactElement | ReactElement[]
}

export const ProductContext = createContext<useContextProductType>(initStateProduct)

export const ProductProvider = ({ children }: childrenType): ReactElement => {
    const products = initState
    /* useEffect(() => {
        const fetchData = async (): Promise<productType[]> => {
            const data = await fetch("http://localhost:3500/products").then(res => {
                return res.json()
            }).catch(err => console.log(err.message))
            return data
        fetchData().then(products => setProducts(products));
        }
    },[]) */
    return (
        <ProductContext.Provider value={{ products }}>
            {children}
        </ProductContext.Provider>
    )
} 


