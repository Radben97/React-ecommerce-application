import { createContext, useState, type ReactElement } from "react"

type propType = {
  viewCart: boolean,
  setViewCart: React.Dispatch<React.SetStateAction<boolean>>,
  confirm: boolean,
  setConfirm: React.Dispatch<React.SetStateAction<boolean>>
};



const initState: propType = {
    viewCart: false,
    setViewCart: () => { },
    confirm: false,
    setConfirm: () => {}
}
type childrenType = {
    children: ReactElement
}

export const UtilityContext = createContext<propType>(initState);

const UtilityProvider = ({ children }: childrenType): ReactElement => {
    const [viewCart, setViewCart] = useState<boolean>(false);
    const [confirm, setConfirm] = useState<boolean>(false);
    return (
        <UtilityContext value={{ viewCart, setViewCart, confirm, setConfirm }}>
            {children}
        </UtilityContext>
    )
}

export default UtilityProvider