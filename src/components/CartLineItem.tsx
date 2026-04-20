import type { ChangeEvent, ReactElement } from "react";
import { REDUCER_ACTION_TYPE, type cartItemType, type ReducerAction } from "../context/CartProvider"
import { memo } from "react";


type proptype = {
  item: cartItemType,
  dispatch:React.ActionDispatch<[action: ReducerAction]> ,
  REDUCER_ACTION: typeof REDUCER_ACTION_TYPE
}

const CartLineItem = ({ item, dispatch, REDUCER_ACTION }: proptype) => {
  const img: string = new URL(`../assets/${item.sku}.png`, import.meta.url).href;
  const lineTotal: number = item.price * item.qty;
  const highestqty: number = 20 > item.qty ? 20 : item.qty;
  const optionValues: number[] = [...Array(highestqty).keys()].map(i => i + 1)
  const options: ReactElement[] = optionValues.map(val => {
    return <option key={val} value={val}>{val}</option>
  })
  const onChangeops = (e: ChangeEvent<HTMLSelectElement>) => {
    dispatch({
      type: REDUCER_ACTION.QUANTITY,
      payload: {...item,qty: Number(e.target.value)}
    })
  }

  const onRemoveFromCart = () => dispatch({ type: REDUCER_ACTION.REMOVE, payload: item });

  const content = (
    <li className="cart__item">
      <img src={img} alt={`${item.name}`} className="cart__img" />
      <div aria-label="item name">{item.name}</div>
      <div aria-label="price per item">
        {new Intl.NumberFormat("us-IN", {
          style: "currency",
          currency: "INR",
        }).format(item.price)}
      </div>
      <label htmlFor="itemQty" className="offscreen">
        Item quantity
      </label>
      <select
        name="options"
        id="itemQty"
        className="cart__select"
        aria-label="Item quantity"
        onChange={onChangeops}
      >
        {options}
      </select>
      <span>{lineTotal}</span>
      <button
        className="cart__button"
        aria-label="Remove item from Cart"
        title="Remove item from Cart"
        onClick={onRemoveFromCart}
      >
        X
      </button>
    </li>
  );
  
  return content
}

// optimization

function areItemsEqual({ item: prevItem }: proptype, { item: nextItem }: proptype) {
  return Object.keys(prevItem).every(key => prevItem[key as keyof cartItemType] === nextItem[key as keyof cartItemType] )
}

const memoizedCartLineItem = memo<typeof CartLineItem>(CartLineItem,areItemsEqual)

export default memoizedCartLineItem