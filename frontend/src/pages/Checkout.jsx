function Checkout()
{
    function place()
    {
        alert("Order Placed");
    }

    return(
        <>
            <h1>Checkout</h1>

            <input
            type="text"
            placeholder="Address"
            />

            <br/><br/>

            <button onClick={place}>
                Place Order
            </button>
        </>
    );
}

export default Checkout;