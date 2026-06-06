import {useState} from "react";

function Admin()
{
    const[a,b]=useState("");

    function add()
    {
        alert(a+" Added");
    }

    return(
        <>
            <h1>Admin Panel</h1>

            <input
            type="text"
            placeholder="Product Name"
            value={a}
            onChange={x=>b(x.target.value)}
            />

            <br/><br/>

            <button onClick={add}>
                Add Product
            </button>
        </>
    );
}

export default Admin;