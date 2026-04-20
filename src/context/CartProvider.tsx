import { createContext, useMemo, useReducer, type ReactElement } from "react"

export type cartItemType = {
    sku: string,
    name: string,
    price: number,
    qty: number
}

type useContextCartType = {
    cart: cartItemType[]
}

const initStateCart: useContextCartType = {
    cart: []
}



export enum REDUCER_ACTION_TYPE {
    ADD,
    REMOVE,
    QUANTITY,
    SUBMIT
}


export type ReducerAction = {
    type: REDUCER_ACTION_TYPE,
    payload?: cartItemType
}

const reducer = (state: useContextCartType, action: ReducerAction): useContextCartType => {
    switch (action.type) {
        case REDUCER_ACTION_TYPE.ADD: {
            if (!action.payload) throw new Error("payload is not available")
            const {sku,price,name} = action.payload
            const filteredArray = state.cart.filter(item => item.sku !== sku)
            const item: cartItemType | undefined = state.cart.find(item => item.sku === sku)
            const qty: number = item ? item.qty + 1 : 1;
            return {...state, cart: [...filteredArray,{sku,name,price,qty}]}
        }
        case REDUCER_ACTION_TYPE.REMOVE: {
            if (!action.payload) throw new Error("payload is not available");
            const { sku } = action.payload;
            const filteredArray = state.cart.filter((item) => item.sku !== sku);
            return {
              ...state,
              cart: [...filteredArray],
            };
        }
        case REDUCER_ACTION_TYPE.QUANTITY: {
            if (!action.payload) throw new Error("payload is not available");
            const { sku, qty } = action.payload;
            const item: cartItemType | undefined = state.cart.find(
              (item) => item.sku === sku
            );
            if (!item) throw new Error("No such product exists")
            const updatedItem: cartItemType = {...item,qty: qty}
            const filteredArray = state.cart.filter((item) => item.sku !== sku);
            return {
              ...state,
              cart: [...filteredArray, updatedItem],
            };
        }
        case REDUCER_ACTION_TYPE.SUBMIT: {
            return {...state,cart: []}
        }
    }
}

export const useContextCart = (initStateCart: useContextCartType) => {
    const [state, dispatch] = useReducer(reducer, initStateCart);
    const REDUCER_ACTION = useMemo(() => {
        return REDUCER_ACTION_TYPE
    }, [])
    
    const totalItems = state.cart.reduce(((prev, cartitem) => { return prev + cartitem.qty }), 0)
    const totPrice = new Intl.NumberFormat('en-IN', {
        style: "currency",currency:"INR"
    }).format(state.cart.reduce((prev, cartitem) => { return prev + Number(cartitem.price)*cartitem.qty }, 0))
    
    const cart = state.cart.sort((a, b) => {
        const itemA = Number(a.sku.slice(4,))
        const itemB = Number(b.sku.slice(4,))
        return itemA - itemB
    })

    return {dispatch, REDUCER_ACTION,totalItems,totPrice,cart}
}

export type useContextCartActualType = ReturnType<typeof useContextCart>
const initStateContextCart: useContextCartActualType = {
    dispatch: () => { },
    REDUCER_ACTION: REDUCER_ACTION_TYPE,
    totalItems: 0,
    totPrice: '',
    cart: []
};

export const  CartContext = createContext<useContextCartActualType>(initStateContextCart)

type childrenType = {
    children?: ReactElement | ReactElement[]
}

export const CartProvider = ({ children }: childrenType): ReactElement => {
    return (
        <CartContext value={useContextCart(initStateCart)}>
            {children}
        </CartContext>
    )
}

export default CartContext



