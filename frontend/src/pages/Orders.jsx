import {useState} from "react";

function Orders()
{
    const[a]=useState(
    [
        {
            id:1,
            total:70000,
            status:"Delivered"
        },
        {
            id:2,
            total:3000,
            status:"Pending"
        }
    ]);

    return(
        <>
            <h1>Orders</h1>

            {
                a.map(
                x=>(
                    <div key={x.id}>
                        <h3>Order #{x.id}</h3>
                        <p>Total : ₹{x.total}</p>
                        <p>Status : {x.status}</p>
                    </div>
                ))
            }
        </>
    );
}

export default Orders;