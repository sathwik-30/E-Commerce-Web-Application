import {useState} from "react";

function Cart()
{
    const[a]=useState(
    [
        {id:1,name:"Laptop",price:50000},
        {id:2,name:"Mobile",price:20000}
    ]);

    let b=a.reduce(
    (x,y)=>x+y.price,
    0
    );

    return(
        <>
            <h1>Cart</h1>

            {
                a.map(
                x=>(
                    <div key={x.id}>
                        <h3>{x.name}</h3>
                        <p>₹{x.price}</p>
                    </div>
                ))
            }

            <h2>Total : ₹{b}</h2>
        </>
    );
}

export default Cart;