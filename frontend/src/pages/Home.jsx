import {useState} from "react";

function Home()
{
    const[a]=useState(
    [
        {id:1,name:"Laptop",price:50000},
        {id:2,name:"Mobile",price:20000},
        {id:3,name:"Headphones",price:3000}
    ]);

    return(
        <>
            <h1>Products</h1>

            {
                a.map(
                x=>(
                    <div key={x.id}>
                        <h3>{x.name}</h3>
                        <p>₹{x.price}</p>
                        <button>Add To Cart</button>
                    </div>
                ))
            }
        </>
    );
}

export default Home;