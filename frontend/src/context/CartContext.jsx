import {createContext,useState} from "react";

export const CartContext=createContext();

function CartProvider({children})
{
    const[a,b]=useState([]);

    function add(x)
    {
        b([...a,x]);
    }

    function remove(c)
    {
        b(
        a.filter(
        x=>x.id!==c
        )
        );
    }

    return(
        <CartContext.Provider
        value={
        {
            a,
            add,
            remove
        }}
        >
            {children}
        </CartContext.Provider>
    );
}

export default CartProvider;